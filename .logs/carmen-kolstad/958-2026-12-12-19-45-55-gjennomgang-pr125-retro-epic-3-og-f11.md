# Gjennomgang av #125: retrospektiv for Epic 3 og F11

## 2026-12-12 kl. 19:45 — Carmen Kolstad

### Oppgave
Oda opprettet #125, retrospektiven for Epic 3. Hun ba om én godkjenning av PR-en, og om at Sebastian, Idun og Carmen hver for seg svarer «F11: ja» eller «F11: nei» om funn 3 (200 % zoom med panelet åpent) (`issuecomment-7657341689`). Carmen ville gjøre en selvstendig, kritisk gjennomgang, særlig av F11 og av D1 og D5. Hun ville se et utkast til review før noe ble publisert. Etter at hun hadde godkjent utkastet med fire presiseringer, ble reviewen publisert som Request changes. Loggen og issues.md er committet lokalt. Ingenting er godkjent, flettet eller pushet.

### Plan
- Hente status på #125: beskrivelse, filer, commits, kommentarer, reviews og sjekker. Lese retroen (187 linjer) og diffen i de fem andre filene.
- Kontrollere storyene i Epic 3, D1 og D5 og forutsetningene i F11 mot `epics.md`, DESIGN.md, EXPERIENCE.md, `tilgjengelighetstest.md`, `brukertest-resultat.md`, koden og GitHub.
- Kjøre de automatiske testene for Epic 3 i en egen, frakoblet worktree på `3cbe57f` (`scratchpad/pr125`), så ingen brancher eller arbeidsfiler ble endret.
- Måle F11 med ekte nettleserzoom, på PR-en og på brukertestbygget `37d2d7e`.
- Skrive et utkast til review (`scratchpad/review-125-utkast.md`, gjengitt under).

### Resultat

**Status på #125 (12.12 kl. 19:22):** åpen, av Oda, `Oda/retro-epic-3` → `main`, `3cbe57f` (8 commits fra `05efa78`). Ingen reviews. Vercel er grønt, men det finnes ingen CI. PR-en kan flettes uten konflikt mot `main` `c802a64` (`git merge-tree`). Den endrer bare dokumenter: retroen (ny), `epics.md`, DESIGN.md, EXPERIENCE.md, ordbanken og `tilgjengelighetstest.md`.

**Kontrollert av meg selv:**
- **D1 og D5 er riktig dokumentert**, og dokumentene stemmer med koden:
  - D1: AK i 3.2 i `epics.md:1321–1326`.
  - D5: UX-DR34 (linje 208), DESIGN.md linje 351, EXPERIENCE.md linje 272 og «Ark» i ordbanken.
  - Koden: arket kommer under 1200 px (`sider.css:1499`, `rull.ts:13`), og `prefers-reduced-motion` fjerner bare animasjonen (`sider.css:1553`).
  - I Carmens issues.md er D1 og D5 avkrysset som avgjort 1.12 (linje 85–86). #125 gjør den siste delen: dokumentene rettes.
- **De automatiske testene består** på `3cbe57f`: enhetstestene for Epic 3 (93 av 93) og e2e-testene for forklaringspanelet og hoppet (126 av 126) i Chromium og Firefox.
- PR-tabellen i retroen stemmer med GitHub. #60 og #74 er flettet uten `APPROVED`, slik retroen sier.

**Måling av F11 med ekte nettleserzoom.** Zoomen er satt med `chrome.tabs.setZoom` i Chromium, via en egen utvidelse i `scratchpad/zoomkontroll`. Testeksempel 01, panelet åpent, fokus på Hjul › Planlagte ordrefrigivelser:

