::: kicker
Partea 3
:::

# Lucrați cu genAI {#b_part3}

## Prompting pentru cercetare {#b_sec_prompting}

Nu există promptul perfect. Seria de rapoarte Wharton arată că aceeași tehnică poate ajuta la o întrebare și strica la alta; constantă rămâne doar utilitatea instrucțiunilor explicite de format ([Meincke et al., 2025](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5165270)). De aceea învățăm să conversăm cu modelul, nu să colecționăm prompturi: „learning prompting, not prompts” (Ethan Mollick).

### Forma nu garantează conținutul: un articol gol

În 1974, *Journal of Applied Behavior Analysis* a publicat articolul lui Dennis Upper, [„The unsuccessful self-treatment of a case of «writer’s block»”](https://doi.org/10.1901/jaba.1974.7-497a) (figura 9): titlu, afiliere, o notă de subsol și nimic altceva. Recenzentul, publicat alături, îl laudă ca pe cel mai concis manuscris văzut vreodată, suficient de detaliat ca alții să poată replica eșecul.

![Captură: pagina Wiley Online Library a articolului „The Unsuccessful Self-Treatment of a Case of ‘Writer’s Block’”, de Dennis Upper, Journal of Applied Behavior Analysis, 1974. În dreapta se vede pagina articolului, cu comentariul unui evaluator.](media/image9.png){width="6.6930555555555555in" height="3.0430555555555556in"}

[]{#b_fig_9 .anchor}**Figura 9.** Pagina articolului lui Dennis Upper în Journal of Applied Behavior Analysis (1974)

Notă. Captură de ecran din Wiley Online Library după „The unsuccessful self-treatment of a case of «writer’s block»”, de Dennis Upper, 1974, Journal of Applied Behavior Analysis, 7(3), p. 497 (https://doi.org/10.1901/jaba.1974.7-497a)

Este umor academic, nu fraudă. Dar a pornit o mică literatură: replicări, inclusiv una „multisite, cross-culturală”, pe care editorul a acceptat-o fără să schimbe un cuvânt ([D–idden et al., 2007](https://doi.org/10.1901/jaba.2007.773)), și o [meta-analiză](https://doi.org/10.2466/28.PR0.115c12z0) care măsoară efectul după numărul de cuvinte din corpul lucrării (McLean și Thomas, 2014). Un studiu bibliometric a numărat 43 de citări ale articolului original: 12 îl folosesc satiric, ca exemplu de „nimic” sau de „precizie”, în lucrări fără legătură, iar 5 sunt eronate sau irelevante ([Yeung, 2024](https://doi.org/10.3390/publications12040035)).

::: caseta-piersica
**Lecția pentru prompting.** Forma recunoscută declanșează validarea: evaluare, publicare, citare. La fel, o cerere nespecificată produce un text fluent, cu forma unei sinteze, a unui rezumat sau a unei recenzii, iar forma nu spune nimic despre faptul că afirmațiile sunt adevărate sau că referințele există. Promptul nu este o rețetă, ci designul condițiilor în care răspunsul poate fi verificat.
:::

**Un model fără constrângeri produce text.**

**Un prompt bine conceput cere dovezi; cunoașterea o validați dvs.**

::: caseta-mov
**Condițiile de verificare (adăugați-le la orice cerere)**

::: prompt
\[Cererea dvs.\]
:::

::: prompt
Condiții:
:::

::: prompt
– Formulează doar afirmații pe care le poți susține; pentru fiecare, indică sursa sau scrie „fără sursă”.
:::

::: prompt
– Nu inventa referințe; marchează orice referință cu „de verificat”.
:::

::: prompt
– Separă faptele raportate de interpretări și de presupuneri.
:::

::: prompt
– Spune explicit ce nu știi și unde dovezile sunt contradictorii.
:::
:::

Despre termeni. „Zero-shot prompting” înseamnă o cerere fără exemple, nu o cerere fără constrângeri. „Green prompting” desemnează, în literatură, formularea prompturilor astfel încât să scadă consumul de energie al modelului ([Adamska et al., 2025](https://arxiv.org/abs/2503.10666)); vedeți și secțiunea despre costurile ascunse din [Etică și riscuri](#b_sec_etica).

### Trei scheme pentru structurarea cererii

::: caseta-verde
**PARTS**

**P**ersona (rolul), **A**im (obiectivul), **R**ecipients (publicul), **T**heme (stilul, tonul, parametrii), **S**tructure (formatul rezultatului).
:::

::: caseta-alba
**SIC**

**S**arcina (ce vreți să facă), **I**nstrucțiunile (cum), **C**ontextul (ce trebuie să știe înainte). După Levy și Pérez Albertos (2024).
:::

::: caseta-alba
**Persona · Sarcină · Context · Format**

Schema din [*Prompting guide 101*](https://services.google.com/fh/files/misc/gemini-for-google-workspace-prompting-guide-101.pdf) (Google, 2024). Formatul este componenta pe care o omitem cel mai des și cea care contează cel mai constant.
:::

### După ce trimiteți promptul

> **✓ Revizuiți** acuratețea și părtinirile: fiecare afirmație, cifră și referință.
>
> **✓ Adaptați** rezultatul pentru publicul și scopul vizat.
>
> **✓ Rafinați** în conversație: spuneți explicit ce e greșit și ce lipsește.
>
> **✓ Asumați-vă** produsul final și declarați ce ați delegat.

### Prompturi de pornire pentru cercetare

Toate rezultatele sunt puncte de plecare. Lucrările „influente” sau „lacunele din literatură” propuse de model se verifică în baze de date înainte de a intra într-un proiect.

::: caseta-mov
**Feedback critic, fără rescriere**

Ești evaluator pentru o revistă din domeniul \[domeniu\]. Citește secțiunea de mai jos și identifică cele mai slabe trei puncte ale argumentului, presupunerile nejustificate și afirmațiile care au nevoie de sursă. Nu rescrie textul. Pentru fiecare problemă, explică de ce contează și formulează o întrebare la care trebuie să răspund. \[text\]
:::

::: caseta-mov
**Explorarea unei teme de doctorat**

Mă interesează \[tema\]. Propune cinci direcții distincte pentru o teză de doctorat, fără suprapuneri între ele. Pentru fiecare: întrebarea de cercetare, tipul de date necesare, o metodă posibilă și un risc metodologic. Nu inventa referințe; dacă menționezi autori, marchează-i ca „de verificat”.
:::

::: caseta-mov
**Tehnica Feynman pentru un concept nou**

Vreau să înțeleg în profunzime \[concept\]. Pune-mi întrebări, pe rând, care să-mi testeze înțelegerea, chiar dacă nu voi ști să răspund. După fiecare răspuns al meu, semnalează neînțelegerile și lacunele, apoi continuă cu o întrebare mai dificilă.
:::

::: caseta-mov
**Contează limba? Testul în două limbi**

Trimiteți aceeași cerere în română și în engleză, de exemplu: „Mă interesează \[religia în perioada comunistă în România\]. Am nevoie de idei pentru o teză de doctorat. Generează cinci idei diferite.” Comparați varietatea ideilor, sursele și nuanțele locale.
:::

### Ghiduri oficiale și biblioteci de prompturi

-   [Anthropic: Prompt engineering overview](https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview)- Ghidul pentru Claude

-   [OpenAI: GPT-4.1 Prompting Guide](https://cookbook.openai.com/examples/gpt4-1_prompting_guide)- Verificați dacă există un ghid pentru versiunea curentă a modelului

-   [Google: Prompting guide 101 (PDF)](https://services.google.com/fh/files/misc/gemini-for-google-workspace-prompting-guide-101.pdf) - Ghidul rapid pentru Gemini în Workspace

-   [Ethan Mollick: More Useful Things](https://www.moreusefulthings.com/prompts) - Bibliotecă de prompturi testate, inclusiv pentru profesori

-   [Learn Prompting](https://learnprompting.org) - Curs deschis, de la noțiuni de bază la tehnici avansate

-   [Wharton Generative AI Labs: Prompting Science Reports](https://gail.wharton.upenn.edu/research-and-insights/tech-report-prompt-engineering-is-complicated-and-contingent/) - Seria de rapoarte experimentale despre ce funcționează și ce nu

## Un model AI face o cercetare aproape singur {#b_povesti}

Un model precum Claude poate duce la capăt o cercetare întreagă pornind de la o cerere scurtă, cu intervenție umană redusă. Pentru a verifica însă rezultatul, aveți în continuare nevoie de cunoștințele de bază ale cercetătorului.

![Captură din pagina „Is there a universal story?”: scheme ale intrigii de la Aristotel la Reagan și colaboratorii și șapte grupe de linii narative, cu procente: 38% cădere și revenire, 19% creștere, cădere, creștere, 11% creștere și cădere, 11% cădere, 10% creștere, 4% cădere, creștere, cădere, 7% altceva.](media/image10.jpg "Captură din pagina „Is there a universal story?”: scheme ale intrigii de la Aristotel la Reagan și c"){width="3.849838145231846in" height="2.3987456255468067in"}

[]{#b_fig_10 .anchor}**Figura 10.** Pagina principală a proiectului *Is there a universal story?* — un studiu generat de un model genAI

*Notă.* Captură de ecran după *Is there a universal story?*, atribuit modelului Claude (Anthropic), f.d. Subsolul figurii precizează: *„Read, counted and drawn by an AI. No person checked the readings.”* („Citit, numărat și desenat de un model AI. Nicio persoană nu a verificat lecturile.”). Disponibil la <https://is-there-a-universal-story.netlify.app/>

::: caseta-alba
**Cererea**

Ethan Mollick i-a cerut modelului Fable (Anthropic) să replice cercetarea despre arcurile emoționale ale poveștilor (Reagan et al., 2016), apoi să caute ce este universal în intrigă. El relatează că principala problemă a fost stilul greoi al textului („Claudespeak”), corectat după câteva observații ([**Mollick, 2026)**](https://www.oneusefulthing.org/p/fable-52-and-jagged-agi)
:::

::: caseta-verde
**Rezultatul**

Modelul a citit 1.186 de povești în engleză. Concluzia: nu există o singură formă sau intrigă, dar majoritatea poveștilor sunt construite din câteva elemente comune. Lectura și clasificarea au fost făcute însă tot de modele AI, fără verificare umană.

[**Site-ul cercetării, cu metoda și limitele**](https://is-there-a-universal-story.netlify.app/)
:::

::: caseta-alba
**Ce înseamnă „de la zero”**

Modelul a pornit de la o cerere, nu din nimic: a folosit teorii, corpusuri și o metodă publicate anterior de alți cercetători (precum Reagan et al., 2016). În plus, este un singur exemplu, relatat chiar de cel care l-a comandat ([**Reagan et al., 2016)**](https://doi.org/10.1140/epjds/s13688-016-0093-1).
:::

### Ce trebuie să știți ca să verificați

1.  **Corpusul.** Ce texte au fost incluse și cum au fost alese? Aici eșantionul nu este aleatoriu, iar textele au fost citite în engleză, multe dintre ele în traducere.

2.  **Replicarea.** Ce s-a repetat și ce s-a schimbat față de studiul original? Reluarea analizei lexicale este un lucru; procentele din figură provin însă dintr-o altă procedură — judecata unui cititor AI despre soarta personajului.

3.  **Fidelitatea codării.** Sunt de acord cititorii între ei? Pentru forma poveștii: acord de 70%, kappa = 0,64. Însă doi cititori AI care cad de acord pot greși în același fel.

4.  **Termenul de comparație.** La cărțile reale, primele trei tipare explică 70% din variație; la cărțile amestecate[^1], 59%, iar la zgomotul aleatoriu, 60%. Ce dovedește, atunci, un tipar?

5.  **Planul de analiză.** A fost înregistrat înainte de analiză, într-un registru cu dată verificabilă? Într-un alt proiect din același articol, Mollick notează că modelul nu făcuse preînregistrarea cerută.

6.  **Concluzia și răspunderea.** Decurge într-adevăr din date? Și cine răspunde dacă se dovedește greșită?

::: caseta-piersica
**Mesajul.** Execuția poate fi delegată în mare măsură. Verificarea și răspunderea cer să știți ce este un eșantion, un acord între evaluatori, un termen de comparație și o preînregistrare.
:::

## Prompturi pentru textul propriu {#b_prompturi}

Lucrați doar pe propriul text, fără date ale participanților. Pentru manuscrise primite spre evaluare, răspunsul este „nu”. Al treilea exercițiu, „Feedback critic, fără rescriere”, este în secțiunea [Prompting](#b_sec_prompting).

::: caseta-mov
**Variabile de confuzie și explicații alternative**

::: prompt
Mai jos este designul studiului meu: întrebarea de cercetare, ipotezele, participanții, variabilele și procedura.
:::

::: prompt
Identifică variabilele de confuzie pe care nu le-am controlat și explicațiile alternative pentru rezultatul pe care îl aștept (nu le confunda cu mediatorii sau moderatorii). Pentru fiecare: prin ce mecanism contează, cum aș putea s-o controlez, s-o măsor sau s-o exclud și ce limită ar trebui să declar dacă nu pot.
:::

::: prompt
Nu rescrie designul. Nu inventa referințe; dacă menționezi studii, marchează-le „de verificat”.
:::

::: prompt
\[designul studiului\]
:::
:::

::: caseta-mov
**Comitetul de etică simulat**

::: prompt
Ești membru al comisiei de etică a cercetării într-o universitate din Uniunea Europeană. Citește protocolul de mai jos și formulează întrebările pe care le-ar pune comisia despre: consimțământul informat, protecția datelor (GDPR), riscurile pentru participanți, grupurile vulnerabile și instrumentele digitale folosite, inclusiv cele cu inteligență artificială.
:::

::: prompt
Ordonează întrebările după gravitate. Nu aproba și nu respinge protocolul.
:::

::: prompt
\[protocolul, fără date personale\]
:::
:::

## Profilul de cercetător și CV-ul narativ {#b_profil}

Profilurile sunt citite azi și de evaluatori, și de instrumentele AI, care preiau datele din OpenAlex, Semantic Scholar și ORCID. Exercițiul pornește de la propriul profil și se încheie cu întrebarea care contează: ce poate face AI pentru un CV narativ și ce trebuie să rămână al dvs.

1.  **Căutați-vă** în OpenAlex sau Impactum

2.  **Comparați** cu ORCID: lucrări, afiliere, variante de nume

3.  **Discutați** impactul ca număr public

4.  **Schițați** CV-ul narativ, cu AI ca intervievator

::: caseta-verde
**1 · Căutați-vă î**n [OpenAlex](https://openalex.org) sau [Impactum](https://impactum.datasweep.app): Lucrările vă sunt atribuite corect? Afilierea este cea actuală? Apar variantele numelui, cu și fără diacritice?
:::

::: caseta-alba
**2 · Comparați cu ORCID**

[ORCID](https://orcid.org) este nodul central: conectați-l la Crossref, ca lucrările noi să apară automat. O eroare din OpenAlex ajunge în Consensus, Elicit și în celelalte instrumente care citesc de acolo.
:::

::: caseta-alba
**3 · Discutați**

Ce câștigăm și ce pierdem când impactul devine un număr public, comparabil cu al colegilor? Repere: [CoARA](https://coara.eu), [DORA](https://sfdora.org) și citările cumpărate pe Google Scholar (Ibrahim et al., 2024, în [Lecturi](#b_annexB)).
:::

::: caseta-piersica
**4 · Ce este un CV narativ.** Înlocuiește lista de publicații cu o relatare argumentată, cu dovezi, a contribuțiilor. Formatul cel mai folosit este [Résumé for Research and Innovation (R4RI)](https://www.ukri.org/apply-for-funding/develop-your-application/resume-for-research-and-innovation-r4ri-guidance/) al UKRI, construit pe [Résumé for Researchers](https://royalsociety.org/topics-policy/projects/research-culture/tools-for-support/resume-for-researchers/) al Royal Society, cu patru module: contribuția la cunoaștere (idei, instrumente, metode), dezvoltarea altora, contribuția la comunitatea de cercetare și contribuția la societate și la utilizatorii cercetării. Formate apropiate au [FNR](https://fnr.lu/narrative-cv) (Luxemburg), [HRB](https://www.hrb.ie/wp-content/uploads/2025/02/Narrative-style-CV-EXPLAINER-AND-GUIDANCE-.pdf) (Irlanda), SNSF și NWO ([proiectul NARRATIVES](https://researchonresearch.org/implementing-narrative-cvs-five-recommendations-for-funders/)). La ERC, CV-ul și track record-ul au devenit un singur document, cu loc pentru întreruperi de carieră și parcursuri neconvenționale ([vezi ERC](https://erc.europa.eu/news-events/magazine-article/researchers-experience-narrative-CV)). CoARA include [impactul modelelor de limbaj asupra CV-urilor narative](https://experiments.coara.org/ideas/narrative-cvs/) printre temele încă nestudiate.
:::

**Unde ajută genAI**

> **✓ Ca intervievator.** Vă pune întrebări și vă amintește contribuțiile pe care nu le treceți de obicei: seturi de date, software, recenzii, mentorat, materiale deschise, colaborări cu practicieni.
>
> **✓ La structură.** Așază contribuțiile pe modulele cerute de finanțator și semnalează modulele goale.
>
> **✓ La limbă.** Traducere și corectură pentru varianta în engleză a CV-ului sau a profilului.
>
> **✓ Ca evaluator critic.** Arată afirmațiile fără dovadă și formulările generice, pe criteriile finanțatorului, fără să rescrie textul.
>
> **✓ La profiluri.** Biografia scurtă și cea lungă pentru ORCID, Google Scholar sau pagina instituției, pornind de la textul dvs.

**Unde se oprește**

> **▲ Nicio realizare inventată.** Modelul adaugă ușor cifre, premii sau un „impact” plauzibil. Fiecare afirmație are nevoie de o dovadă pe care o puteți arăta.
>
> **▲ Semnalul se pierde.** Într-un experiment pe angajări și investiții, accesul candidaților la ChatGPT a redus cu 4–9% acuratețea cu care evaluatorii deosebesc experții de neexperți. La candidații din țări non-anglofone efectul a fost invers: evaluarea a devenit mai precisă ([Cowgill et al., 2026](https://doi.org/10.1287/mnsc.2024.07027)).
>
> **▲ Regulile finanțatorului.** [Declarația comună a finanțatorilor britanici](https://wellcome.org/about-us/positions-and-statements/joint-statement-generative-ai) (UKRI, Wellcome, Royal Society și alții, revizuită în iunie 2026) permite traducerea, corectura, formatarea și generarea de idei, dar interzice generarea unei cereri sau a unor secțiuni „fără implicare umană”. Verificați regulile finanțatorului dvs.
>
> **▲ Datele altora.** Numele doctoranzilor, ale colaboratorilor sau ale beneficiarilor din modulul „dezvoltarea altora” sunt date personale: nu le încărcați în conturi personale.
>
> **▲ Vocea proprie.** CV-ul narativ este citit ca relatarea dvs. Un text care sună ca al tuturor nu vă distinge.

::: caseta-mov
**Interviul pentru CV-ul narativ**

::: prompt
Vreau să scriu un CV narativ în formatul \[R4RI / CV and track record ERC / formatul finanțatorului\]. Nu scrie încă textul.
:::

::: prompt
Intervievează-mă: pune-mi câte o întrebare, pe rând, despre contribuțiile mele la (1) generarea de cunoaștere, (2) mentorat, formarea colegilor și colaborarea în echipă, (3) comunitatea de cercetare și (4) societate și beneficiarii cercetării.
:::

::: prompt
Pentru fiecare contribuție, cere-mi rolul meu exact și dovada concretă (publicație, set de date, software, proiect, rezultat, beneficiari) — nu trece la următoarea întrebare până nu lămurim ambele detalii sau nu spun că lipsesc.
:::

::: prompt
Nu adăuga realizări, cifre, premii sau afirmații de impact pe care nu le-am menționat eu.
:::

::: prompt
La final, structurează contribuțiile pe cele patru module — fiecare cu rolul meu și dovada ei — și marchează cu „DE COMPLETAT” ce lipsește.
:::
:::

::: caseta-mov
**Feedback de evaluator, fără rescriere**

::: prompt
Mai jos sunt CV-ul meu narativ și criteriile de evaluare ale finanțatorului.
:::

::: prompt
Ca evaluator al acestui finanțator, spune-mi: ce afirmații nu au dovadă, unde rolul meu este neclar, ce formulări sunt generice și ce contribuții importante par să lipsească.
:::

::: prompt
Nu rescrie textul și nu propune realizări noi.
:::

::: prompt
\[CV-ul narativ\]
:::

::: prompt
\[criteriile de evaluare\]
:::
:::

::: caseta-mov
**Declarație (adaptați, dacă finanțatorul o cere)**

::: prompt
Am folosit \[instrument, versiune\] pentru a structura contribuțiile pe modulele CV-ului și pentru corectura textului în limba engleză. Contribuțiile, dovezile și formulările finale îmi aparțin; am verificat fiecare afirmație.
:::
:::

## Site-uri interactive cu Gemini Notebook {#b_sec_gemini}

Din noiembrie 2026, Gemini Notebook (fostul NotebookLM) poate transforma sursele dintr-un notebook în mici aplicații web: matrice filtrabile, hărți conceptuale, cronologii, comparatoare, simulatoare. Secțiunea propune un flux de lucru în cinci pași și șase prompturi gata de rulat, construite pe o întrebare-exemplu, plus nouă idei de extindere. Înlocuiți întrebarea cu cea proprie și rulați.

::: caseta-verde
**Ce este**

O aplicație web generată din sursele bifate în notebook. Scrieți cererea în chat; site-ul apare în panoul Studio, se deschide într-o filă nouă și se poate partaja prin link. Nu e nevoie de programare.
:::

::: caseta-alba
**Cine are acces**

Lansare globală pe 16 noiembrie 2026, pe web, pentru utilizatorii de peste 18 ani, inclusiv conturile Workspace. Pe contul universității, funcția depinde de setările administratorului. Din 2 septembrie 2026, limitele depind de resursele de calcul consumate: cota se reîmprospătează la 5 ore, până la atingerea limitei săptămânale ([Gemini Notebook Help](https://support.google.com/gemininotebook/answer/17670842?hl=en)). La conturile de serviciu sau de studii, nivelul depinde de [ediția Google Workspace](https://support.google.com/gemininotebook/answer/16337734?hl=en).
:::

::: caseta-alba
**Numele**

NotebookLM a fost redenumit Gemini Notebook pe 16 iulie 2026. Linkurile vechi și caietele partajate redirecționează automat. Notebookurile sunt accesibile și din aplicația Gemini.
:::

::: caseta-piersica
**Principiul care trece prin toate site-urile: instrumentul vede doar ce i-ați dat.** Un site arată lacunele, influența studiilor și metodele din sursele dvs., nu din domeniu. Ce lipsește din corpus lipsește și de pe site. Absențele le găsiți căutând în afara notebookului: Google Scholar, ResearchRabbit, Inciteful.
:::

###  Fluxul de lucru în cinci pași

1.  **Pregătiți corpusul-** o întrebare, 10–30 de surse alese de dvs.

2.  **Copiați promptul** formula în patru părți, de mai jos

3.  **Generați** în chat; deschideți din Studio

4.  **Verificați** acoperire, citări, cifre, etichete

5.  **Partajați și declarați** ce ați delegat, ce ați verificat

### Pasul 1. Pregătirea corpusului

> **✓ O singură întrebare de cercetare.** Un corpus amestecat produce teme largi și „conflicte” între domenii care nu se pot compara.
>
> **✓ Între 10 și 30 de surse, alese de dvs.** (de exemplu, exportate din Zotero). În panoul Surse bifați doar ce intră în analiză.
>
> **✓ Denumiți fișierele „Autor An – titlu scurt”**, ca să recunoașteți imediat sursele în citări.
>
> **✓ Doar materiale pe care le puteți încărca:** lucrări publicate, open access sau la care aveți drept de utilizare. Nu încărcați manuscrise primite spre evaluare, propuneri de proiect sau date personale. Transcrierile de interviu, doar anonimizate și doar dacă acordul participanților permite.
>
> **✓ Păstrați lista surselor.** Vă trebuie la verificarea acoperirii și la declarare.

### Pasul 2. Formula promptului

Tutorialele folosesc trei părți: ce site vreți, ce arată, cum arată. Pentru cercetare adăugăm o a patra: regulile prin care site-ul tratează dovezile.

::: caseta-verde
**1 · Site-ul.** Numele și scopul: „Creează un site interactiv… din sursele selectate”, plus întrebarea de cercetare.
:::

::: caseta-alba
**2 · Conținutul.** Ce afișează, ce filtre are, ce se deschide la clic, ce se poate exporta.
:::

::: caseta-alba
**3 · Regulile de onestitate.** Doar corpusul, citare pentru fiecare afirmație, NR (neraportat) pentru ce lipsește, raportat separat de apreciere.
:::

::: caseta-verde
**4 · Designul.** Aspect sobru și lizibil. Fără insigne, bare de progres sau efecte care sugerează certitudine.
:::

::: caseta-mov
**Blocul de reguli de onestitate (adăugați-l la orice prompt propriu)**

::: prompt
Reguli:
:::

::: prompt
– Folosește exclusiv sursele selectate în acest notebook; nu adăuga informații din cunoștințele tale generale.
:::

::: prompt
– Fiecare afirmație are trimitere la sursa din care provine.
:::

::: prompt
– Marchează cu „NR” (neraportat) orice informație pe care sursa nu o conține; nu o deduce.
:::

::: prompt
– Separă valorile raportate în surse de aprecierile tale și etichetează-le vizibil: „raportat” sau „apreciere”.
:::

::: prompt
– Distinge frecvența unei teme de importanța ei științifică.
:::

::: prompt
– Etichetează relațiile (cauzală, corelațională, mediată, moderată) doar când sursele le susțin; altfel scrie „asociere” sau „neclar”.
:::

::: prompt
– Nu exagera tendințele și nu folosi etichete evaluative („reper”, „revoluționar”) dacă sursele nu le folosesc.
:::

::: prompt
– Afișează în antet câte surse din notebook au fost folosite și care au fost lăsate deoparte, cu motivul.
:::

::: prompt
– Fără elemente de joc: insigne, bare de progres, „descoperiri”.
:::
:::

### Pasul 3. Șase site-uri pentru șase etape ale cercetării

Toate prompturile pornesc de la o întrebare-exemplu: „Cum influențează feedbackul generat de AI scrisul academic al studenților?” Înlocuiți rândul „Întrebarea de cercetare” cu a dvs. Regulile de onestitate sunt deja incluse. Site-urile se pot genera în paralel: trimiteți promptul următor fără să așteptați.

::: caseta-verde
**01 · Sinteza literaturii**

### Matricea de evidențe

**Ce face.** Un tabel cu filtre pe an, design, nivel de studii și mărimea eșantionului. La clic pe un studiu se deschide fișa lui completă. Rezultatele filtrate se exportă în CSV.

**Când.** Sinteza literaturii, capitolul despre stadiul cunoașterii, pregătirea unei metaanalize.

+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+----------------------------------------------------------------------+
| **Verificați**\                                                                                                                                                                                                                                                                                |                                                                      |
| Câte studii apar în matrice față de câte surse ați bifat. Trei celule alese la întâmplare, confruntate cu PDF-ul. Câmpurile marcate NR chiar lipsesc din sursă.                                                                                                                                |                                                                      |
+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+----------------------------------------------------------------------+
| **Prompt 1 · Matricea de evidențe**                                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                                                     |                                                                      |
| Creează un site interactiv „Matrice de evidențe și sinteză a literaturii” din sursele selectate în acest notebook.                                                                                                                                                                             |                                                                      |
| :::                                                                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                                                     |                                                                      |
| Întrebarea de cercetare: „Cum influențează feedbackul generat de AI scrisul academic al studenților?”                                                                                                                                                                                          |                                                                      |
| :::                                                                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                                                     |                                                                      |
| Conținut:                                                                                                                                                                                                                                                                                      |                                                                      |
| :::                                                                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                                                     |                                                                      |
| – Un antet fix cu căutare instantanee și filtre pentru anul publicării, designul studiului (experimental, cvasi-experimental, sondaj, calitativ, metode mixte, sinteză), nivelul de studii al participanților și mărimea eșantionului.                                                         |                                                                      |
| :::                                                                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                                                     |                                                                      |
| – Studiile afișate într-un tabel sortabil, cu opțiunea de vizualizare ca grilă de carduri.                                                                                                                                                                                                     |                                                                      |
| :::                                                                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                                                     |                                                                      |
| – La clic pe un studiu, un panou cu: obiectivul cercetării, cadrul teoretic, participanții și contextul, instrumentul de feedback AI folosit, metodologia, rezultatele principale, rezultatele statistice raportate (inclusiv mărimea efectului, dacă există) și limitele declarate de autori. |                                                                      |
| :::                                                                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                                                     |                                                                      |
| – Etichete rapide pentru temele recurente și export CSV al rezultatelor filtrate.                                                                                                                                                                                                              |                                                                      |
| :::                                                                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                                                     |                                                                      |
| – În antet: numărul total de surse din notebook, câte au fost incluse în matrice și lista celor neincluse, cu motivul.                                                                                                                                                                         |                                                                      |
| :::                                                                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                                                     |                                                                      |
| Reguli:                                                                                                                                                                                                                                                                                        |                                                                      |
| :::                                                                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                                                     |                                                                      |
| – Folosește exclusiv sursele din notebook; nu adăuga studii din cunoștințele tale generale.                                                                                                                                                                                                    |                                                                      |
| :::                                                                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                                                     |                                                                      |
| – Fiecare afirmație are trimitere la sursă.                                                                                                                                                                                                                                                    |                                                                      |
| :::                                                                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                                                     |                                                                      |
| – Marchează cu „NR” (neraportat) orice câmp pe care sursa nu îl conține; nu completa prin deducție.                                                                                                                                                                                            |                                                                      |
| :::                                                                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                                                     |                                                                      |
| – Nu eticheta un studiu drept „reper” sau „important” decât dacă sursele o spun explicit.                                                                                                                                                                                                      |                                                                      |
| :::                                                                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                                                     |                                                                      |
| Design: interfață academică sobră, fundal deschis, tipografie clară, contrast bun, valorile statistice în font monospace. Fără animații, insigne sau bare de progres. Textul interfeței în limba română.                                                                                       |                                                                      |
| :::                                                                                                                                                                                                                                                                                            |                                                                      |
+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+----------------------------------------------------------------------+
:::

::: caseta-verde
**02 · Problema și lacuna**

### Teme, controverse și lacune

**Ce face.** Trei vizualizări legate între ele: distribuția temelor, rețeaua cuvintelor-cheie și matricea consens–controversă. Un clic pe o temă filtrează fragmentele citate.

**Când.** Formularea problemei de cercetare și argumentarea lacunei.

+----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+----------------------------------------------------------------------+
| **Verificați**\                                                                                                                                                                                          |                                                                      |
| Un „conflict” este o contradicție reală sau o diferență de populație, metodă ori măsurare? Contoarele corespund studiilor listate? Lacunele sunt ale corpusului, nu ale domeniului.                      |                                                                      |
+----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+----------------------------------------------------------------------+
| **Prompt 2 · Teme, controverse și lacune**                                                                                                                                                               |                                                                      |
|                                                                                                                                                                                                          |                                                                      |
| ::: prompt                                                                                                                                                                                               |                                                                      |
| Creează un site interactiv „Panou tematic și bibliometric” din sursele selectate în acest notebook.                                                                                                      |                                                                      |
| :::                                                                                                                                                                                                      |                                                                      |
|                                                                                                                                                                                                          |                                                                      |
| ::: prompt                                                                                                                                                                                               |                                                                      |
| Întrebarea de cercetare: „Cum influențează feedbackul generat de AI scrisul academic al studenților?”                                                                                                    |                                                                      |
| :::                                                                                                                                                                                                      |                                                                      |
|                                                                                                                                                                                                          |                                                                      |
| ::: prompt                                                                                                                                                                                               |                                                                      |
| Conținut:                                                                                                                                                                                                |                                                                      |
| :::                                                                                                                                                                                                      |                                                                      |
|                                                                                                                                                                                                          |                                                                      |
| ::: prompt                                                                                                                                                                                               |                                                                      |
| – Trei vizualizări sincronizate: (1) distribuția temelor de cercetare, (2) rețeaua de coocurență a cuvintelor-cheie, (3) matricea de consens și controversă.                                             |                                                                      |
| :::                                                                                                                                                                                                      |                                                                      |
|                                                                                                                                                                                                          |                                                                      |
| ::: prompt                                                                                                                                                                                               |                                                                      |
| – Un clic pe o temă, un cuvânt-cheie sau un dezacord filtrează un flux de fragmente citate din surse.                                                                                                    |                                                                      |
| :::                                                                                                                                                                                                      |                                                                      |
|                                                                                                                                                                                                          |                                                                      |
| ::: prompt                                                                                                                                                                                               |                                                                      |
| – Secțiuni separate pentru: teme recurente, subiecte emergente, rezultate contradictorii și lacune.                                                                                                      |                                                                      |
| :::                                                                                                                                                                                                      |                                                                      |
|                                                                                                                                                                                                          |                                                                      |
| ::: prompt                                                                                                                                                                                               |                                                                      |
| – Pentru fiecare dezacord: studiile implicate, ce afirmă fiecare și tipul dezacordului: contradicție a rezultatelor / diferență de populație sau context / diferență de metodă sau de măsurare / neclar. |                                                                      |
| :::                                                                                                                                                                                                      |                                                                      |
|                                                                                                                                                                                                          |                                                                      |
| ::: prompt                                                                                                                                                                                               |                                                                      |
| – În antet: numărul total de surse din notebook, câte au fost analizate și lista celor neincluse, cu motivul.                                                                                            |                                                                      |
| :::                                                                                                                                                                                                      |                                                                      |
|                                                                                                                                                                                                          |                                                                      |
| ::: prompt                                                                                                                                                                                               |                                                                      |
| Reguli:                                                                                                                                                                                                  |                                                                      |
| :::                                                                                                                                                                                                      |                                                                      |
|                                                                                                                                                                                                          |                                                                      |
| ::: prompt                                                                                                                                                                                               |                                                                      |
| – Calculează frecvența temelor și relațiile dintre cuvintele-cheie exclusiv din sursele notebookului.                                                                                                    |                                                                      |
| :::                                                                                                                                                                                                      |                                                                      |
|                                                                                                                                                                                                          |                                                                      |
| ::: prompt                                                                                                                                                                                               |                                                                      |
| – Distinge frecvența unei teme de importanța ei științifică.                                                                                                                                             |                                                                      |
| :::                                                                                                                                                                                                      |                                                                      |
|                                                                                                                                                                                                          |                                                                      |
| ::: prompt                                                                                                                                                                                               |                                                                      |
| – Contoarele (câte studii susțin sau contrazic o afirmație) trebuie să corespundă exact listei de studii afișate.                                                                                        |                                                                      |
| :::                                                                                                                                                                                                      |                                                                      |
|                                                                                                                                                                                                          |                                                                      |
| ::: prompt                                                                                                                                                                                               |                                                                      |
| – Formulează lacunele ca „lacune în acest corpus”, nu ca lacune ale domeniului.                                                                                                                          |                                                                      |
| :::                                                                                                                                                                                                      |                                                                      |
|                                                                                                                                                                                                          |                                                                      |
| ::: prompt                                                                                                                                                                                               |                                                                      |
| – Fiecare afirmație are trimitere la sursă.                                                                                                                                                              |                                                                      |
| :::                                                                                                                                                                                                      |                                                                      |
|                                                                                                                                                                                                          |                                                                      |
| ::: prompt                                                                                                                                                                                               |                                                                      |
| Design: grilă modulară de tip „bento”, fundal deschis, culori distincte pentru consens și controversă, legende vizibile. Fără animații decorative. Textul interfeței în limba română.                    |                                                                      |
| :::                                                                                                                                                                                                      |                                                                      |
+----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+----------------------------------------------------------------------+
:::

::: caseta-verde
**03 · Cadrul teoretic**

### Harta conceptuală

**Ce face.** Constructele devin noduri, iar relațiile dintre ele sunt etichetate (cauzală, corelațională, mediată, moderată). La clic: definiție, citări, dovezi contrare. Spre deosebire de Mind Map din Studio, care organizează temele ierarhic, harta arată direcția și natura relațiilor.

**Când.** Înainte de a scrie cadrul teoretic, nu după.

+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+----------------------------------------------------------------------+
| **Verificați**\                                                                                                                                                                                                                                                        |                                                                      |
| Fiecare relație „cauzală” provine dintr-un studiu experimental sau cvasi-experimental? Confruntați-o cu designul din matrice. Harta arată ce leagă sursele; cadrul teoretic îl alegeți și îl argumentați dvs.                                                          |                                                                      |
+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+----------------------------------------------------------------------+
| **Prompt 3 · Harta conceptuală**                                                                                                                                                                                                                                       |                                                                      |
|                                                                                                                                                                                                                                                                        |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                             |                                                                      |
| Creează un site interactiv „Cadru teoretic și hartă conceptuală” din sursele selectate în acest notebook.                                                                                                                                                              |                                                                      |
| :::                                                                                                                                                                                                                                                                    |                                                                      |
|                                                                                                                                                                                                                                                                        |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                             |                                                                      |
| Întrebarea de cercetare: „Cum influențează feedbackul generat de AI scrisul academic al studenților?”                                                                                                                                                                  |                                                                      |
| :::                                                                                                                                                                                                                                                                    |                                                                      |
|                                                                                                                                                                                                                                                                        |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                             |                                                                      |
| Conținut:                                                                                                                                                                                                                                                              |                                                                      |
| :::                                                                                                                                                                                                                                                                    |                                                                      |
|                                                                                                                                                                                                                                                                        |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                             |                                                                      |
| – Reprezintă variabilele, constructele și mecanismele din surse ca noduri conectate (de exemplu, dacă apar în surse: tipul de feedback AI, literația de feedback, autoreglarea, efortul de revizuire, calitatea textului, vocea auctorială, dependența de instrument). |                                                                      |
| :::                                                                                                                                                                                                                                                                    |                                                                      |
|                                                                                                                                                                                                                                                                        |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                             |                                                                      |
| – Etichetează relațiile ca: cauzală, corelațională, pozitivă, negativă, mediată sau moderată.                                                                                                                                                                          |                                                                      |
| :::                                                                                                                                                                                                                                                                    |                                                                      |
|                                                                                                                                                                                                                                                                        |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                             |                                                                      |
| – La clic pe un nod: evidențiază nodurile conectate și deschide un panou cu definiția, citările care îl susțin și dovezile contrare.                                                                                                                                   |                                                                      |
| :::                                                                                                                                                                                                                                                                    |                                                                      |
|                                                                                                                                                                                                                                                                        |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                             |                                                                      |
| – La clic pe o relație: justificarea empirică, designul studiului și citările.                                                                                                                                                                                         |                                                                      |
| :::                                                                                                                                                                                                                                                                    |                                                                      |
|                                                                                                                                                                                                                                                                        |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                             |                                                                      |
| – Filtre pe tipul de relație și o legendă permanentă.                                                                                                                                                                                                                  |                                                                      |
| :::                                                                                                                                                                                                                                                                    |                                                                      |
|                                                                                                                                                                                                                                                                        |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                             |                                                                      |
| Reguli:                                                                                                                                                                                                                                                                |                                                                      |
| :::                                                                                                                                                                                                                                                                    |                                                                      |
|                                                                                                                                                                                                                                                                        |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                             |                                                                      |
| – Etichetează o relație doar când este susținută de dovezi din surse.                                                                                                                                                                                                  |                                                                      |
| :::                                                                                                                                                                                                                                                                    |                                                                      |
|                                                                                                                                                                                                                                                                        |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                             |                                                                      |
| – Folosește eticheta „cauzală” doar pentru relații susținute de studii experimentale sau cvasi-experimentale; altfel folosește „asociere”.                                                                                                                             |                                                                      |
| :::                                                                                                                                                                                                                                                                    |                                                                      |
|                                                                                                                                                                                                                                                                        |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                             |                                                                      |
| – Distinge relațiile stabilite (mai multe studii concordante) de cele propuse sau incerte (un singur studiu sau rezultate mixte).                                                                                                                                      |                                                                      |
| :::                                                                                                                                                                                                                                                                    |                                                                      |
|                                                                                                                                                                                                                                                                        |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                             |                                                                      |
| – Folosește exclusiv sursele din notebook; fiecare nod și fiecare relație au trimitere la sursă.                                                                                                                                                                       |                                                                      |
| :::                                                                                                                                                                                                                                                                    |                                                                      |
|                                                                                                                                                                                                                                                                        |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                             |                                                                      |
| Design: fundal deschis, noduri colorate pe categorii, relațiile stabilite cu linie continuă, cele propuse sau incerte cu linie punctată. Fără efecte luminoase și fără indicatori de progres. Textul interfeței în limba română.                                       |                                                                      |
| :::                                                                                                                                                                                                                                                                    |                                                                      |
+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+----------------------------------------------------------------------+
:::

::: caseta-verde
**04 · Introducerea**

### Cronologia surselor

**Ce face.** Repere ordonate în timp, filtrabile pe categorii, cu panou de context și fragment citat. La final, un rezumat al perioadelor.

**Când.** Secțiunea istorică a introducerii, prezentări, ghidarea doctoranzilor.

+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+----------------------------------------------------------------------+
| **Verificați**\                                                                                                                                                                                                                               |                                                                      |
| Este istoria surselor dvs., nu a domeniului: un studiu fundamental absent din corpus lipsește și de pe cronologie. Confruntați citatele literal cu PDF-ul. Influența reală a unui studiu se verifică prin citări (ResearchRabbit, Inciteful). |                                                                      |
+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+----------------------------------------------------------------------+
| **Prompt 4 · Cronologia surselor**                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                               |                                                                      |
| ::: prompt                                                                                                                                                                                                                                    |                                                                      |
| Creează un site interactiv „Cronologia reperelor și a evoluției temei” din sursele selectate în acest notebook.                                                                                                                               |                                                                      |
| :::                                                                                                                                                                                                                                           |                                                                      |
|                                                                                                                                                                                                                                               |                                                                      |
| ::: prompt                                                                                                                                                                                                                                    |                                                                      |
| Întrebarea de cercetare: „Cum influențează feedbackul generat de AI scrisul academic al studenților?”                                                                                                                                         |                                                                      |
| :::                                                                                                                                                                                                                                           |                                                                      |
|                                                                                                                                                                                                                                               |                                                                      |
| ::: prompt                                                                                                                                                                                                                                    |                                                                      |
| Conținut:                                                                                                                                                                                                                                     |                                                                      |
| :::                                                                                                                                                                                                                                           |                                                                      |
|                                                                                                                                                                                                                                               |                                                                      |
| ::: prompt                                                                                                                                                                                                                                    |                                                                      |
| – Ordonează cronologic: modele teoretice, instrumente și scale de măsurare, studii de referință, schimbări metodologice, schimbări de politici sau reglementări și apariția tehnologiilor relevante.                                          |                                                                      |
| :::                                                                                                                                                                                                                                           |                                                                      |
|                                                                                                                                                                                                                                               |                                                                      |
| ::: prompt                                                                                                                                                                                                                                    |                                                                      |
| – Filtre pentru fiecare categorie și un selector de an care mută cronologia direct la anul ales.                                                                                                                                              |                                                                      |
| :::                                                                                                                                                                                                                                           |                                                                      |
|                                                                                                                                                                                                                                               |                                                                      |
| ::: prompt                                                                                                                                                                                                                                    |                                                                      |
| – Fiecare reper afișează anul, un titlu scurt și primul autor.                                                                                                                                                                                |                                                                      |
| :::                                                                                                                                                                                                                                           |                                                                      |
|                                                                                                                                                                                                                                               |                                                                      |
| ::: prompt                                                                                                                                                                                                                                    |                                                                      |
| – La clic: contextul, rezultatele principale, un fragment citat literal din sursă (cu pagina, dacă există) și felul în care este citat de celelalte surse din notebook.                                                                       |                                                                      |
| :::                                                                                                                                                                                                                                           |                                                                      |
|                                                                                                                                                                                                                                               |                                                                      |
| ::: prompt                                                                                                                                                                                                                                    |                                                                      |
| – La final, un rezumat al perioadelor prin care a trecut tema.                                                                                                                                                                                |                                                                      |
| :::                                                                                                                                                                                                                                           |                                                                      |
|                                                                                                                                                                                                                                               |                                                                      |
| ::: prompt                                                                                                                                                                                                                                    |                                                                      |
| Reguli:                                                                                                                                                                                                                                       |                                                                      |
| :::                                                                                                                                                                                                                                           |                                                                      |
|                                                                                                                                                                                                                                               |                                                                      |
| ::: prompt                                                                                                                                                                                                                                    |                                                                      |
| – Titlul și antetul precizează „Cronologia surselor din acest notebook”, nu cronologia domeniului.                                                                                                                                            |                                                                      |
| :::                                                                                                                                                                                                                                           |                                                                      |
|                                                                                                                                                                                                                                               |                                                                      |
| ::: prompt                                                                                                                                                                                                                                    |                                                                      |
| – Descrie influența unui studiu doar prin trimiterile din celelalte surse ale notebookului.                                                                                                                                                   |                                                                      |
| :::                                                                                                                                                                                                                                           |                                                                      |
|                                                                                                                                                                                                                                               |                                                                      |
| ::: prompt                                                                                                                                                                                                                                    |                                                                      |
| – Marchează cu eticheta „interpretare” periodizarea și orice calificativ de tip „reper” sau „schimbare de paradigmă”.                                                                                                                         |                                                                      |
| :::                                                                                                                                                                                                                                           |                                                                      |
|                                                                                                                                                                                                                                               |                                                                      |
| ::: prompt                                                                                                                                                                                                                                    |                                                                      |
| – Evidențiază tendințele fără a le exagera semnificația.                                                                                                                                                                                      |                                                                      |
| :::                                                                                                                                                                                                                                           |                                                                      |
|                                                                                                                                                                                                                                               |                                                                      |
| ::: prompt                                                                                                                                                                                                                                    |                                                                      |
| – Citatele sunt reproduse literal; dacă un fragment este reformulat, nu folosi ghilimele și marchează-l „parafrază”.                                                                                                                          |                                                                      |
| :::                                                                                                                                                                                                                                           |                                                                      |
|                                                                                                                                                                                                                                               |                                                                      |
| ::: prompt                                                                                                                                                                                                                                    |                                                                      |
| Design: estetică de muzeu științific, fundal alb cald, titluri cu serif, cronologie orizontală cu navigare pe ani. Fără animații excesive. Textul interfeței în limba română.                                                                 |                                                                      |
| :::                                                                                                                                                                                                                                           |                                                                      |
+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+----------------------------------------------------------------------+
:::

::: caseta-verde
**05 · Metodologia**

### Comparatorul de designuri

**Ce face.** Pornește de la tipul întrebării, păstrează doar designurile care îi pot răspunde, apoi le filtrează după constrângeri. La final oferă o recomandare argumentată, cu citări.

**Când.** Alegerea metodei, secțiunea de metodologie, proiectul de doctorat.

+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+----------------------------------------------------------------------+
| **Verificați**\                                                                                                                                                                                                                                                                                                                    |                                                                      |
| Valorile marcate „raportat” au citare. Recomandarea compară designuri care răspund aceleiași întrebări. Designurile potrivite care lipsesc din corpus nu apar printre opțiuni.                                                                                                                                                     |                                                                      |
+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+----------------------------------------------------------------------+
| **Prompt 5 · Comparatorul de designuri**                                                                                                                                                                                                                                                                                           |                                                                      |
|                                                                                                                                                                                                                                                                                                                                    |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                                                                                         |                                                                      |
| Creează un site interactiv „Comparator de designuri de cercetare” pe baza designurilor și metodelor folosite în sursele selectate în acest notebook (de exemplu, dacă apar în surse: experiment, cvasi-experiment, sondaj transversal, studiu longitudinal, interviuri, analiza de conținut a textelor studenților, metode mixte). |                                                                      |
| :::                                                                                                                                                                                                                                                                                                                                |                                                                      |
|                                                                                                                                                                                                                                                                                                                                    |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                                                                                         |                                                                      |
| Întrebarea de cercetare: „Cum influențează feedbackul generat de AI scrisul academic al studenților?”                                                                                                                                                                                                                              |                                                                      |
| :::                                                                                                                                                                                                                                                                                                                                |                                                                      |
|                                                                                                                                                                                                                                                                                                                                    |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                                                                                         |                                                                      |
| Conținut:                                                                                                                                                                                                                                                                                                                          |                                                                      |
| :::                                                                                                                                                                                                                                                                                                                                |                                                                      |
|                                                                                                                                                                                                                                                                                                                                    |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                                                                                         |                                                                      |
| – Primul pas: utilizatorul alege tipul întrebării (descriere, asociere, efect cauzal, înțelegerea unui proces). Rămân active doar designurile care pot răspunde acelui tip de întrebare.                                                                                                                                           |                                                                      |
| :::                                                                                                                                                                                                                                                                                                                                |                                                                      |
|                                                                                                                                                                                                                                                                                                                                    |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                                                                                         |                                                                      |
| – Un tabel comparativ pe dimensiunile: tipul de inferență permis, mărimea eșantionului raportată în studii, durata, instrumentele de măsurare, cerințele etice (consimțământ, date personale, texte ale studenților), competențele necesare și limitele raportate de autori.                                                       |                                                                      |
| :::                                                                                                                                                                                                                                                                                                                                |                                                                      |
|                                                                                                                                                                                                                                                                                                                                    |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                                                                                         |                                                                      |
| – Glisoare pentru constrângeri: timp disponibil, acces la participanți, eșantion realizabil, resurse.                                                                                                                                                                                                                              |                                                                      |
| :::                                                                                                                                                                                                                                                                                                                                |                                                                      |
|                                                                                                                                                                                                                                                                                                                                    |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                                                                                         |                                                                      |
| – Un panou „cea mai bună potrivire” care explică recomandarea, cu citări, și spune ce nu poate răspunde designul recomandat.                                                                                                                                                                                                       |                                                                      |
| :::                                                                                                                                                                                                                                                                                                                                |                                                                      |
|                                                                                                                                                                                                                                                                                                                                    |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                                                                                         |                                                                      |
| Reguli:                                                                                                                                                                                                                                                                                                                            |                                                                      |
| :::                                                                                                                                                                                                                                                                                                                                |                                                                      |
|                                                                                                                                                                                                                                                                                                                                    |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                                                                                         |                                                                      |
| – Fiecare celulă din tabel indică dacă valoarea este „raportat” (cu citare) sau „apreciere”.                                                                                                                                                                                                                                       |                                                                      |
| :::                                                                                                                                                                                                                                                                                                                                |                                                                      |
|                                                                                                                                                                                                                                                                                                                                    |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                                                                                         |                                                                      |
| – Nu atribui scoruri numerice nesusținute și nu folosi diagrame radar cu valori care nu sunt raportate în surse.                                                                                                                                                                                                                   |                                                                      |
| :::                                                                                                                                                                                                                                                                                                                                |                                                                      |
|                                                                                                                                                                                                                                                                                                                                    |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                                                                                         |                                                                      |
| – Nu trata riscul de părtinire ca parametru reglabil; prezintă-l ca limită raportată.                                                                                                                                                                                                                                              |                                                                      |
| :::                                                                                                                                                                                                                                                                                                                                |                                                                      |
|                                                                                                                                                                                                                                                                                                                                    |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                                                                                         |                                                                      |
| – Compară doar designuri care pot răspunde aceluiași tip de întrebare.                                                                                                                                                                                                                                                             |                                                                      |
| :::                                                                                                                                                                                                                                                                                                                                |                                                                      |
|                                                                                                                                                                                                                                                                                                                                    |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                                                                                         |                                                                      |
| – Menționează în antet că pot exista designuri potrivite care nu apar în acest corpus.                                                                                                                                                                                                                                             |                                                                      |
| :::                                                                                                                                                                                                                                                                                                                                |                                                                      |
|                                                                                                                                                                                                                                                                                                                                    |                                                                      |
| ::: prompt                                                                                                                                                                                                                                                                                                                         |                                                                      |
| Design: interfață analitică sobră, fundal deschis, tabel lizibil, panoul de recomandare discret. Textul interfeței în limba română.                                                                                                                                                                                                |                                                                      |
| :::                                                                                                                                                                                                                                                                                                                                |                                                                      |
+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+----------------------------------------------------------------------+
:::

::: caseta-verde
**06 · Predare și diseminare**

### Simulatorul „Feedback AI: învățare sau delegare?”

**Ce face.** Glisoarele schimbă condițiile în care studentul folosește feedbackul genAI. Indicatorii calitativi arată direcția efectelor descrise în literatură. Sub simulator, un tabel leagă fiecare relație de sursa ei.

**Când.** Predare, diseminare, discuții cu studenții sau doctoranzii despre un mecanism.

**Corpus sugerat.** Pe lângă studiile empirice: literația de feedback (Carless & Boud, 2018), transferul cognitiv către instrumente (Risko & Gilbert, 2016), genAI și gândirea critică (Lee et al., 2025, în secțiunea [Lecturi](#b_annexB)).

+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+----------------------------------------------------------------------+
| **Verificați**\                                                                                                                                                                                                                                |                                                                      |
| Fiecare relație are sursă. Nivelurile sunt ilustrative, nu măsurători: sursele dau direcția, nu procentele.                                                                                                                                    |                                                                      |
+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+----------------------------------------------------------------------+
| **Prompt 6 · Simulatorul**                                                                                                                                                                                                                     |                                                                      |
|                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                     |                                                                      |
| Creează un simulator interactiv „Feedback AI și scris academic: învățare sau delegare?” din sursele selectate în acest notebook. Scopul este didactic: simulatorul ilustrează direcția relațiilor descrise în literatură și nu face predicții. |                                                                      |
| :::                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                     |                                                                      |
| Comenzi (glisoare cu trei niveluri: scăzut, mediu, ridicat):                                                                                                                                                                                   |                                                                      |
| :::                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                     |                                                                      |
| – cât din text rescrie AI în locul studentului;                                                                                                                                                                                                |                                                                      |
| :::                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                     |                                                                      |
| – literația de feedback a studentului;                                                                                                                                                                                                         |                                                                      |
| :::                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                     |                                                                      |
| – autoreglarea și planificarea revizuirii;                                                                                                                                                                                                     |                                                                      |
| :::                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                     |                                                                      |
| – cerința explicită a cadrului didactic de a justifica fiecare revizie;                                                                                                                                                                        |                                                                      |
| :::                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                     |                                                                      |
| – frecvența utilizării instrumentului.                                                                                                                                                                                                         |                                                                      |
| :::                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                     |                                                                      |
| Indicatori (calitativi: scăzut / mediu / ridicat, fără procente):                                                                                                                                                                              |                                                                      |
| :::                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                     |                                                                      |
| – calitatea reviziei;                                                                                                                                                                                                                          |                                                                      |
| :::                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                     |                                                                      |
| – efortul cognitiv propriu (riscul de transfer cognitiv către AI);                                                                                                                                                                             |                                                                      |
| :::                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                     |                                                                      |
| – păstrarea vocii auctoriale;                                                                                                                                                                                                                  |                                                                      |
| :::                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                     |                                                                      |
| – încrederea calibrată în feedback.                                                                                                                                                                                                            |                                                                      |
| :::                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                     |                                                                      |
| Rezultat: „predominant învățare”, „mixt” sau „predominant delegare”, cu o explicație scurtă.                                                                                                                                                   |                                                                      |
| :::                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                     |                                                                      |
| Sub simulator, un tabel cu fiecare relație folosită: comanda, indicatorul, direcția efectului, sursa care o susține și tipul studiului.                                                                                                        |                                                                      |
| :::                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                     |                                                                      |
| Reguli:                                                                                                                                                                                                                                        |                                                                      |
| :::                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                     |                                                                      |
| – Folosește doar relațiile susținute de sursele din notebook.                                                                                                                                                                                  |                                                                      |
| :::                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                     |                                                                      |
| – Dacă o comandă nu are sprijin în surse, afișeaz-o dezactivată, cu mențiunea „fără dovezi în corpus”.                                                                                                                                         |                                                                      |
| :::                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                     |                                                                      |
| – Afișează permanent mesajul: „Ilustrație didactică. Direcțiile provin din surse; nivelurile nu sunt valori măsurate.”                                                                                                                         |                                                                      |
| :::                                                                                                                                                                                                                                            |                                                                      |
|                                                                                                                                                                                                                                                |                                                                      |
| ::: prompt                                                                                                                                                                                                                                     |                                                                      |
| Design: panou de control curat, indicatori de tip cadran cu trei zone, fundal deschis, culori calme. Textul interfeței în limba română.                                                                                                        |                                                                      |
| :::                                                                                                                                                                                                                                            |                                                                      |
+------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+----------------------------------------------------------------------+
:::

### Pasul 4. Verificarea[]{#b_gs_2}[]{#b_gs_3}[]{#b_gs_4}[]{#b_gs_5}[]{#b_gs_6} {#b_gs_1}

Cinci întrebări, înainte de a folosi orice site într-un manuscris, o prezentare sau la curs.

> **✓ Acoperirea.** Câte surse apar pe site față de câte ați bifat? Care lipsesc și de ce?
>
> **✓ Citările.** Alegeți trei afirmații la întâmplare și găsiți-le în PDF.
>
> **✓ Cifrele.** Fiecare număr are o sursă sau eticheta „apreciere”?
>
> **✓ Etichetele.** „Cauzal”, „conflict”, „reper”: le justifică designul studiilor?
>
> **✓ Absențele.** Ce ar trebui să fie pe site și nu este? Căutați în afara notebookului.

Prompturi de corecție. Trimiteți-le în chat, ca prompt nou. Dacă instrumentul generează un site nou în loc să-l modifice pe cel existent, păstrați versiunea corectată.

::: caseta-mov
**Acoperire**

::: prompt
Adaugă în antetul site-ului numărul total de surse din notebook, câte au fost folosite și lista celor neincluse, fiecare cu motivul excluderii.
:::
:::

::: caseta-mov
**Valori nesusținute**

::: prompt
Marchează vizibil cu eticheta „apreciere” fiecare valoare sau scor care nu apare ca atare în surse. Elimină valorile care nu pot fi justificate printr-o sursă.
:::
:::

::: caseta-mov
**Etichete și elemente de joc**

::: prompt
Elimină etichetele evaluative („reper”, „revoluționar”, „esențial”) care nu apar în surse, precum și insignele, barele de progres și alte elemente de joc.
:::
:::

::: caseta-mov
**Contoare**

::: prompt
Verifică dacă toate contoarele și totalurile corespund exact listelor de studii afișate. Corectează orice nepotrivire și spune ce ai modificat.
:::
:::

::: caseta-mov
**Citate**

::: prompt
Pentru fiecare citat, adaugă pagina sau secțiunea din sursă. Dacă un fragment nu este reprodus literal, elimină ghilimelele și marchează-l „parafrază”.
:::
:::

::: caseta-mov
**Limba interfeței**

::: prompt
Rescrie interfața site-ului în limba engleză, fără să modifici conținutul, citările sau etichetele NR.
:::
:::

### Pasul 5. Partajare și declarare

::: caseta-piersica
**Linkul partajat face vizibil conținutul extras din surse.** Nu partajați site-uri construite din date nepublicate, confidențiale sau personale. Verificați cine are acces la link înainte de a-l trimite.
:::

::: caseta-mov
**Model de declarație (adaptați)**

::: prompt
Am folosit Gemini Notebook (Google; funcția „site-uri interactive”, \[luna, anul\]) pentru a organiza un corpus de \[N\] surse selectate de autori într-o \[matrice de evidențe / hartă conceptuală / cronologie\]. Promptul integral este disponibil în \[anexă / materiale suplimentare\]. Autorii au verificat extragerile, citările și relațiile față de textele originale. Instrumentul nu a fost folosit pentru a genera text din manuscris. Autorii își asumă întreaga răspundere pentru conținut.
:::
:::

Alte modele și categoriile STM: [Declarare și citare →](#b_sec_declarare)

### Alte prompturi {#b_alte_prompturi}

Copiați promptul, lipiți-l în chatul notebookului și completați ce apare între paranteze drepte. Aceste prompturi nu includ toate regulile: adăugați blocul de reguli de la pasul 2 și faceți cele cinci verificări.

::: caseta-mov
**Site de cercetare interactiv**

::: prompt
Construiește un site de cercetare interactiv, cu un aspect vizual impresionant, folosind sursele pe care le-am încărcat. Organizează informațiile în secțiuni accesibile printr-un clic, explicații extensibile, cronologii vizuale, tabele comparative și grafice interactive. Include un index tematic cu funcție de căutare, constatările principale și referințele surselor. Asigură-te că site-ul este ușor de navigat și că fiecare informație se bazează pe materialele pe care le-am încărcat.
:::
:::

::: caseta-mov
**Explicator vizual pentru sinteza literaturii**

::: prompt
Acționează ca expert în arhitectura sintezei de cercetare și dezvoltator frontend. Pornind strict de la sursele încărcate în acest notebook, construiește o aplicație web interactivă completă, într-un singur fișier (HTML, CSS și JavaScript pur / *vanilla*), care să funcționeze ca un „Ghid vizual de cercetare” (*Visual Research Explainer*), conceput să mă ajute să redactez o analiză cuprinzătoare a literaturii de specialitate (*Literature Review*).
:::

::: prompt
**Design și estetică vizuală**
:::

-   ::: prompt
    Folosește o estetică editorial-academică curată și modernă (inspirată de Distill.pub sau Stripe Press), cu lizibilitate ridicată, spații albe generoase, chenare discrete și o paletă cromatică unitară (fundal alb cald, ușor estompat, text gri-ardezie închis și accente temperate de indigo și verde-albăstrui).
    :::

-   ::: prompt
    Asigură adaptarea completă la orice ecran (*responsive*), cu o bară laterală de navigare în stânga, fixată pe ecran la derulare, pentru salt rapid între secțiuni, precum și un format curat pentru „Tipărire / Export note”.
    :::

::: prompt
**Secțiuni interactive obligatorii (sintetizate din sursele din notebook)**
:::

::: prompt
**1. Peisajul de ansamblu al cercetării (secțiune introductivă și privire generală)**
:::

-   ::: prompt
    Sintetizează problema centrală de cercetare, teza principală și aria de cuprindere a tuturor surselor.
    :::

-   ::: prompt
    Include carduri interactive cu indicatori sintetici (de ex.: *Total surse analizate*, *Interval temporal acoperit*, *Metodologii principale*, *Consens principal vs. dezbatere*).
    :::

::: prompt
**2. Matricea interactivă a literaturii (tabel comparativ)**
:::

-   ::: prompt
    Construiește un tabel HTML cu funcții de filtrare și căutare care compară toate lucrările/sursele cheie după: *Autor și an*, *Întrebarea principală de cercetare*, *Metodologie / Set de date*, *Constatări principale* și *Limite / Bias-uri*.
    :::

-   ::: prompt
    Include butoane de filtrare după temă, metodologie sau poziție, plus o bară de căutare.
    :::

::: prompt
**3. Grupări tematice și hartă conceptuală (diagramă vizuală)**
:::

-   ::: prompt
    Grupează literatura în 3–5 piloni tematici majori sau școli de gândire.
    :::

-   ::: prompt
    Generează o diagramă interactivă de tip noduri/flux (în SVG sau CSS) care arată cum se leagă, se bazează unele pe altele sau se contrazic aceste concepte, teorii ori lucrări. Un clic pe un nod trebuie să afișeze o fișă detaliată cu citările exacte din surse.
    :::

::: prompt
**4. Evoluție cronologică (axă a timpului)**
:::

-   ::: prompt
    Creează o cronologie vizuală (orizontală sau verticală) care urmărește felul în care teoriile, metodele sau consensul din domeniu au evoluat de-a lungul datelor menționate în surse.
    :::

::: prompt
**5. Dezbateri, contradicții și lacune de cercetare**
:::

-   ::: prompt
    Pune față în față, vizual, punctele de vedere opuse („Tabăra A vs. Tabăra B”), însoțite de dovezi din texte.
    :::

-   ::: prompt
    Evidențiază lacunele de cercetare formulate explicit și întrebările rămase fără răspuns în lucrări, pe care le pot folosi pentru a-mi justifica propriul studiu.
    :::

::: prompt
**6. Planul și asistentul de redactare pentru analiza literaturii**
:::

-   ::: prompt
    Oferă un plan structurat, cu secțiuni extensibile, pentru redactarea efectivă a analizei de literatură, asociind fiecărei secțiuni propuse citările specifice din notebook care îi aparțin, alături de enunțurile tematice sintetizate (frazele-cheie de pornire).
    :::

::: prompt
**Constrângeri tehnice și academice**
:::

-   ::: prompt
    Bazează 100% din conținut pe sursele furnizate în notebook. Fiecare afirmație, dată sau sinteză trebuie să includă citări clare în text (de ex.: \[Autor, An\] sau \[Titlul sursei\]).
    :::

-   ::: prompt
    Nu folosi linkuri către imagini externe și nici framework-uri externe greoaie — utilizează SVG-uri integrate direct în cod, CSS Grid/Flexbox și JavaScript pur, astfel încât fișierul HTML unic să funcționeze imediat offline.
    :::

-   ::: prompt
    Oferă codul complet, funcțional, într-un singur bloc de cod, fără texte de umplutură (*placeholders*) și fără secțiuni trunchiate.
    :::
:::

**Două sugestii practice pentru workshop:**

-   Dacă participanții folosesc promptul în afara unui notebook (direct într-un chat cu fișiere încărcate), pot înlocui „acest notebook” cu „sursele atașate”; în plus, merită adăugată regula: *„Marchează explicit cu «nu este precizat în surse» orice câmp lipsă”*, ca să rămână aliniat cu restul prompturilor.

-   Când sunt încărcate multe articole odată, cererea unui fișier HTML complet fără trunchieri poate împinge modelul să comprime detaliile din tabel; e util să recomandații testarea pe un set restrâns de surse sau verificarea manuală a citărilor după generare.

::: caseta-mov
**Întrebare de cercetare, ca exemplu**

::: prompt
Cum pot instituțiile de învățământ superior să echilibreze integrarea inteligenței artificiale generative în predare, învățare și evaluare colegială (peer review) cu păstrarea suveranității intelectuale umane, a guvernanței etice și a integrității academice în era post-generativă?
:::
:::

::: caseta-mov
**Explorator de cercetare**

::: prompt
Creează-mi un site de explorare a cercetării pentru \[subiect\]. Listează constatările principale, permite cititorului să le filtreze după temă și arată pentru fiecare sursa, tipul de dovezi și orice limită menționată de sursă. Scrie „nu este precizat” acolo unde sursa nu oferă aceste informații.
:::
:::

::: caseta-mov
**Ghid de studiu**

::: prompt
Creează-mi un site: un ghid de studiu pentru \[subiect\]. Include un glosar interactiv, un rezumat de o pagină al ideilor principale și un test cu zece întrebări, cu explicație pentru fiecare răspuns. Folosește doar sursele verificate și menționează sursa pentru fiecare definiție.
:::
:::

::: caseta-mov
**Cronologie istorică**

::: prompt
Creează-mi un site: o cronologie interactivă pentru \[subiect\], de la \[început\] până la \[sfârșit\]. Fiecare eveniment trebuie să se extindă pentru a arăta ce s-a întâmplat, de ce a contat și sursa. Adaugă un filtru după temă.
:::
:::

::: caseta-mov
**Instrument de comparare**

::: prompt
Creează-mi un site: un instrument de comparație pentru \[opțiunea A\], \[opțiunea B\] și \[opțiunea C\]. Permite cititorului să aleagă criteriile de comparat, arată cum se prezintă fiecare opțiune conform surselor și scrie „nu este precizat” acolo unde sursele nu oferă aceste informații.
:::
:::

::: caseta-mov
**Mic site educațional**

::: prompt
Creează-mi un site: un curs pentru începători despre \[subiect\], gândit pentru \[public\], cu cinci secțiuni scurte. Fiecare secțiune trebuie să includă o explicație în limbaj accesibil, un element vizual și o întrebare de autoverificare. Marchează orice simplificare cu o notă despre ce a fost omis și menționează sursa pentru afirmațiile-cheie.
:::
:::

::: caseta-mov
**Bază de cunoștințe**

::: prompt
Transformă documentele pe care le-am încărcat într-o bază de cunoștințe interactivă, cu funcție de căutare. Structurează informațiile pe categorii și subcategorii accesibile printr-un clic, cu explicații extensibile, căutare după cuvinte-cheie și subiecte conexe. Include rezumate concise, fapte importante și referințe la sursele originale. Oferă întregului site un design curat, cu aspect premium.
:::
:::

::: caseta-mov
**Platformă de învățare**

::: prompt
Proiectează o platformă de învățare interactivă și captivantă, bazată pe materialele pe care le-am încărcat. Împarte subiectele complexe în module ușor de înțeles, care includ lecții accesibile printr-un clic, explicații vizuale, fișe de memorare, teste grilă și urmărirea progresului. Include feedback imediat și explicații pentru răspunsurile greșite. Folosește o interfață modernă, care face învățarea plăcută și ușor de urmărit.
:::
:::

::: caseta-mov
**Analiză de date**

::: prompt
Construiește o platformă interactivă de analiză a datelor folosind seturile de date și rapoartele pe care le-am încărcat. Prezintă informațiile prin tablouri de bord dinamice, diagrame, grafice, indicatori de performanță, tabele comparative și filtre de date. Permite vizitatorilor să exploreze diferite categorii și perioade de timp. Evidențiază tendințele și observațiile importante, asigurându-te că toate cifrele rămân conforme cu datele originale.
:::
:::

::: caseta-mov
**Site comparativ**

::: prompt
Transformă cercetarea pe care am încărcat-o într-un site interactiv de comparație. Organizează produsele, instrumentele sau serviciile pe categorii cu funcție de căutare. Include tabele comparative, detalieri ale funcționalităților, informațiile disponibile despre prețuri, filtre și grafice interactive. Adaugă o funcție de comparație alăturată care să le permită vizitatorilor să evalueze mai multe opțiuni și să identifice diferențele esențiale dintre ele..
:::
:::

### Idei netestate, de încercat

Prompturile de mai jos nu au fost rulate. Le propunem ca punct de plecare și le aplicați aceleași cinci verificări. Completați ce apare între paranteze drepte.

::: caseta-mov
**Tracker de screening (de tip PRISMA)**

::: prompt
Creează un site interactiv de tip tracker de screening pentru sursele selectate în acest notebook.
:::

::: prompt
Criterii de includere: \[completați\].
:::

::: prompt
Criterii de excludere: \[completați\].
:::

::: prompt
Pentru fiecare sursă: decizia propusă (inclus / exclus / neclar), criteriul aplicat și fragmentul care justifică decizia. Adaugă o diagramă de flux de tip PRISMA cu numerele rezultate și filtre după decizie. Marchează toate deciziile ca „propuse”: decizia finală aparține cercetătorului. Folosește exclusiv sursele din notebook. Textul interfeței în limba română.
:::
:::

::: caseta-mov
**Formular de extragere pentru metaanaliză**

::: prompt
Creează un site interactiv de extragere a datelor din sursele selectate în acest notebook.
:::

::: prompt
Pentru fiecare studiu: designul, N total și pe grupuri, instrumentele de măsurare, variabilele dependente și statisticile raportate (medii, abateri standard, t, F, r, d, g, OR), fiecare cu pagina din sursă.
:::

::: prompt
Nu calcula mărimi ale efectului și nu converti valori; afișează doar ce este raportat și marchează cu „NR” ce lipsește. Filtre pe design și variabilă, export CSV. Textul interfeței în limba română.
:::
:::

::: caseta-mov
**Comparator de scale și chestionare**

::: prompt
Creează un site interactiv care compară instrumentele de măsurare (scale, chestionare, teste) folosite în sursele selectate în acest notebook.
:::

::: prompt
Pentru fiecare instrument: constructul măsurat, numărul de itemi, formatul de răspuns, fidelitatea raportată (alfa, omega), dovezile de validitate, populația de validare, limba și adaptările existente, cu citare.
:::

::: prompt
Filtre după construct și populație. Marchează cu „NR” ce nu este raportat; nu completa din cunoștințele tale generale. Textul interfeței în limba română.
:::
:::

::: caseta-mov
**Explorator de coduri calitative**

::: prompt
Creează un site interactiv de explorare a codurilor calitative din textele selectate în acest notebook (interviuri anonimizate, răspunsuri deschise, documente).
:::

::: prompt
Pentru fiecare cod propus: definiția, criteriile de aplicare, două-trei fragmente-exemplu citate literal și frecvența în corpus. Grupează codurile în teme și permite afișarea tuturor fragmentelor unui cod.
:::

::: prompt
Marchează toate codurile ca „propuse”: codificarea finală aparține cercetătorului. Textul interfeței în limba română.
:::

Doar pe texte anonimizate, cu acordul participanților. Programele dedicate și dezbaterea metodologică: activitatea „Analiza calitativă”, în secțiunea [Instrumente](#b_annexA).
:::

::: caseta-mov
**Verificator afirmație → sursă**

::: prompt
Creează un site interactiv care verifică afirmațiile de mai jos în raport cu sursele selectate în acest notebook.
:::

::: prompt
Afirmațiile de verificat: \[lipiți 5–10 afirmații din propriul manuscris\].
:::

::: prompt
Pentru fiecare afirmație: sursele care o susțin, o contrazic sau doar ating aceeași temă, cu fragmentele exacte. Clasifică relația ca: susține direct / susține parțial / contrazice / doar aceeași temă. Nu considera similaritatea tematică drept susținere. Afirmațiile fără nicio sursă se afișează separat. Textul interfeței în limba română.
:::
:::

::: caseta-mov
**Glosarul domeniului**

::: prompt
Creează un glosar interactiv al termenilor-cheie din sursele selectate în acest notebook.
:::

::: prompt
Pentru fiecare termen: definițiile date de autori diferiți, cu citare; diferențele dintre definiții; termenii înrudiți și sinonimele folosite în surse.
:::

::: prompt
Căutare, filtrare pe autor și pe temă. Nu adăuga definiții din afara surselor. Textul interfeței în limba română.
:::
:::

::: caseta-mov
**De la lacună la întrebarea de cercetare**

::: prompt
Creează un site interactiv care pornește de la lacunele identificate în sursele selectate în acest notebook.
:::

::: prompt
Pentru fiecare lacună: sursele care o fundamentează, două-trei întrebări de cercetare posibile, tipul fiecărei întrebări (descriptivă, de asociere, cauzală, de proces) și designurile care i-ar putea răspunde.
:::

::: prompt
Marchează totul ca „propunere” și precizează că lacunele sunt ale acestui corpus, nu ale domeniului. Textul interfeței în limba română.
:::
:::

::: caseta-mov
**Listă de verificare înainte de trimiterea manuscrisului**

::: prompt
Creează o listă de verificare interactivă din ghidurile încărcate în acest notebook (instrucțiunile pentru autori ale revistei-țintă și ghidul de raportare relevant, de exemplu CONSORT, PRISMA sau COREQ).
:::

::: prompt
Organizează cerințele pe secțiunile manuscrisului, cu trimitere la ghid pentru fiecare cerință și o bifă de confirmare. Textul interfeței în limba română.
:::

Pentru propriul manuscris. Nu încărcați niciodată manuscrise primite spre evaluare.
:::

::: caseta-mov
**Modul de autoevaluare**

::: prompt
Creează un modul interactiv de autoevaluare pentru studenți sau doctoranzi, pe conceptele principale din sursele selectate în acest notebook.
:::

::: prompt
Pentru fiecare concept: o explicație scurtă, întrebări cu variante de răspuns, explicația răspunsului corect cu trimitere la sursă și o secțiune „greșeli frecvente”.
:::

::: prompt
Folosește exclusiv sursele din notebook. Textul interfeței în limba română.
:::

Studio are deja Quiz și Flashcards; site-ul adaugă explicații cu citări și structură pe concepte.
:::

### Surse utilizate în această parte

-   [Google (2026, 16 iulie): NotebookLM is now Gemini Notebook](https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/)\
    Anunțul oficial al redenumirii

-   [Google Workspace Updates: NotebookLM is now Gemini Notebook](https://workspaceupdates.googleblog.com/2026/07/notebooklm-now-gemini-notebook.html)\
    Redirecționarea automată a linkurilor și a caietelor partajate

-   [Digital Trends: Gemini Notebook can now turn your notes into interactive websites](https://digitaltrends.com/computing/gemini-notebook-can-now-turn-your-notes-into-interactive-websites)\
    Lansarea globală, condiția de vârstă, tipurile de site-uri

-   [PPC Land: Google's Gemini Notebook turns notes and files into sites](https://ppc.land/googles-gemini-notebook-turns-notes-and-files-into-sites/)\
    Anunțul din 16 noiembrie 2026

-   [Tutorial video: șase site-uri de cercetare din aceleași 30 de lucrări](https://www.youtube.com/watch?v=aPi3762hPkg)\
    Punctul de plecare al acestei secțiuni; exemplele din video sunt din epigenetică

-   [Carless, D., & Boud, D. (2018). The development of student feedback literacy](https://doi.org/10.1080/02602938.2018.1463354)\
    *Assessment & Evaluation in Higher Education*, 43(8), 1315–1325

-   [Risko, E. F., & Gilbert, S. J. (2016). Cognitive offloading](https://doi.org/10.1016/j.tics.2016.07.002)\
    *Trends in Cognitive Sciences*, 20(9), 676–688
