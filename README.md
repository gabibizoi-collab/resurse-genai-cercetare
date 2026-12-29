# Resurse GenAI în cercetare · manual viu

Sursa unică a workbook-ului *Resurse GenAI în cercetare* (Grosseck, Crăciun și Bîzoi, 2026), Universitatea de Vest din Timișoara.
Site: https://gabibizoi-collab.github.io/resurse-genai-cercetare/

## Cum funcționează

- `content/` conține textul workbook-ului, câte un fișier Markdown pentru fiecare parte și anexă. Aici se fac modificările.
- `media/` conține figurile.
- La fiecare modificare salvată pe ramura `main`, acțiunea din `.github/workflows/build.yml` reface automat site-ul și PDF-ul „versiunea la zi” (cu numărul versiunii și data) și le publică pe GitHub Pages.
- Butonul „Descarcă PDF (versiunea la zi)” de pe site trimite mereu la ultimul PDF generat.

## Cum modificați textul

1. Deschideți fișierul din `content/` (de exemplu `content/04-partea-3.md`) și apăsați creionul („Edit”).
2. Faceți modificarea și apăsați „Commit changes”.
3. După 2–3 minute, site-ul și PDF-ul sunt actualizate.

Convenții din fișierele Markdown:

- `::: caseta-mov` … `:::` (și `caseta-alba`, `caseta-piersica`, `caseta-verde`, `caseta-galbena`) sunt casetele colorate.
- `::: prompt` … `:::` sunt casetele PROMPT, cu font monospațiat.
- `[](#ancora){.pag}` este o trimitere la pagină; numărul se calculează automat în PDF.
- `{#ancora}` după un titlu este ancora folosită de Cuprins și de trimiteri.

## Proveniență

Conținutul a fost convertit din versiunea v16 a documentului Word cu instrumentele din `tools/conversie/` (pandoc și două scripturi), fără modificarea textului. PDF-ul se generează cu `tools/build.py` (pandoc și WeasyPrint) și stilul `tools/print.css`.

Licență: CC BY-NC-SA 4.0. Imaginile și sursele preluate de la terți își păstrează licențele proprii.

## Site-ul interactiv

`python3 tools/build.py _site` construiește PDF-ul și site-ul din același `content/`.

- `site/index.tpl.html`, `site/stil.css`, `site/app.js`: pagina și interfața.
- `site/scena.js`: clădirea 3D (three.js, în `site/vendor/`). Fiecare etaj are un interior legat de tema capitolului.
- `site/etaje.json`: ordinea etajelor, culorile și descrierile. Descrierile sunt citate exacte din workbook; dacă textul se schimbă, construirea se oprește și arată care descriere trebuie actualizată.
- `tools/genereaza_site.py`: transformă Markdown în pagina site-ului, fără să atingă textul.
- `tools/verifica_site.py`: compară site-ul cu `content/` cuvânt cu cuvânt. Dacă apare o diferență, nu se publică nimic.