| Vindu ved 100 % | Zoom | Cellen med fokus | «300-003» i delens felt | Rulle fram |
|---|---|---|---|---|
| 1366 × 630 | 100 % | synlig | synlig | – |
| 1366 × 630 | 150 % | synlig | dekket av kjøringslinjen | mulig (cirka 100 px), men da havner cellen med fokus bak arket |
| 1366 × 630 | 200 % | synlig | dekket av kjøringslinjen | mulig (cirka 120 px), men da er cellen med fokus utenfor vinduet |
| 1366 × 768 | 150 % og 200 % | synlig | dekket av kjøringslinjen | mulig, men da havner cellen med fokus bak arket |

- Ukeoverskriften er synlig i alle målingene, og siden ruller ikke sideveis.
- På `37d2d7e` (brukertestbygget, der del D ble gjort) er resultatet det samme. Kjøringslinjen er 118 px, og arket er 77 px ved 200 %, som i Carmens punkt fra 30.11 (`issues.md:88` på `main`).
- På PR-en og `main` er kjøringslinjen 167–169 px etter #70 og #99, og arket er bare 34 px ved 200 %.
- Forbehold: målingen er automatisk, i Chromium uten synlige rullefelt og uten Edge. Den er ikke en kontroll for hånd.

**Funn om F11:**
- **Forutsetning 3** («gjelder bare 200 %», «150 % er OK») holder ikke. Begrensningen er påvist ved både 150 % og 200 %, i begge vindusstørrelsene som ble undersøkt (1366 × 630 og 1366 × 768). Zoom mellom 100 % og 150 % er ikke undersøkt, så den nøyaktige grensen er ukjent.
- **Forutsetning 1** («ikke et WCAG-brudd») er en vurdering, ikke en kontroll. Kontrollene som er gjort, er ikke nok til å fastslå om begrensningen er et WCAG-brudd. Målingen viser bare at cellen med fokus synes, og at delens felt kan rulles fram, i én tilstand. Det er ikke gjort noen vurdering mot de aktuelle WCAG-kravene.
- **Forutsetning 4** («brukertesten brukte 100 %»): prosedyren krever 100 % (`brukertest-resultat.md:43`). Det er dokumentert for prøvetesten (198) og T3–T5 (298, 324, 349). Det er ikke notert for T1, T2 og T7 (244, 267, 401), og ikke bekreftet for T6 (373).
- **B2:** Odas punkt om funn 3 (linje 127 på `docs/logg-oda-samling`) er lukket som «godtatt» før gruppen har avgjort F11.

**Andre funn i retroen:**
- F2 teller sju steg uten notat om synlig fokus, men det er ni. A19 og A20 mangler også (`tilgjengelighetstest.md:58–59`).
- Epic 3 står i `epics.md` linje 1249–1413, ikke 1243–1398.
- F4 og T1 sier ulike ting om 340/380 px.
- Henvisningene til Iduns og Odas linjer i F12 og F11 er utdatert.
- Tidssonene er blandet: #60, #88 og #70 er oppgitt i UTC.
- Dobbelt «brytes» i `EXPERIENCE.md:272`.
- «Ingenting skjules» i UX-DR34 og AK i 3.4 bør vise til F11.
- Sporet for D1 og D5 i `gruppens-avklaringer-2026-12-01.md:32` bør få en merknad om at dokumentene er rettet.

**Hvorfor Carmen venter med F11:** Carmen vil ikke godkjenne en forutsetning som en måling motsier. Hun er enig i at funnet ikke skal rettes i koden før innleveringen. Hun svarer på F11 når 150 % er kontrollert for hånd med ekte nettleserzoom, og når forutsetning 1, 3 og 4 er presisert.

**Reviewen er publisert** som Request changes på `3cbe57f` 12.12 kl. 19:49 (review 6314746066): https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/125#pullrequestreview-6314746066

Carmen godkjente utkastet med fire presiseringer:
1. Begrensningen beskrives som påvist ved 150 % og 200 % i begge vindusstørrelsene. Reviewen sier ikke at den starter ved cirka 150 %, fordi grensen ikke er undersøkt.
2. Reviewen sier at kontrollene ikke er nok til å fastslå om det er et WCAG-brudd, og gir ingen generell konklusjon om at WCAG er oppfylt.
3. Kontrollen for hånd bes gjort av noen i gruppen som har Windows, helst i Edge. Den legges ikke på Oda personlig.
4. Carmen støtter at funnet behandles som kjent begrensning uten nye kodeendringer før innleveringen, forutsatt at det dokumenteres riktig og gruppen godkjenner de reviderte forutsetningene.

