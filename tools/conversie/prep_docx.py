"""Pregătește docx-ul pentru conversia în Markdown:
- marchează casetele (tabele cu o singură coloană) cu culoarea fundalului;
- înlocuiește rezultatul câmpurilor PAGEREF cu un marcaj, ca numerele de pagină să fie recalculate la generarea PDF-ului.
Nu modifică textul workbook-ului."""
import sys, zipfile, shutil
from lxml import etree

W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'
q = lambda t: '{%s}%s' % (W, t)
src, dst = sys.argv[1], sys.argv[2]
shutil.copy(src, dst)
z = zipfile.ZipFile(src)
root = etree.fromstring(z.read('word/document.xml'))

def marker_p(text):
    p = etree.Element(q('p')); r = etree.SubElement(p, q('r')); t = etree.SubElement(r, q('t')); t.text = text
    return p

nbox = 0
for tbl in root.iter(q('tbl')):
    grid = tbl.find(q('tblGrid'))
    if grid is None or len(grid.findall(q('gridCol'))) != 1:
        continue
    tc = tbl.find('.//' + q('tc'))
    if tc is None:
        continue
    shd = tc.find(q('tcPr') + '/' + q('shd'))
    fill = (shd.get(q('fill')) if shd is not None else None) or 'FFFFFF'
    tcpr = tc.find(q('tcPr'))
    idx = list(tc).index(tcpr) + 1 if tcpr is not None else 0
    tc.insert(idx, marker_p('§§BOX:%s§§' % fill.upper()))
    nbox += 1

nid = 0
for p in root.iter(q('p')):
    ps = p.find(q('pPr') + '/' + q('pStyle'))
    if ps is None or not ps.get(q('val'), '').startswith('Heading'):
        continue
    names = [b.get(q('name')) for b in p.iter(q('bookmarkStart')) if not b.get(q('name'), '').startswith('_')]
    if names:
        r = etree.SubElement(p, q('r')); t = etree.SubElement(r, q('t'))
        t.set('{http://www.w3.org/XML/1998/namespace}space', 'preserve')
        t.text = ' §§ID:%s§§' % ','.join(names)
        nid += 1

npage = 0
for p in root.iter(q('p')):
    runs = list(p.iter(q('r')))
    state, bm, res = None, None, []
    for r in runs:
        fc = r.find(q('fldChar'))
        it = r.find(q('instrText'))
        if fc is not None and fc.get(q('fldCharType')) == 'begin':
            state, bm, res = 'instr', None, []
        elif it is not None and state == 'instr' and it.text and it.text.strip().startswith('PAGEREF'):
            bm = it.text.split()[1]
        elif fc is not None and fc.get(q('fldCharType')) == 'separate' and state == 'instr':
            state = 'res'
        elif fc is not None and fc.get(q('fldCharType')) == 'end':
            if bm and res:
                ts = [t for rr in res for t in rr.iter(q('t'))]
                if ts:
                    ts[0].text = '§§PAGE:%s§§' % bm
                    for t in ts[1:]:
                        t.text = ''
                    npage += 1
            state, bm, res = None, None, []
        elif state == 'res':
            res.append(r)

data = etree.tostring(root, xml_declaration=True, encoding='UTF-8', standalone=True)
zin = zipfile.ZipFile(src)
zout = zipfile.ZipFile(dst, 'w', zipfile.ZIP_DEFLATED)
for item in zin.infolist():
    zout.writestr(item, data if item.filename == 'word/document.xml' else zin.read(item.filename))
zout.close()
print('titluri cu ancoră', nid, 'casete', nbox, 'trimiteri la pagină', npage)
