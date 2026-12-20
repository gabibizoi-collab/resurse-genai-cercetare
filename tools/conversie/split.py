"""Împarte book.md în fișiere pe părți, în content/. Se rulează o singură dată, la conversie."""
import re, os, sys
src, out = sys.argv[1], sys.argv[2]
lines = open(src, encoding='utf-8').read().split('\n')
os.makedirs(out, exist_ok=True)
starts = [i for i, l in enumerate(lines) if l.strip() == '::: kicker']
cut_toc = next(i for i, l in enumerate(lines) if l.strip() == 'Cuprins' or 'cuprins-titlu' in l)
parts = [('00-coperta', 0, cut_toc), ('00-cuprins', cut_toc, starts[0])]
for k, s in enumerate(starts):
    e = starts[k + 1] if k + 1 < len(starts) else len(lines)
    h = next(l for l in lines[s:e] if l.startswith('# '))
    kick = next(l for l in lines[s + 1:s + 4] if l.strip() and not l.startswith(':::'))
    slug = re.sub(r'[^a-z0-9]+', '-', kick.lower()
                  .translate(str.maketrans('ăâîșțşţ', 'aaistst'))).strip('-')
    parts.append(('%02d-%s' % (k + 1, slug), s, e))
for name, s, e in parts:
    open(os.path.join(out, name + '.md'), 'w', encoding='utf-8').write('\n'.join(lines[s:e]).strip() + '\n')
    print(name, e - s)