**Innholdet i reviewen:**
- **Kontrollert:** D1 og D5 er riktig dokumentert, de automatiske testene består (93/93 og 126/126), og PR-tabellen stemmer.
- **Nødvendige rettelser:**
  1. Forutsetning 3, F11 og README-teksten i T3 (a): påvist ved 150 % og 200 %, og arket er 34 px på `main`. Gruppen bes om en kontroll for hånd i Edge.
  2. Forutsetning 1 og README-teksten: det er ikke fastslått om det er et WCAG-brudd.
  3. Forutsetning 4: dokumentert zoom mot det prosedyren krever.
  4. Punktet om funn 3 står åpent til F11 er avgjort.
  5. F2: ni steg, ikke sju.
- **Mindre forslag (åtte):**
  1. linjenumre for Epic 3
  2. F4 og T1
  3. utdaterte henvisninger
  4. tidssoner
  5. dobbelt «brytes»
  6. «ingenting skjules»
  7. sporet for D1 og D5
  8. at kontrollen på `81d525b` fortsatt gjelder
- **F11: venter.** Dette er ikke et nei.

Teksten som ble publisert, ligger i `scratchpad/review-125-endelig.md`. Den kan også leses på GitHub.

Ingen filer i repoet er endret, bortsett fra denne loggen og `issues.md`, som er committet lokalt på `logg/fletting-11-12` og ikke pushet. Worktreen `scratchpad/pr125` står fortsatt (frakoblet, ren). Den midlertidige worktreen for `37d2d7e` er fjernet, og serverne er stoppet.

### Åpne punkter
- F11 i #125: kontroll for hånd av 150 % (og 200 %) med ekte nettleserzoom, med fokus nede i en del, før Carmen svarer. Reviewen ber om at noen i gruppen som har Windows, tar den, helst i Edge slik del D ble gjort. Ingen ansvarlig er satt.
- #125: Oda følger opp nødvendig rettelse 1–5 i reviewen. Carmen ser over på nytt før hun godkjenner. F11 venter fortsatt.

## 2026-12-12 kl. 21:29 — Carmen Kolstad

### Oppgave
Oda har gjort kontrollen av F11 for hånd i Edge på Windows ved 150 % og 200 %. Hun kunne rulle ved begge nivåene, og fokusrammen var synlig, men akkurat synlig ved 200 %. Carmen ba om å:
- sjekke om #125 er oppdatert, og hvilke av de fem nødvendige rettelsene som er gjort
- sammenligne kontrollen hennes med målingen vår
- forklare hvorfor hun hadde panelet til høyre ved 150 %
- vurdere betydningen av at hun valgte Nettobehov ved 200 %
- vurdere om grunnlaget er nok til å avgjøre F11
- føre Oda som ansvarlig

Ingenting skal publiseres eller godkjennes.

Opplysninger fra Odas melding og skjermbilder, gitt av Carmen:
- Windows-skaleringen var 100 %, og skjermen er 1920 × 1200.
- Hun har tilpasset vindusstørrelsen. Nøyaktig størrelse på innholdsområdet i nettleseren er ikke dokumentert.
- Skjermbildet ved 150 % viser Planlagte ordrefrigivelser med panelet til høyre.
- Skjermbildet ved 200 % viser Nettobehov med arket nederst.
- Varenummer og navn er synlige i begge skjermbildene.
- Hun kan rulle ved begge zoomnivåene, og fokusrammen er akkurat synlig ved 200 %.

