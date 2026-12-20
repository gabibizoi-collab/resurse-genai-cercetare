::: kicker
Anexa G
:::

# Documentul și site-ul {#b_anexa_g}

Documentul se citește, se adnotează și se folosește pentru planificare. Site-ul se explorează, se actualizează și se proiectează în sală. Împreună închid ciclul unei resurse educaționale deschise: documentul fixează o versiune care poate fi citată, iar site-ul o ține la zi.

## Ce adaugă site-ul și cum se corelează cu documentul {#b_anexa_g_1}

**Ce adaugă site-ul față de document.** Interactivitate: căutare, filtre, secțiuni pliabile, butoane de copiere pentru prompturi, jocuri și teste cu răspuns imediat. Actualizare: o modificare publicată se vede imediat, fără o ediție nouă. Prezentare pentru activități: același conținut se proiectează direct în workshop, fără slide-uri separate. Acces: un singur link, deschis de pe orice dispozitiv, fără descărcare.

**Cum se corelează cele două.** Documentul rămâne versiunea de referință, stabilă și citabilă. Site-ul este versiunea de lucru. Corespondența dintre filele site-ului și părțile workbook-ului este în Anexa E. Conținutul nou apare întâi pe site. După ce a fost testat în sesiuni cu participanți, intră în ediția următoare a documentului.

## Cum construim site-ul {#b_anexa_g_2}

Lucrăm cu un asistent genAI (Claude, Anthropic). I-am dat textul workbook-ului și o abilitate (engl. *skill*), adică un set de instrucțiuni salvate care fixează regulile de lucru. Conținutul autorilor se păstrează cuvânt cu cuvânt și se schimbă doar prezentarea. Fiecare filă trimite la partea corespunzătoare din document. Asistentul generează paginile HTML. Noi le verificăm față de document și le publicăm gratuit pe GitHub Pages, care păstrează istoricul fiecărei modificări. Declarăm această utilizare după modelele din Partea 5.

## Alternative {#b_anexa_g_3}

De la cea mai simplă la cea mai flexibilă:

  -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  **Variantă**                                                                                                            **Avantaje**                                                             **Limite**
  ----------------------------------------------------------------------------------------------------------------------- ------------------------------------------------------------------------ ------------------------------------------------------------------
  **Google Sites**                                                                                                        Fără cod, editare în echipă, gratuit cu un cont Google                   Interactivitate redusă; depinde de cont și de platformă

  **Site-uri generate în Gemini Notebook (Partea 3)**                                                                     Rapid, pornind de la sursele proprii                                     Control redus asupra structurii; se actualizează prin regenerare

  **Pagini HTML scrise de mână sau generate cu genAI, găzduite pe GitHub Pages, Netlify sau pe serverul universității**   Control complet, interactivitate bogată, istoricul versiunilor           E nevoie de cineva care să întrețină codul

  **Platforme pentru cărți deschise (Pressbooks, Quarto, Jupyter Book)**                                                  Gândite pentru manuale OER; din același text rezultă site, PDF și EPUB   Durează până se învață; aspect mai sobru

  **Moodle (carte, pagini, lecții)**                                                                                      Integrat în cursuri, cu urmărirea progresului                            Accesibil doar utilizatorilor platformei
  -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

## Limite {#b_anexa_g_4}

**Întreținere.** Un site nu se actualizează singur. Fără un responsabil și fără timp alocat, se învechește la fel ca un document static.

**Linkuri.** Adresele externe se schimbă sau dispar, așa că se verifică periodic, manual sau cu un verificator automat.

**Acces.** Platformele gratuite își pot schimba condițiile, unele rețele instituționale blochează anumite domenii, iar conținutul din spatele unui cont nu e accesibil tuturor. De aceea, păstrați fișierele sursă și în afara platformei.

**Citare.** Un site care se schimbă nu poate fi citat ca versiune fixă, așa că fiecare versiune se arhivează, de exemplu în Zenodo, cu DOI.

**Fidelitate.** Tot ce a fost generat sau rearanjat cu genAI se verifică față de document înainte de publicare.

## Actualizarea continuă {#b_anexa_g_5}

**1. Un responsabil și un ritm:** site-ul (știri, instrumente, linkuri) se verifică lunar, iar documentul are o ediție revizuită o dată pe semestru sau pe an.

**2. Versiuni numerotate** și un jurnal al modificărilor (ce s-a schimbat și când), afișat pe site și în document.

**3. Arhivare:** fiecare ediție a documentului primește DOI propriu, iar site-ul indică versiunea curentă.

**4. Contribuțiile cititorilor:** autorii verifică sugestiile primite (prin e-mail sau printr-un formular). Ele intră întâi pe site, apoi în document.

**5. Aceleași reguli ca la prima publicare:** conținut verificat, surse citate, utilizarea genAI declarată.

**6. PDF-ul la zi:** la fiecare modificare a site-ului se generează automat o versiune PDF, cu data și numărul versiunii, care se descarcă de pe site. Ediția publicată la editură rămâne versiunea de referință, citabilă.

Ciclul resursei deschise se închide astfel: creare → publicare cu licență deschisă → folosire în sesiuni → feedback → revizuire → o nouă versiune arhivată.

[^1]:  În acest tip de studiu, **„cărți amestecate”** (*shuffled books*) înseamnă **aceleași cărți reale, dar cu ordinea cuvintelor amestecată aleatoriu** — o procedură pe care autorii studiului original (Reagan et al., 2016) au numit-o ***„salată de cuvinte”*** (*word salad*). Ideea este simplă: textul păstrează exact același vocabular și aceleași frecvențe ale cuvintelor, dar își pierde complet intriga și coerența narativă.

[^2]:  Termenul preia metafora canarului din mină și conceptul de *canary trap* din securitatea informației: un element-semnal ascuns, invizibil pentru cititorul uman, dar preluat de un model de limbaj, folosit pentru a detecta utilizarea neautorizată a AI în redactarea recenziilor.
