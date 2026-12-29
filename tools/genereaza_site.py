"""Construiește site-ul interactiv din content/*.md. Textul autorilor nu este atins:
aici se schimbă doar structura HTML. Tot ce adaugă interfața poartă atributul data-ui
și este ignorat de tools/verifica_site.py, care compară site-ul cu sursa cuvânt cu cuvânt."""
import html as H, json, os, re, shutil, sys
from bs4 import BeautifulSoup, NavigableString, Tag
from comun import ROOT, fisiere, md2html

SITE = os.path.join(ROOT, 'site')
SEMNE = {'✓': 'da', '▲': 'alerta', '+': 'plus', '–': 'minus', '✗': 'nu'}


def norm(t):
    return re.sub(r'\s+', ' ', t).strip()


def bs(h):
    return BeautifulSoup(h, 'lxml').body or BeautifulSoup('<body></body>', 'lxml').body


def nou(tag, cls=None, text=None, ui=False, **a):
    t = BeautifulSoup('', 'lxml').new_tag(tag)
    if cls: t['class'] = cls
    if ui: t['data-ui'] = ''
    for k, v in a.items(): t[k.rstrip('_').replace('_', '-')] = v
    if text is not None: t.string = text
    return t


def copii(el):
    return [c for c in el.children if isinstance(c, Tag)]


def are(el, cls):
    return cls in (el.get('class') or [])


def e_caseta(el):
    return el.name == 'div' and any(c.startswith('caseta') for c in el.get('class') or [])


# ---------- transformări ----------
def prompturi(b):
    """Casetele PROMPT consecutive formează un singur bloc, cu un singur buton de copiere."""
    for p in b.select('div.prompt'):
        if p.parent is None or are(p.parent, 'prompt-bloc'): continue
        bloc = nou('div', 'prompt-bloc')
        p.insert_before(bloc)
        x = p
        while isinstance(x, Tag) and are(x, 'prompt'):
            urm = x.find_next_sibling()
            bloc.append(x.extract())
            x = urm
        bloc.append(nou('button', 'copiaza', 'Copiază', ui=True, type='button'))


def bare(b):
    grup = None
    for p in b.find_all('p'):
        t = p.get_text()
        if '█' not in t: 
            continue
        n = t.count('█')
        for s in list(p.find_all(string=re.compile('█'))):
            s.replace_with(NavigableString(s.replace('█', '')))
        tari = p.find_all('strong')
        p['class'] = 'bara'
        p['style'] = f'--n:{n}'
        tari[0].insert_after(nou('span', 'bara-corp', ui=True))
        prev = p.find_previous_sibling()
        if grup is not None and prev is grup:
            grup.append(p.extract())
        else:
            grup = nou('div', 'bare')
            p.insert_before(grup)
            grup.append(p.extract())
    for g in b.select('.bare'):
        m = max(int(p['style'][4:]) for p in g.select('.bara'))
        g['style'] = f'--max:{m}'


def figuri(b):
    for fig in b.find_all('figure'):
        for c in fig.find_all('figcaption'): c.decompose()
    for img in b.find_all('img'):
        img.attrs = {k: v for k, v in img.attrs.items() if k in ('src', 'alt')}
        img['loading'] = 'lazy'; img['decoding'] = 'async'
        fig = img.find_parent('figure')
        if fig is None:
            fig = img.parent if img.parent.name == 'p' and not norm(img.parent.get_text()) else None
            if fig is not None: fig.name = 'figure'
        if fig is None: continue
        btn = nou('button', 'mareste', type='button', aria_label='Măriți figura')
        img.wrap(btn)
        urm = fig.find_next_sibling()
        if urm is not None and urm.name == 'p' and re.match(r'Figura \d+', norm(urm.get_text())):
            urm['class'] = 'legenda'
        elif urm is not None and are(urm, 'legenda'):
            pass


def semne(b):
    for p in b.find_all('p'):
        t = norm(p.get_text())
        if t[:1] in SEMNE and (t[1:2] in (' ', '') ) and p.find('strong') is not None and p.parent.name == 'blockquote':
            p['class'] = 'semn semn-' + SEMNE[t[0]]
            if all('semn' in (c.get('class') or [''])[0] or norm(c.get_text())[:1] in SEMNE for c in copii(p.parent)):
                p.parent['class'] = 'semne'