### Plan
- Les #125 på GitHub: commits, reviews og kommentarer etter reviewen.
- Les bruddpunktet og radrekkefølgen i koden på `3cbe57f`.
- Gjenta målingen med ekte nettleserzoom (`chrome.tabs.setZoom`, Chromium) i et vindu som ligner Odas (1920 × 1040). Mål begge radene, Nettobehov og Planlagte ordrefrigivelser, og ta i tillegg med 1366 × 855 ved 200 %.

### Resultat
- **#125 er ikke oppdatert.** Head er fortsatt `3cbe57f`, det er ingen nye kommentarer, og den eneste reviewen er Carmens Request changes. Ingen av de fem nødvendige rettelsene er gjort.
- **Panelet til høyre ved 150 %:**
  - Bruddpunktet gjelder CSS-bredden: arket brukes under 1200 px (`sider.css:1499`, `rull.ts` `ARK_MEDIA`).
  - I et vindu som er 1920 px bredt, blir CSS-bredden 1280 px ved 150 % zoom, og da står panelet til høyre. Det er riktig etter D5.
  - I målingen vår var vinduet 1366 px bredt, som gir 911 px ved 150 %, og da blir panelet et ark nederst.
  - Ved 200 % blir det ark i begge vinduene (960 og 683 px).
  - Kontrollen hennes ved 150 % prøvde derfor ikke det samme som målingen vår: arket ble ikke kontrollert ved 150 %.
- **Rader:**
  - Nettobehov er rad 4 av 6. Planlagte ordrefrigivelser er siste rad (`tabell-modell.ts:7`), og det er der delens felt rulles lengst opp.
  - Målinger ved 200 % i vinduet på 1920 × 1040:
    - Med fokus i Nettobehov er cellen synlig. Delens varenummer er dekket av ukeoverskriften.
    - Med fokus i Planlagte ordrefrigivelser er varenummeret dekket av kjøringslinjen.
  - I vinduet på 1366 × 855 er varenummeret synlig med fokus i Nettobehov og dekket med fokus i siste rad.
  - Fokuscellen er synlig i alle tilfellene, med 9–10 px ned til arket. Det stemmer med at fokusrammen var «akkurat synlig».
  - Når delens felt rulles fram, havner fokuscellen bak arket, så begge kan ikke ses samtidig.
  - Ved 150 % i 1920 × 1040 (panelet til høyre) er både fokuscellen og delens felt synlige.
- **Vurdering:**
  - Odas kontroll for hånd er gjennomført, men oppsettet er ikke direkte sammenlignbart med vår automatiserte kontroll.
  - Ved 150 % hadde hun panelet til høyre, så arket ble ikke prøvd ved 150 %. Med 100 % skalering og panelet til høyre var innholdsområdet minst 1800 px bredt.
  - Ved 200 % prøvde hun Nettobehov og ikke siste rad, som er det tilfellet der målingen vår viser at delens felt dekkes.
  - At varenummer og navn er synlige hos henne ved 200 % med Nettobehov, stemmer med vår måling i 1366 × 855. I 1920 × 1040 var varenummeret dekket av ukeoverskriften, så resultatet avhenger av vindushøyden, som ikke er dokumentert.
  - Kontrollen bekrefter at fokus er synlig og at man kan rulle, i tråd med målingen vår.
  - F11 står fortsatt som avventende, og dokumentasjonsrettelsene i #125 avventes også.
- **`issues.md`:** Oda er satt som ansvarlig for kontrollen for hånd. Punktet er markert som delvis gjennomført, med opplysningene fra kontrollen hennes.
- **Ikke gjort:** ingen kommentar er publisert, og F11 og #125 er ikke godkjent.
- **Endrede filer:** bare denne loggen og `issues.md`, som er committet lokalt etter Carmens godkjenning og ikke pushet.
- **Målingen:** skriptet ligger i `scratchpad/zoomkontroll/maling-oda.mjs`. Serveren ble startet og stoppet igjen.

### Åpne punkter
- F11 i #125 venter. Odas kontroll er gjennomført, men oppsettet er ikke direkte sammenlignbart med målingen vår. Carmen avgjør hvordan F11 skal behandles (ført i det eksisterende F11-punktet i `issues.md`).
- #125: dokumentasjonsrettelsene, nødvendig rettelse 1–5, avventes (det eksisterende punktet).

