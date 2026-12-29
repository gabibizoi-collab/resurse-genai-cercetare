"""Funcții comune pentru PDF (build.py) și site (genereaza_site.py)."""
import glob, os, re, subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def fisiere():
    return sorted(glob.glob(os.path.join(ROOT, 'content', '*.md')))


def _note():
    """Definițiile notelor de subsol stau toate la sfârșitul unui singur fișier (așa au ieșit din Word)."""
    note = {}
    for f in fisiere():
        for m in re.finditer(r'^\[\^(\w+)\]:[ \t]+(.+(?:\n(?:[ \t]+.*|(?=\n[ \t])))*)', open(f, encoding='utf-8').read(), re.M):
            note[m.group(1)] = m.group(0)
    return note


NOTE = _note()


def md2html(path):
    """Markdown → HTML. Fiecare fișier primește și definițiile notelor la care trimite;
    altfel, o notă definită în alt fișier s-ar pierde, iar în text ar rămâne „[^1]”."""
    text = open(path, encoding='utf-8').read()
    text = re.sub(r'^\[\^\w+\]:[ \t]+.+$', '', text, flags=re.M)
    folosite = [k for k in NOTE if f'[^{k}]' in text]
    text += '\n\n' + '\n\n'.join(NOTE[k] for k in folosite) + '\n'
    html = subprocess.run(['pandoc', '-f', 'markdown-smart', '-t', 'html5', '--wrap=none'], input=text,
                          capture_output=True, text=True, check=True, cwd=ROOT).stdout
    # id-uri și numere unice în toată cartea (pandoc renumerotează notele în fiecare fișier)
    for i, k in enumerate(folosite, 1):
        html = html.replace(f'href="#fn{i}"', f'href="#nota-{k}"').replace(f'id="fn{i}"', f'id="nota-{k}" value="{k}"')
        html = html.replace(f'href="#fnref{i}"', f'href="#ref-nota-{k}"').replace(f'id="fnref{i}"', f'id="ref-nota-{k}"')
        html = html.replace(f'<sup>{i}</sup>', f'<sup>{k}</sup>') if str(i) != k else html
    return html