def semafor(b):
    h = next((x for x in b.find_all('h3') if norm(x.get_text()) == 'Semaforul datelor'), None)
    if not h: return
    zona = nou('div', 'semafor')
    x = h.find_next_sibling('p').find_next_sibling()
    x.insert_before(zona)
    col = None
    while isinstance(x, Tag) and x.name in ('p', 'ul'):
        urm = x.find_next_sibling()
        if x.name == 'p':
            col = nou('div', 'lumina lumina-' + norm(x.get_text()).split(':')[0].lower().replace('ș', 's'))
            zona.append(col)
        col.append(x.extract())
        x = urm


def pasi(b):
    for ol in b.find_all('ol'):
        li = ol.find_all('li', recursive=False)
        if len(li) >= 4 and sum(bool(re.search(r'[-?]$', norm(l.find('strong').get_text())) if l.find('strong') else 0) for l in li) == len(li):
            ol['class'] = 'pasi'


def etichete(el):
    for p in el.find_all('p', recursive=False):
        fii = [c for c in p.children if not (isinstance(c, NavigableString) and not c.strip())]
        if fii and not p.find('a') and all(isinstance(c, Tag) and c.name == 'strong' for c in fii):
            p['class'] = 'etichete'


def pliante(b, nivel, conditie, cls):
    """Un titlu h{nivel} și tot ce ține de el devin o fișă care se deschide în fereastră."""
    opresc = [f'h{i}' for i in range(1, nivel + 1)]
    for h in b.find_all(f'h{nivel}'):
        if not conditie(h) or h.find_parent('article'): continue
        art = nou('article', 'fisa ' + cls)
        x = h.find_next_sibling()
        h.insert_before(art); art.append(h.extract())
        while isinstance(x, Tag) and x.name not in opresc:
            urm = x.find_next_sibling()
            art.append(x.extract()); x = urm
        etichete(art)
    grupeaza(b, cls)


def grupeaza(b, cls):
    for a in b.select('article.' + cls):
        if a.parent is not None and are(a.parent, 'fise'): continue
        g = nou('div', 'fise fise-' + cls)
        a.insert_before(g)
        x = a
        while isinstance(x, Tag) and x.name == 'article' and are(x, cls):
            urm = x.find_next_sibling(); g.append(x.extract()); x = urm


def dosare(b, nivel, cls):
    """Casetele care conțin un titlu (studiile de caz, fișele de etică) devin dosare care se deschid în fereastră."""
    for h in b.find_all(f'h{nivel}'):
        c = h.parent
        if c is not None and e_caseta(c) and c.name == 'div':
            c.name = 'article'; c['class'] = 'fisa ' + cls
            k = copii(c)[0]
            if k is not h: k['class'] = 'dosar-nr'
    grupeaza(b, cls)


def tabele(b):
    for t in b.find_all('table'):
        cap = [norm(x.get_text()) for x in t.select('thead th')]
        for cg in t.find_all('colgroup'): cg.decompose()
        for tr in t.select('tbody tr'):
            for td, c in zip(tr.find_all('td', recursive=False), cap):
                if c: td['data-cap'] = c
                if not norm(td.get_text()) and not td.find('a'): td['class'] = 'gol'
        t.attrs = {}
        t.wrap(nou('div', 'tabel'))


def acronime(sectiuni, glosar):
    """Prima apariție a fiecărui acronim dintr-o secțiune devine o trimitere la glosar (fără text nou)."""
    if not glosar: return
    rx = re.compile(r'(?<![\w-])(' + '|'.join(sorted(map(re.escape, glosar), key=len, reverse=True)) + r')(?![\w-])')
    for s in sectiuni:
        vazute = set()
        for nod in list(s.find_all(string=rx)):
            if nod.find_parent(['a', 'h1', 'h2', 'h3', 'h4', 'button', 'thead', 'dfn']) or nod.find_parent(class_='prompt') \
               or nod.find_parent(class_='etichete'): continue
            buc, poz, t = [], 0, str(nod)
            for m in rx.finditer(t):
                k = m.group(1)
                if k in vazute: continue
                vazute.add(k)
                buc += [NavigableString(t[poz:m.start()]), nou('dfn', None, k, tabindex='0', role='button', data_acr=glosar[k])]
                poz = m.end()
            if buc:
                for x in buc + [NavigableString(t[poz:])]: nod.insert_before(x)
                nod.extract()