## 2026-12-12 kl. 22:20 — Carmen Kolstad

### Oppgave
Teknisk vurdering av mulige løsninger for F11, ut fra funnene ved 150 % og 200 %. Carmen ba om:
- årsaken i kildekoden
- hva kjøringslinjen, tabellhøyden, panelet, de faste lagene og det responsive oppsettet betyr
- enkle CSS-endringer, en mer kompakt kjøringslinje, om delens felt kan holdes synlig, og andre alternativer

For hvert forslag skulle effekt, kompleksitet, omfang, risiko, tilgjengelighet og påvirkning på tester og krav vurderes, og det skulle ende med en rangert anbefaling. Ingen endring av kode, dokumenter, tester eller PR-er, ingen commit eller push.

### Plan
- Les CSS-en og rullingen på `3cbe57f`. Koden er lik `main`, bortsett fra `kjoring.ts` fra #126.
- Prøv forslagene med midlertidig CSS som legges inn i nettleseren, med ekte zoom (`chrome.tabs.setZoom`) i Chromium. Repoet endres ikke.
- Vinduene var 1920 × 1040, 1366 × 855 og 1366 × 717 ved 200 %, med fokus i Nettobehov og i Planlagte ordrefrigivelser.

### Resultat
- **Årsaken:** `.delfelt` er en celle over alle seks radene i delen. Den ligger fast mot venstre (`position: sticky; left: 0`), men ikke mot toppen, og teksten står øverst (`vertical-align: top`, `sider.css:785–800`).
- **Høyden ved 200 % (CSS-px):**

  | Vindu | Høyde | Kjøringslinjen | Arket | Igjen til tabellen |
  |---|---|---|---|---|
  | 1920 × 1040 | 476 | 149 | 200 | ukeoverskrift + ca. 2 rader |
  | 1366 × 855 | 384 | 169 | 95 | ukeoverskrift + ca. 2 rader |
  | 1366 × 717 | 315 | 169 | 34 | ukeoverskrift + ca. 2 rader |

  En del er 6 rader (192 px). `rull.ts` holder cellen med fokus fri av arket, med 4–9 px luft.
- **I de målte tilstandene** var overskriften i panelet («300-003 Hjul – Planlagte ordrefrigivelser, uke 1»), radnavnet og cellen med fokus synlige.
- **Målte forslag:**
  - **A**, `.delfelt-innhold` med `position: sticky; top: <høyden på ukeoverskriften>`: varenummer og navn ble synlige med fokus i Nettobehov i alle tre vinduene, men ikke med fokus i siste rad. Teksten er ca. 70 px, og det synlige området er ca. 64 px.
  - **B1**, kjøringslinjen ligger ikke fast ved lav høyde: CSS alene ga ingen gevinst og feil rulling. Det krever endringer i `rull.ts`, i `max-height` for tabellområdet og i plasseringen av panelet, og det går mot UX-DR13.
  - **C**, lavere ark: én rad mer i 1920 × 1040, men en enkel overstyring ga feil i 1366-vinduene.
- **Rangert anbefaling:**
  1. Før innleveringen: ingen kode. F11 dokumenteres med riktige forutsetninger.
  2. Videre arbeid: A (liten), B1 (middels, krever et designvedtak) og et annet oppsett av panelet ved lav høyde (stor).

  B2 (skjule opplysninger i kjøringslinjen) og C er ikke anbefalt.
- **Vurdering:** En rettelse før 15.12 er ikke faglig forsvarlig. A løser ikke siste rad, og den måtte gjennom review, full e2e og oppdatering av dokumentene samtidig med #125 og den fulle testen 14.12. Dessuten sier beslutning 7 at det ikke gjøres flere endringer.
- **Ikke testet:** Bare Chromium er målt, ikke Firefox eller Edge.
- **Skript:** `scratchpad/zoomkontroll/probe.mjs` og `probe2.mjs`. Serveren ble startet og stoppet igjen. Ingen filer i repoet er endret.

