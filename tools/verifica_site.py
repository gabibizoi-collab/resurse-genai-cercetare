"""Compară textul site-ului cu textul din content/, cuvânt cu cuvânt și în ordine.
Orice cuvânt adăugat, lipsă sau mutat oprește publicarea."""
import difflib, os, re, sys
from bs4 import BeautifulSoup
from comun import ROOT, fisiere, md2html


def cuvinte(t):
    return re.findall(r'[^\s█]+', t.replace('\u00a0', ' '))


def text(el):
    for x in el.select('[data-ui], figcaption, .footnote-back'): x.decompose()
    # etichetele de bloc separă cuvintele; cele din rând, nu
    for x in el.find_all(['p', 'div', 'li', 'td', 'th', 'h1', 'h2', 'h3', 'h4', 'tr', 'br', 'figure', 'article', 'section', 'blockquote']):
        x.insert_before('\n'); x.insert_after('\n')
    return cuvinte(el.get_text())


def main(out):
    pag = BeautifulSoup(open(os.path.join(out, 'index.html'), encoding='utf-8').read(), 'lxml')
    rau = total = 0
    for f in fisiere():
        nume = os.path.basename(f)[:-3]
        a = text(BeautifulSoup(md2html(f), 'lxml'))
        el = pag.select_one('#coperta' if nume == '00-coperta' else f'[id="f-{nume}"]')
        b = text(el)
        total += len(a)
        if a != b:
            for op, i, j, k, l in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
                if op != 'equal':
                    rau += 1
                    print(f'{nume}: {op}: sursă «{" ".join(a[i:j])[:160]}» → site «{" ".join(b[k:l])[:160]}»')
    print(f'Verificate {total} de cuvinte; diferențe: {rau}')
    return rau


if __name__ == '__main__':
    sys.exit(1 if main(os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, '_site'))) else 0)
