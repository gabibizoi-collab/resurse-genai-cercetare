"""Construiește PDF-ul „versiunea la zi” și site-ul interactiv din content/*.md.
Folosire: python3 tools/build.py [director_ieșire]
Variabile opționale: VERSIUNE (de ex. numărul rulării), DATA (implicit: azi)."""
import glob, os, sys, datetime, html

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, '_site'))
os.makedirs(OUT, exist_ok=True)

luni = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august',
        'septembrie', 'octombrie', 'noiembrie', 'decembrie']
azi = datetime.date.today()
data = os.environ.get('DATA') or f'{azi.day} {luni[azi.month - 1]} {azi.year}'
versiune = os.environ.get('VERSIUNE', 'locală')

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from comun import md2html

sections = []
for f in sorted(glob.glob(os.path.join(ROOT, 'content', '*.md'))):
    name = os.path.basename(f)[:-3]
    if name == '00-coperta':
        cls = 'coperta'
    elif name == '00-cuprins':
        cls = 'cuprins'
    elif name.startswith('01-'):
        cls = 'parte inainte'
    else:
        cls = 'parte'
    body = md2html(f)
    if cls == 'coperta':
        body += ('<p class="versiune"><strong>Versiunea la zi</strong> (nr. %s), generată automat pe %s din conținutul site-ului '
                 'https://gabibizoi-collab.github.io/resurse-genai-cercetare/. Ediția publicată la Editura Universității de Vest '
                 'din Timișoara rămâne versiunea de referință, citabilă.</p>') % (html.escape(versiune), html.escape(data))
    sections.append(f'<section class="{cls}" id="f-{name}">\n{body}\n</section>')

doc = ('<!DOCTYPE html><html lang="ro"><head><meta charset="utf-8">'
       '<title>Resurse GenAI în cercetare · workbook</title>'
       '<link rel="stylesheet" href="tools/print.css"></head><body>\n' + '\n'.join(sections) + '\n</body></html>')
html_path = os.path.join(ROOT, '_carte.html')
open(html_path, 'w', encoding='utf-8').write(doc)

from weasyprint import HTML
pdf = os.path.join(OUT, 'Resurse_GenAI_in_cercetare_versiunea_la_zi.pdf')
carte = HTML(html_path, base_url=ROOT).render()
carte.write_pdf(pdf)
print('PDF:', pdf)

# numerele de pagină din PDF, afișate și pe site
pagini = {}
for nr, p in enumerate(carte.pages, 1):
    for ancora in p.anchors: pagini.setdefault(ancora, nr)

import genereaza_site, verifica_site
genereaza_site.construieste(OUT, pagini, versiune, data, len(carte.pages))
if verifica_site.main(OUT): sys.exit('Textul site-ului diferă de sursă: publicarea a fost oprită.')

# afișul A4 „Plan de evacuare”, din tabelul de trasee și regulile din Partea 1
import afis
afis.construieste(os.path.join(OUT, 'Plan_de_evacuare_A4.pdf'), pagini, versiune, data)