### Åpne punkter
- De mulige forbedringene skal stå som videre arbeid. Det er foreslått i #125 (T3) og ført i `issues.md`.

## 2026-12-12 kl. 22:44 — Carmen Kolstad

### Oppgave
Oda ba Carmen gå gjennom F11 på nytt etter oppfølgingen i #125. Carmen ba om å kontrollere:
- de fem nødvendige rettelsene
- forutsetningene i F11 og README-teksten i T3 a
- om målingen vår og Odas kontroll er gjengitt riktig
- om tekniske forbedringer står som videre arbeid
- samsvar med PRD, UX-DR34, Story 3.4, sensorveiledningen og gruppevedtakene
- at et godtatt avvik ikke fremstilles som et oppfylt akseptansekriterium

Deretter skulle det publiseres en kommentar med presiseringene hennes. Forespørselen om endringer skulle stå, og verken F11 eller #125 skulle godkjennes.

### Plan
- Hent #125: ny commit `8f86d13` (kl. 22:25), Odas kommentar kl. 22:32 og `b7029b2` i #122. Idun og Sebastian har ikke skrevet noe på GitHub.
- Sammenlign `3cbe57f..8f86d13` med rettelsene i reviewen (6314746066).
- Lag utkast til kommentar, juster det etter presiseringene til Carmen, og publiser.

### Resultat
- **Rettelse 2–5 er gjort:**
  - Det er ingen WCAG-konklusjon i forutsetning 1 og T3 a.
  - Forutsetning 4 har med T7, med en datert merknad i `brukertest-resultat.md`.
  - Funn 3 står åpent i T3 og #122.
  - Ni steg er rettet i F2, T6, konklusjonen og `tilgjengelighetstest.md`.
  - Mindre forslag 1–5 og 7 er gjort.
- **Rettelse 1 er ikke gjort.** Forutsetning 3 og T3 a sier fortsatt at 150 % er OK. Oda venter på Idun.
- **Ellers funnet:**
  - Konklusjonen kaller 3.4 «oppfylt med to forbehold», og avviket «godtatt», før F11 er avgjort.
  - Videre arbeid for mulige forbedringer mangler.
  - T3 b nevner ikke WCAG-setningene i `tilgjengelighetstest.md` (rad 3 i funnloggen og kjent punkt 4).
- **Vurdering:** Det er ikke grunnlag ennå for «F11: ja» eller for å godkjenne #125.
- **Kommentaren** er publisert i #125 (issuecomment-7660503982) med presiseringene til Carmen:
  - Den anerkjenner fremdriften.
  - Den har ingen absolutte påstander, og er begrenset til de undersøkte tilstandene og kombinasjonene av vindu, zoom og rad.
  - Den skiller mellom oppfylt AK og godtatt avvik.
  - «Godtatt» skal først stå etter vedtaket.
  - Forbedringene står som videre arbeid uten at en løsning velges.
  - Bare forutsetning 3 og T3 a er vilkår for svaret på F11. T3 b og README er oppgaver som gjøres etter vedtaket.

  Teksten ligger i `scratchpad/kommentar-125-f11.md`.