# ---------- pagina ----------
def construieste(out, pagini=None, versiune='locală', data='', total_pagini=None):
    pagini = pagini or {}
    etaje = json.load(open(os.path.join(SITE, 'etaje.json'), encoding='utf-8'))
    corp = {os.path.basename(f)[:-3]: bs(md2html(f)) for f in fisiere()}
    lipsa = set(corp) - {e['f'] for e in etaje} - {'00-coperta', '00-cuprins'}
    if lipsa: sys.exit(f'Capitole fără etaj în site/etaje.json: {sorted(lipsa)}')

    # descrierile de pe etaje sunt citate exacte din workbook
    tot = norm(' '.join(b.get_text() for b in corp.values()))
    for e in etaje:
        for d in e['descriere']:
            if norm(d) not in tot: sys.exit(f"Descrierea etajului {e['n']} nu mai coincide cu textul: {d[:70]}…")

    # glosarul: acronim → id-ul rândului din Anexa F
    glosar = {}
    for i, tr in enumerate(corp['15-anexa-f'].select('tbody tr')):
        td = tr.find_all('td')
        tr['id'] = f'acr-{i}'
        for k in re.split(r',\s*|\s+/\s+', re.sub(r'\s*\(.*?\)', '', norm(td[0].get_text()))):
            if re.fullmatch(r'[A-ZȘȚĂÎÂ][\w&-]*[A-Z0-9][\w-]*', k) and k not in glosar and k not in ('AI', 'GenAI'): glosar[k] = f'acr-{i}'

    rasp = {}
    for h in corp['13-anexa-d'].find_all('h3'):
        m = re.match(r'(\d) · ', norm(h.get_text()))
        if m: rasp[m.group(1)] = h['id']

    # id-uri unice în toată cartea (titluri identice în capitole diferite)
    vazut = set()
    for nume, b in corp.items():
        for x in b.select('[id]'):
            if x['id'] == 'footnotes': del x['id']; continue
            if x['id'] in vazut: x['id'] = f"{x['id']}-{nume[:2]}"
            vazut.add(x['id'])

    cap_html = []
    for nume, b in corp.items():
        prompturi(b); bare(b); figuri(b); semne(b); semafor(b); pasi(b)
        if nume.startswith('10-'):
            pliante(b, 3, lambda h: True, 'instrument')
        if nume.startswith('07-'):
            dosare(b, 4, 'dosar')
            pliante(b, 4, lambda h: h.find('a') is not None and h.find_parent('article') is None, 'politica')
        if nume.startswith('08-'):
            dosare(b, 2, 'dosar')
        tabele(b)
        for a in b.select('a.pag'):
            nr = pagini.get(a['href'][1:])
            if isinstance(a.previous_sibling, NavigableString) and re.search(r'p\.\s*$', a.previous_sibling): a['class'] = ['pag', 'cu-p']
            if nr:
                a.append(nou('span', None, str(nr), ui=True))
                a['aria-label'] = f'pagina {nr} din PDF'
            else: a.append(nou('span', None, '↗', ui=True))
        # răspunsurile din Anexa D se deschid pe loc, în fereastră
        for p in b.find_all('p'):
            if not norm(p.get_text()).startswith('→ '): continue
            a = p.find('a')
            t = norm(a.get_text())
            if t == 'Puncte pentru discuție':
                nr = norm(p.find_parent('article').select_one('.dosar-nr').get_text())[0]
                a['data-raspuns'] = rasp[nr]
            elif 'Ce spune, de fapt' in t: a['data-raspuns'] = 'vânătoarea-de-referințe'
            elif 'Ce spun regulile' in t: a['data-raspuns'] = 'de-autori.-câți-răspund-pentru-lucrare'
            else: continue
            p['class'] = 'spre-raspuns'
        for a in b.select('a[href^="http"]'):
            a['target'] = '_blank'; a['rel'] = 'noopener'

        if nume == '00-coperta': continue
        k = b.select_one('.kicker')
        h1 = b.find('h1')
        if nume == '00-cuprins':
            prim = copii(b)[0]
            corpul = prim if are(prim, 'cuprins-titlu') else prim
            corpul['class'] = 'cuprins-titlu'
            cap_html.append(f'<section class="capitol cuprins" id="f-{nume}" hidden><div class="foaie">{b.decode_contents()}</div></section>')
            continue
        e = next(x for x in etaje if x['f'] == nume)
        e['kicker'] = norm(k.get_text()); e['titlu'] = norm(h1.get_text()); e['id'] = h1['id']
        e['pag'] = pagini.get(h1['id'])
        parte = nume[:2] in ('02', '03', '04', '05', '06', '07', '09')
        k.extract(); h1.extract()
        # secțiuni: fiecare h2 de prim nivel deschide o fereastră spre etaj (la părți) sau rămâne în foaie (la anexe)
        buc, cur = [], [None, []]
        for x in copii(b):
            if x.name == 'h2':
                buc.append(cur); cur = [x, []]
            else: cur[1].append(x)
        buc.append(cur)
        e['sectiuni'] = [{'id': h['id'], 'titlu': norm(h.get_text()), 'pag': pagini.get(h['id'])} for h, _ in buc if h is not None]
        if nume.startswith('08-'):
            e['sectiuni'] = [{'id': h['id'], 'titlu': norm(h.get_text()), 'pag': pagini.get(h['id'])} for h in b.find_all('h2')]
        if not nume.startswith('15-'):
            sect = []
            for h, xs in buc:
                w = nou('div')
                for x in xs: w.append(x.extract())
                sect.append(w)
            acronime([s for w in sect for s in ([w] if not w.select('article') else [w] )], glosar)
        else:
            sect = []
            for h, xs in buc:
                w = nou('div')
                for x in xs: w.append(x.extract())
                sect.append(w)
        o = [f'<section class="capitol" id="f-{nume}" data-n="{e["n"]}" hidden>',
             f'<header class="erou"><div class="erou-in"><div class="kicker">{k.decode_contents()}</div>{h1}</div></header>']
        for (h, _), w in zip(buc, sect):
            c = w.decode_contents().strip()
            if h is not None and parte: o.append(f'<div class="fereastra">{h}</div>')
            if h is not None and not parte: c = str(h) + c
            if c: o.append(f'<div class="foaie">{c}</div>')
        o.append('</section>')
        cap_html.append('\n'.join(o))

    # coperta
    ps = corp['00-coperta'].find_all('p')
    cop = f'<p class="titlu-carte">{ps[0].strong.decode_contents()}</p><p class="titlu-carte doi">{ps[1].strong.decode_contents()}</p>'
    cop = [cop] + [f'<p class="{c}">{p.decode_contents()}</p>' for p, c in zip(ps[2:], ('prezentare', 'autori', 'mic', 'mic', 'mic'))]
    if len(ps) != 7: sys.exit('Coperta are altă structură: verificați tools/genereaza_site.py')

    nav = lambda xs: '\n'.join(
        f'<li><a class="eticheta" data-n="{e["n"]}" href="#{e["id"]}" style="--c:{e["culoare"]}"><span class="nr">{e["n"]}</span> <span class="nm">{H.escape(e["titlu"])}</span></a></li>' for e in xs)
    tpl = open(os.path.join(SITE, 'index.tpl.html'), encoding='utf-8').read()
    date = {'etaje': etaje, 'versiune': versiune, 'data': data, 'pagini': total_pagini}
    for k_, v in {'COPERTA': '\n'.join(cop), 'TURN': nav(list(reversed(etaje[:9]))), 'ANEXE': nav(list(reversed(etaje[9:]))),
                  'CAPITOLE': '\n'.join(cap_html), 'VERSIUNE': H.escape(versiune), 'DATA': H.escape(data),
                  'DATE': json.dumps(date, ensure_ascii=False).replace('</', '<\\/')}.items():
        tpl = tpl.replace('{{' + k_ + '}}', v)
    os.makedirs(out, exist_ok=True)
    open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(tpl)
    for d in ('vendor', 'fonts'):
        shutil.copytree(os.path.join(SITE, d), os.path.join(out, d), dirs_exist_ok=True)
    for f in ('stil.css', 'app.js', 'scena.js'):
        shutil.copy(os.path.join(SITE, f), out)
    shutil.copytree(os.path.join(ROOT, 'media'), os.path.join(out, 'media'), dirs_exist_ok=True)
    ids = re.findall(r'\sid="([^"]+)"', tpl)
    dub = {i for i in ids if ids.count(i) > 1}
    tinte = {t for t in re.findall(r'href="#([^"]+)"', tpl)}
    import urllib.parse as U
    rupte = {t for t in tinte if t not in ids and U.unquote(t) not in ids}
    if dub or rupte: sys.exit(f'id-uri dublate: {dub}; trimiteri fără țintă: {rupte}')
    print(f'Site: {len(etaje)} capitole, {len(glosar)} acronime, {tpl.count("class=\"fisa")} fișe, {tpl.count("prompt-bloc")} blocuri de prompt')


if __name__ == '__main__':
    construieste(os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, '_site')))
