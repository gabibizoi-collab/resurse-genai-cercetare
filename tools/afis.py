"""Afișul A4 „Plan de evacuare”: situațiile, trimiterile și cele cinci reguli sunt preluate din content/ (Partea 1)."""
import html, json, os, re
import segno
from bs4 import BeautifulSoup
from comun import ROOT, fisiere, md2html

ADRESA = 'https://gabibizoi-collab.github.io/resurse-genai-cercetare/'


def nerupt(t):
    return re.sub(r'\w+-\w+', r'<span style="white-space:nowrap">\g<0></span>', t)


def construieste(iesire, pagini, versiune, data):
    from weasyprint import HTML
    et = json.load(open(os.path.join(ROOT, 'site', 'etaje.json'), encoding='utf-8'))
    unde = {}
    for f in fisiere():
        n = os.path.basename(f)[:-3]
        b = BeautifulSoup(md2html(f), 'lxml')
        e = next((x for x in et if x['f'] == n), None)
        if e: e['titlu'] = ' '.join(b.find('h1').get_text().split())
        for x in b.select('[id]'): unde.setdefault(x['id'], e['n'] if e else None)
        if n == '02-partea-1': p1 = b
    sit = {}
    for tr in p1.find('table').select('tbody tr'):
        td = tr.find_all('td'); a = td[2].find('a'); t = a['href'][1:]
        sit.setdefault(unde[t], []).append((' '.join(td[0].get_text().split()), re.sub(r'\s*→\s*$', '', ' '.join(a.get_text().split())), pagini.get(t)))
    reguli = p1.find(id='b_h2_1').find_next('ol')
    for a in reguli.find_all('a'): a.unwrap()

    # măsuri în mm
    H, Y0, XT, WT, XA, WA = 14, 151, 76, 48, 132, 37
    svg, txt = [], []
    y = lambda i: Y0 - i * H
    def cutie(e, x, w, i):
        on = e['n'] in sit; c = '#e2f6ec' if on else '#f6f4fa'
        svg.append(f'<rect x="{x}" y="{y(i)}" width="{w}" height="{H - 1.6}" rx="1" fill="{c}" stroke="{"#0f7a55" if on else "#cfc7de"}" stroke-width="{.7 if on else .35}"/>')
        txt.append(f'<div class="et" style="left:{x}mm;top:{y(i)}mm;width:{w}mm;height:{H - 1.6}mm"><b>{e["n"]}</b><span>{nerupt(html.escape(e["titlu"]))}</span></div>')
    XL, XR = XT - 5, XA - 5
    sol = Y0 + H + 5
    for i, e in enumerate(et[:9]): cutie(e, XT, WT, i)
    for i, e in enumerate(et[9:]): cutie(e, XA, WA, i)
    def sageata(x, yy, x2): svg.append(f'<path d="M{x} {yy}H{x2 - 2.2}" stroke="#12a06d" stroke-width="1.5" fill="none"/><path d="M{x2 - 2.8} {yy - 1.9}L{x2 + .2} {yy}L{x2 - 2.8} {yy + 1.9}Z" fill="#12a06d"/>')
    for n, l in sit.items():
        i = [e['n'] for e in et].index(n); an = i > 8; k = i - 9 if an else i; yc = y(k) + (H - 1.6) / 2
        sageata(XR if an else XL, yc, XA if an else XT)
        t = ''.join(f'<p><b>{html.escape(a)}</b><i>{html.escape(b)}{f", p.&nbsp;{p}" if p else ""}</i></p>' for a, b, p in l)
        if an: txt.append(f'<div class="sit d" style="left:{XA + WA + 2}mm;width:{210 - 11 - XA - WA - 2}mm;top:{yc - 11}mm;height:22mm">{t}</div>')
        else: txt.append(f'<div class="sit" style="left:11mm;width:{XL - 13}mm;top:{yc - 11}mm;height:22mm">{t}</div>')
    vt = max(k for k in range(9) if et[k]['n'] in sit); va = max(k for k in range(7) if et[9 + k]['n'] in sit)
    linii = (f'<path d="M95 {sol}H{XL}V{y(vt) + (H - 1.6) / 2}" stroke="#12a06d" stroke-width="1.5" fill="none" stroke-linejoin="round"/>'
             f'<path d="M95 {sol}H{XR}V{y(va) + (H - 1.6) / 2}" stroke="#12a06d" stroke-width="1.5" fill="none" stroke-linejoin="round"/>'
             f'<circle cx="95" cy="{sol}" r="2.6" fill="#e8722a" stroke="#fff" stroke-width=".8"/>')
    qr = segno.make(ADRESA + '#plan-evacuare', error='m').svg_data_uri(border=0, dark='#12241f')
    doc = f'''<!DOCTYPE html><html lang="ro"><head><meta charset="utf-8"><title>Plan de evacuare · Resurse GenAI în cercetare</title><style>
@font-face{{font-family:Lato;src:url(fonts/Lato-Regular.ttf)}}@font-face{{font-family:Lato;font-weight:bold;src:url(fonts/Lato-Bold.ttf)}}@font-face{{font-family:Oswald;src:url(fonts/Oswald.ttf)}}
@page{{size:210mm 297mm;margin:0}}*{{box-sizing:border-box}}body{{margin:0;font:9pt/1.35 Lato;color:#1f1a26}}p{{margin:0}}
.cap{{position:absolute;left:0;top:0;width:210mm;height:30mm;background:#0f7a55;color:#fff;padding:5mm 11mm}}.cap h1{{font:33pt/1 Oswald;margin:0 0 1.5mm}}.cap p{{font-size:11.5pt}}
svg{{position:absolute;left:0;top:0;width:210mm;height:297mm}}.et{{position:absolute;display:flex;align-items:center;gap:2.2mm;padding:0 2mm}}.et b{{font:15pt/1 Oswald;color:#5a2a87;width:4.5mm;text-align:center;flex:none}}.et span{{flex:1;font-size:8.2pt;line-height:1.12}}
.sit{{position:absolute;display:flex;flex-direction:column;justify-content:center;text-align:right}}.sit.d{{text-align:left}}.sit p{{line-height:1.22}}.sit p+p{{margin-top:1.4mm}}.sit b{{display:block;font-size:9.2pt}}.sit i{{font-style:normal;color:#0f6d4c;font-size:8.3pt}}
.gr{{position:absolute;font:13pt/1 Oswald;color:#5a2a87}}.aici{{position:absolute;font-weight:bold;color:#b0500f;font-size:10pt}}
.urg{{position:absolute;left:11mm;top:180mm;width:188mm;background:#fff;border:.8mm solid #b4322b;border-radius:1.5mm;padding:4mm 6mm 3.5mm}}.urg h2{{font:17pt/1 Oswald;color:#b4322b;margin:0 0 2.5mm}}.urg ol{{margin:0;padding-left:5mm;font-size:10.2pt;line-height:1.36}}.urg li{{margin-bottom:1.3mm}}.urg li::marker{{font-weight:bold;color:#b4322b}}
.jos{{position:absolute;left:11mm;bottom:9mm;width:188mm;display:flex;gap:6mm;align-items:flex-end}}.jos img{{width:25mm;height:25mm;flex:none}}.jos p{{font-size:9pt;margin-top:.8mm}}.jos .nu{{font-weight:bold;font-size:10pt;color:#b4322b;margin-bottom:1.5mm}}
</style></head><body>
<div class="cap"><h1>Plan de evacuare</h1><p>prin workbook-ul „Resurse GenAI în cercetare”: găsiți situația dvs. și urmați traseul verde</p></div>
<svg viewBox="0 0 210 297" xmlns="http://www.w3.org/2000/svg">{linii}{''.join(svg)}</svg>{''.join(txt)}
<div class="gr" style="left:{XT}mm;top:{y(8) - 6}mm">Etaje</div><div class="gr" style="left:{XA}mm;top:{y(6) - 6}mm">Anexe</div>
<div class="aici" style="left:84mm;top:{sol + 3}mm">Vă aflați aici</div>
<div class="urg"><h2>În caz de urgență</h2>{reguli}</div>
<div class="jos"><img src="{qr}" alt=""><div><p class="nu">Acest afiș nu este planul de evacuare al clădirii în care vă aflați.</p><p>Grosseck, G., Crăciun, D., &amp; Bîzoi, C. G. (2026). {ADRESA}</p><p>Paginile se referă la PDF-ul la zi, versiunea nr. {html.escape(versiune)}, {html.escape(data)}. Licență CC BY-NC-SA 4.0.</p></div></div>
</body></html>'''
    d = HTML(string=doc, base_url=ROOT).render()
    if len(d.pages) != 1: raise SystemExit('Afișul nu mai încape pe o pagină A4.')
    d.write_pdf(iesire); print('Afiș:', iesire)