- **Fortsatt gjeldende:** Forespørselen om endringer (6314746066) er beholdt. Verken F11 eller #125 er godkjent.
- **Endrede filer:** denne loggen og `issues.md` (punktet om #125 er markert som delvis gjennomført). Begge er committet lokalt.

### Åpne punkter
- F11 i #125 venter på at forutsetning 3 og T3 a rettes (Oda og Idun). Deretter svarer Carmen på F11 (det eksisterende F11-punktet).
- #125: Carmen ser på reviewen igjen etter rettelse 1. Konklusjonen om 3.4 og henvisningen til videre arbeid er foreslått i samme runde (det eksisterende punktet om #125).

## 2026-12-13 kl. 00:26 — Carmen Kolstad

### Oppgave
Kontrollere siste versjon av #125: er de nødvendige rettelsene fulgt opp, og stemmer dokumentasjonen med PRD, testresultatene og gruppevedtakene? Er det grunnlag for «F11: ja» og en APPROVED-review? Etter godkjenning fra Carmen: publiser «F11: ja» og en APPROVED-review, med en presisering om 100 % zoom. #125 skal ikke flettes. Oda har ansvaret for flettingen etter at Sebastian har svart på F11.

### Plan
- Les Odas tre nye commits (`ed4d7b5`, `4af4d9d` og `b68db97`) og kommentarene etter 23:00.
- Sammenlign ordlyden med forslaget i issuecomment-7660503982, målingene i denne loggen og `tilgjengelighetstest.md` på branchen.
- Kontroller sjekkene og om PR-en kan flettes, og se at hodet er uendret før publisering.

### Resultat
**Kontroll av `b68db97`:**
- De tre commitene endrer bare retroen, 6 linjer.
- Rettelse 1 er gjort:
  - Forutsetning 3 er Carmens ordlyd ordrett.
  - Tillegget til forutsetning 2 er tatt med.
  - T3 a sier «ved enkelte kombinasjoner av vindusstørrelse og zoom, for eksempel 1366 × 630 ved 150 % eller 200 %» og «Ved 100 % zoom er det ikke observert noe problem».
  - Retroen nevner også at Iduns zoomkontroll i Edge er droppet.
- De mindre punktene er også tatt med:
  - Overskriften er «høy zoom med panelet som ark».
  - Konklusjonen om 3.4 er «delvis oppfylt (se F2 og F11)», at AK-et «er ikke oppfylt når panelet er et ark», og at avviket er «foreslått godtatt».
  - Videre arbeid står i T3, uten at det er valgt en løsning.
- Det nye om målingen (34 px for arket på main og 77 px på brukertestbygget) stemmer med målingene i denne loggen.
- Alle tre Vercel-sjekkene er grønne, og PR-en kan flettes uten konflikt mot main.

**Avvik og nyanser:**
- `tilgjengelighetstest.md` sier fortsatt «1366 × 768, 150 % OK» (linje 142), «OK ved 100 % og 150 % zoom» (linje 192) og «oppfyller WCAG 2.4.11 AA» (kjent punkt 4). T3 b nevner ikke disse stedene. Dette er tatt med i reviewen som oppfølging, og punktet står åpent i `issues.md`.
- Om brukertesten: 100 % zoom var angitt i prosedyren, men er ikke dokumentert for alle testpersonene. Det gjelder T1 og T2, og også T6, som holdes utenfor SM-3.
- Kosmetisk, uten vilkår: «endelig `main`», «dekker kjøringslinjen delens felt» uten «med fokus nede i delen», og «fokusrammen var synlig» (Oda observerte at den var akkurat synlig).

**Publisert etter Carmens godkjenning:**
- «F11: ja», issuecomment-7661972313.
- APPROVED-review 6316179383 på `b68db97`, med presiseringen om 100 % zoom og oppfølgingen av T3 b. Hodet var uendret da det ble publisert.
- `reviewDecision` er nå APPROVED. #125 er ikke flettet.

**Status for F11:** Oda, Idun (issuecomment-7661818906) og Carmen har sagt ja. Sebastian har ikke svart.

**I `issues.md`:**
- To punkter er lukket: Odas kontroll for hånd og rettelse 1–5.
- To punkter er oppdatert: T3 b og videre arbeid.
- Ett nytt punkt: Sebastians svar og Odas fletting.

### Åpne punkter
- F11 er avgjort når Sebastian har svart. Oda fletter #125 etter det.
- T3 b: `tilgjengelighetstest.md` rettes etter vedtaket, også linje 142, linje 192 og kjent punkt 4, og konsistensen kontrolleres.
- Videre arbeid for F11 føres i `deferred-work.md`.
