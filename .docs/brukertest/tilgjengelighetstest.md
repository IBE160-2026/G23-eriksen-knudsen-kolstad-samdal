---
title: COSI - MRP Tilgjengelighetstest (Story 3.4)
status: utkast, de to manuelle testene er ikke gjort
created: 2026-12-01
---

# Tilgjengelighetstest (Story 3.4)

Dette dokumentet er testskjemaet og resultatet for tastaturtesten og skjermlesertesten før prøvetesten 5. desember (EXPERIENCE.md › Accessibility Floor, UX-DR33, UX-DR34, WCAG 2.1 AA, 2.4.11).

**Regel (AK i Story 3.4):** appen testes **manuelt** med bare tastatur og med **NVDA**. Automatiske verktøy erstatter ikke de to testene. Målingene i del C og D er forhåndskontroller som sparer tid, og de teller ikke som test.

**Status:** de to manuelle testene (del A og B) er **ikke gjort**. Alle resultatfeltene under er tomme med vilje. Ingen resultater er fylt inn på vegne av en tester.

## Oppsett

Steg som **krever Story 3.3** (hoppene åpner panelet, «Gå til forklaringen» og linjen «→ Vis», Esc fra hele siden) er merket «**Krever 3.3**». **Story 3.3 er flettet til `main` (`3996828`) 1. desember, så alle stegene kan testes på et bygg fra `main`.** Forventningene i stegene følger spec-en for 3.3 (#57) og de beslutningene som er avgjort 1. desember i #60 (K2/V1, V2, V7 og V10). Blir noe endret etter 3. desember, oppdateres stegene.

| | |
|---|---|
| Dato og tid | _fylles ut_ |
| Tester (tastatur) | _navn_ |
| Tester (NVDA) | _navn_ |
| Bygg | _pushet commit eller Vercel-adresse som testen kjøres på_. Testen kjøres på et bygg fra `main` `3996828` (eller nyere), som har Story 3.2 og 3.3 (hoppene). Skriv inn adressen eller commiten her før testen. Forhåndsmålingene i del C og D er gjort på `2a6af55` (PR #56, Story 3.2). `2a6af55` er samme kode som `main` `d5ca8af` (squash-fletting av #56). **Story 3.3 er ikke med i forhåndsmålingene:** kontrast og reflow for «Gå til forklaringen», «har også» og fokusringen på panelets overskrift er ikke målt, så del C og D bør ses over for dem under testen |
| Nettleser og versjon | _Chrome eller Firefox_ |
| NVDA-versjon | _fylles ut_ |
| Operativsystem | _fylles ut_ |
| Testdata | `testdata/testeksempel-01.xlsx` (Kontorstol Basic). For Kanseller mottak: `testeksempel-02.xlsx`. For feiloppsummeringen: en fil med tre feil, som i UJ-4 |
| Vindu og zoom | 1366 × 768 ved 100 %, så 1366 × 630 og zoom opp til 200 % (del D) |
| Visning | lys, så mørk (del C) |

## Del A. Bare tastatur (cirka 35–45 minutter)

Legg musa bort. Gå gjennom UJ-1, UJ-2 og UJ-4 (EXPERIENCE.md › Key Flows). For hvert steg: gikk det å gjøre med bare tastaturet? Var fokus alltid synlig? Ble fokus aldri skjult bak et fast lag (kjøringslinjen, ukeoverskriften, venstrekolonnene, arket nederst)?

Fyll ut: **OK**, eller **Funn** med nummer i funnloggen nederst.

| # | Steg | Forventet | Resultat | Fokus synlig og ikke skjult | Merknad |
|---|---|---|---|---|---|
| A1 | Tab fra adresselinjen | Appmenyen først, så innholdet | | | |
| A2 | Introduksjon: «Kom i gang» med Enter | Kommer til startsiden (UJ-1 punkt 1) | | | |
| A3 | Last ned testeksempel 01 og velg filen med tastaturet («Velg fil» med Enter eller mellomrom) | Fildialogen åpnes, filen velges | | | |
| A4 | Beregn med Enter | Kjøringen går til Resultat. Fokus er på overskriften | | | |
| A5 | Tab over Resultat | Appmeny, kjøringslinje, seksjonsmeny, tallbokser, «Slik leser du resultatet», kritiske deler, bestillingsforslag, tabell, «Gå til forklaringen» (bare når panelet er åpent), panel | | | |
| A6 | Seksjonsmenyen: velg «Kritiske deler» | Siden ruller til seksjonen, overskriften får fokus | | | |
| A7 | **Krever 3.3.** Kritiske deler: Enter på 300-003 Hjul | Tabellen ruller til delen, fokus på Nettobehov uke 1, panelet åpnes med «Bestilling forsinket» øverst (UJ-2 punkt 2) | | | |
| A8 | **Krever 3.3.** Tab til «Gå til forklaringen», Enter | Fokus flyttes til panelets overskrift | | | |
| A9 | Esc | Panelet lukkes, fokus tilbake på cellen | | | |
| A10 | Bestillingsforslag («! 50 forfalt» åpner panelet, Story 3.3): «Uke 1» med Enter, så «! 50 forfalt» | Filteret viser uke 1, og «! 50 forfalt» hopper til Hjul og åpner panelet (UJ-2 punkt 4) | | | |
| A11 | «Vis alle uker» | Fokus går til «Alle uker» | | | |
| A12 | Tabellen: piltaster, Home, End, Ctrl+Home, Ctrl+End, PgUp, PgDn | Fokus flytter én celle om gangen, stopper ved kanten, og cellen er alltid synlig | | | |
| A13 | Enter på en celle med panelet lukket | Panelet åpnes. Piltast flytter målet, og panelet følger | | | |
| A14 | Henvisning i «Tallene» med Tab og Enter | Valgt celle og fokus flyttes til cellen tallet kommer fra | | | |
| A15 | **Krever 3.3.** En celle uten eksepsjon i en kritisk del (for eksempel Hjul, Bruttobehov, uke 3): «Vis» | Målet flyttes til eksepsjonens celle | | | |
| A16 | «Vis bare kritiske deler» | Valgt celle og panel nullstilles hvis delen skjules | | | |
| A17 | «Last opp ny fil» med en fil med tre feil (UJ-4) | Feiloppsummeringen får fokus og er leselig. Feilene står per ark med radnummer | | | |
| A18 | Rett filen og last opp igjen (UJ-4 punkt 4) | Går gjennom. Filvalget var nullstilt | | | |
| A19 | Bytt til mørk visning med tastaturet, og tilbake | Knappen nederst i appmenyen virker, fokus blir på knappen | | | |
| A20 | **Nullstill** mellom oppgavene, slik Story 3.5 beskriver det: lukk panelet med **Lukk** (ikke Esc), velg «Alle uker», slå «Vis bare kritiske deler» av, og rull til toppen. **Tillegg:** prøv også Esc, og merk om Esc virker uansett hvor fokus står (med 3.3) eller bare med fokus i tabellen eller panelet (før 3.3, kjent punkt 5) | Panelet lukkes med Lukk, og filtrene står som ved åpning. Esc er en tilleggstest og ikke det prøvetesten bruker | | | |
| A21 | Shift+Tab bakover fra panelet til toppen av siden | Rekkefølgen er motsatt, ingen tastaturfelle, og ingen stopp i skjulte elementer | | | |
| A22 | Mellomrom (i stedet for Enter) på en celle, et radnavn, delens felt og en knapp | Det samme som Enter, og siden ruller ikke | | | |
| A23 | `ytelse-1000.xlsx` (651 deler): Ctrl+End, PgUp i siste uke, og hopp til siste kritiske del (hopp: **krever 3.3** for panelet) | Cellen med fokus er alltid synlig og ikke bak faste lag. Tabellen henger ikke (virtualisert). Hoppet gir fokus og markering | | | |
| A24 | Redusert bevegelse: slå av animasjonseffekter i Windows (Innstillinger › Tilgjengelighet › Visuelle effekter), åpne panelet og hopp (D1 i Story 3.2) | Panelet glir ikke inn, og det blir ikke et ark. Markeringen av delen etter hopp er kort og uten bevegelse | | | |
| A25 | **Valgfritt, krever 3.3 (V1):** `testeksempel-04.xlsx`. Hopp til 300-022 fra kritiske deler og fra «! forfalt», og kontroller navigasjonen | Hoppet lander på cellen med Bestilling forsinket (Nettobehov, uke 7), ikke på delens felt. Det står bare én markering. Panelet viser «har også 1 annen eksepsjon: Ledetid overskrider horisont» med en «Vis»-knapp som er nåbar med Tab. Hele delen lyses opp kort | | | |

## Del B. Skjermleser med NVDA (cirka 15 minutter)

**Obligatoriske (AK):** B1 (kunngjøringen etter Beregn), B3 (seksjonsmenyen), B4 (tallboksene), B6 (kritiske deler), B9 og B10 (tabellen som grid, ukeoverskrift og radnavn leses), B13 og B14 (forklaringspanelet) og B18 (feiloppsummeringen). Det er det akseptkriteriet krever, og det er det som skal rekkes på cirka 15 minutter. De andre punktene er tillegg hvis tiden holder. Skriv «ikke rukket» i resultatkolonnen i stedet for å hoppe over dem stille.

NVDA i Chrome eller Firefox, med testeksempel 01. Skriv det NVDA faktisk leser, ordrett, i resultatkolonnen. **Forventet** er det EXPERIENCE.md og koden sier. Avvik er funn.

| # | Hva | Forventet | NVDA leste (ordrett) | Resultat |
|---|---|---|---|---|
| B1 | **(AK)** Kunngjøringen etter Beregn | «Leser filen …», «Beregner …» og «Kjøringen er ferdig: 59 bestillingsforslag, 4 kritiske deler.» (én statusregion) | | |
| B2 | Resultat: overskrift og kjøringslinje | Én h1. «Kontorstol Basic (100-002)» og «Horisont: 10 uker» | | |
| B3 | **(AK)** Seksjonsmenyen | `nav` «Seksjoner i resultatet» med `aria-current` på aktiv seksjon | | |
| B4 | **(AK)** Tallboksene | Fire lenker med tall og tittel. Er tallet 0, sier forklaringen det | | |
| B5 | «Slik leser du resultatet» | `details` med `summary`, åpen | | |
| B6 | **(AK)** Kritiske deler | En knapp per del med navnet «300-003 Hjul, Bestilling forsinket, uke 1. Bestillingen skulle vært sendt før uke 1. Se forklaring» | | |
| B7 | Bestillingsforslag: ukeknappene og tabellen | «Uke 1, 5 forslag», `aria-pressed`. «! 50 forfalt» heter «50 forfalt: se eksepsjonen for 300-003 Hjul» | | |
| B8 | Statusmeldingen ved ukebytte | «Uke 1: viser 5 av 59 forslag» kunngjøres i statusregionen, ikke to ganger | | |
| B9 | **(AK)** Resultattabellen som grid: gå til en celle | «300-003 Hjul, Nettobehov, Uke 1, 50». Ukeoverskrift og radnavn leses. Bare celler har fokus (roving tabindex) | | |
| B10 | **(AK)** Piltast i tabellen | Hver celle leses med rad og uke. Fokus går ikke tapt | | |
| B11 | Delens felt og «Kritisk del» | Varenummer, beskrivelse, type, lager, SS, ledetid og «Kritisk del» leses | | |
| B12 | Eksepsjonsmarkør | «Bestilling forsinket, uke 1», ikke farge alene | | |
| B13 | **(AK)** Forklaringspanelet: åpning | `aside` «Forklaring». Overskriften (h3) og bare det første kortet kunngjøres cirka 300 ms etter at målet har stoppet | | |
| B14 | **(AK)** Panelet: innhold | Eksepsjonskort («Melding:» og «Hvorfor:»), svaret, «Utregning» som tabell, «Tallene» med henvisningsknapper, «Regelen» (h4) | | |
| B15 | Panelet: hold inne en piltast | Køen fylles ikke. Bare siste mål kunngjøres | | |
| B16 | **Krever 3.3.** «Gå til forklaringen» | Lenken leses, og fokus flyttes til overskriften | | |
| B17 | **Krever 3.3.** Linjen «Hjul har 1 eksepsjon: … → Vis» | Leses som tekst og en knapp. Navnet har samme format som markørene og setningen fra 2.4 (V4 i spec-en for 3.3): «Vis Bestilling forsinket, uke 1. Bestillingen skulle vært sendt før uke 1.» | | |
| B18 | **(AK)** Feiloppsummeringen | Får fokus og leses. «Filen har 3 feil. Ingenting er beregnet.» (når B18 er gjort, lukk punktet «Kort skjermlesertest med NVDA av feiloppsummeringen» i `.logs/carmen-kolstad/issues.md`, fra Story 1.12) | | |
| B19 | Tabellen med over 100 deler (`ytelse-1000.xlsx`) | `aria-rowcount` og `aria-rowindex` gir riktig plass. Lesemodus og søk finner bare delene som er tegnet (kjent avveining) | | |
| B20 | Lukk panelet med Esc | Fokus tilbake på cellen, og NVDA leser cellen | | |

## Del C. Kontrast i lys og mørk visning

**Forhåndsmåling (automatisk, ikke en del av testen).** Målt med Playwright i Chromium 2026-12-01 på `2a6af55` (PR #56, Story 3.2, oppå `main` `9b3ce78`), som er pushet, og testeksempel 01. Panelet er åpnet ved å klikke på cellen. Story 3.3 er ikke med. For hvert synlig tekstelement er forgrunnsfargen beregnet mot den faktiske bakgrunnen (blandet gjennom forfedrene), og krav er 4,5:1 for normal tekst og 3:1 for stor tekst (WCAG 1.4.3).

| Flate | Elementer målt | Brudd | Laveste kontrast |
|---|---|---|---|
| Resultat, lys | 985 | 0 | 3,54:1 (stor tekst: tallene i tallboksene, krav 3:1) |
| Resultat med panel åpent, lys (Hjul nettobehov, celle uten eksepsjon, delens felt) | 974, 963 og 749 | 0 | 4,89:1 (nuller i `ink-secondary`) |
| Resultat med filteret «Vis bare kritiske deler», lys | 635 | 0 | 4,89:1 |
| Resultat, mørk | 985 | 0 | 5,50:1 |
| Resultat med panel åpent, mørk | 974, 963 og 749 | 0 | 5,50:1 |
| Resultat med filteret, mørk | 635 | 0 | 5,50:1 |

Tokenparene i DESIGN.md › Colors › Kontrast er i tillegg testet i `tests/ui/tokens.test.ts`. Det som **ikke** er målt automatisk: ikke-tekst (fokusring, kanter, markørsymboler, WCAG 1.4.11), hover og fokus-tilstander, tekst over bilder, og alle andre sider enn Resultat. Det må sjekkes av en person.

**Manuell kontroll (fylles ut av testeren):** se på hver flate i lys og så mørk visning og kryss av.

| Flate | Lys | Mørk | Merknad |
|---|---|---|---|
| Introduksjon | | | |
| Ny kjøring, med feiloppsummering | | | |
| Resultat: kjøringslinje, tallbokser, seksjonsmeny | | | |
| Kritiske deler, bestillingsforslag | | | |
| Resultattabell med eksepsjonsmarkører og valgt celle | | | |
| Forklaringspanel og eksepsjonskort | | | |
| Fokusringen på alle typer element (knapp, celle, lenke, tallboks) | | | |
| Lagrede kjøringer, Veiledning | | | |

## Del D. 1366 × 630 og zoom opp til 200 %

**Forhåndsmåling (automatisk).** Målt i Chromium 2026-12-01 på samme bygg (`2a6af55`): ved 1366 × 630, og ved 683 × 315 og 683 × 384 CSS-piksler (som 200 % zoom av 1366 × 630 og 1366 × 768) for Introduksjon, Ny kjøring, Lagrede kjøringer, Veiledning og Resultat (med og uten panel).

| | Resultat |
|---|---|
| Siden ruller sideveis | Nei, på alle sidene og alle størrelsene. Ingen elementer utenfor tabellområdene stikker ut til høyre |
| Siden ruller loddrett | Ja, der innholdet er høyere enn vinduet |
| Tabellområdet ruller i sitt eget område | Ja (Resultat) |

Målingen sjekker bare bredde. Den sier ikke om noe er **skjult** bak et fast lag. Det må sjekkes av en person.

**Manuell kontroll (fylles ut av testeren):** ingenting er skjult, og fokus synes.

| Størrelse | Resultat | Merknad |
|---|---|---|
| 1366 × 630, 100 % | | |
| 1366 × 768, 150 % | | |
| 1366 × 630, 200 % (ukeoverskriften, cellen med fokus og delens felt synes. Se også kjent punkt 4 under) | | |
| 800 og 1024 px (arket nederst) | | |

## Gruppen må avgjøre

1. **Hvem tester med NVDA, på Windows, og i hvilken nettleser?** Helst den samme som i brukertesten (Chrome eller Edge), og NVDA fungerer i Chrome, Firefox og Edge. Navn trengs innen 3. desember (T1–T3 i #60).
2. **Hvem tester med bare tastatur?**
3. **Hva gjør vi hvis 3.3 ikke er klar 4. desember?** Avklart: 3.3 er flettet til `main` (`3996828`) 1. desember, så alle stegene kan testes. Skulle bygget likevel ikke ha 3.3, testes 3.2 og stegene merket «Krever 3.3» føres som «ikke testet» og tas før prøvetesten 5. desember (Carmen).
4. **Hvem fører funnloggen og konklusjonen?**

## Kjente punkter som skal sjekkes i testen

Disse er funnet tidligere og er ført i `issues.md`. Testeren bør se særlig på dem.

1. **Rullefeltet i vanlig Chrome på Windows (Story 2.9):** rettelsen i `rull.ts` regner synlig område fra `clientWidth` og `clientHeight`, men er bare prøvd i headless Chromium uten rullefelt. Sjekk i vanlig Chrome at cellen med fokus ikke havner bak rullefeltet (End, Ctrl+End, PgDn).
2. **Kolonnebredder ved rulling i den virtualiserte tabellen:** er rettet i PR #54 (`357fb89`, med regresjonstest). **Verifiser at det er rettet:** ukekolonnene skal ikke flytte seg når delene byttes ut. Sjekk med `ytelse-1000.xlsx`.
3. **Hopp når en lang beskrivelse brytes over flere linjer (PR #54, Odas funn):** delene som ikke er tegnet, har en anslått høyde. Er noen høyere, kan innholdet hoppe litt når man ruller oppover. Sjekk med `ytelse-1000.xlsx`.
4. **Delens felt er høyere enn plassen over arket ved 150–200 % zoom (Story 3.2):** toppen vises, resten ligger bak arket. Det oppfyller WCAG 2.4.11 AA, men ikke UX-DR22 ordrett.
5. **Esc:** 3.3 er flettet, og Esc lukker nå panelet fra hele resultatsiden (V7, avgjort 1. desember i #60). Fokus går tilbake til cellen fra tabell, panel og «Gå til forklaringen», og blir på en kontroll utenfor (filteret, en linje i kritiske deler). Sjekk at bygget som testes, gjør dette (A20).
6. **«Viser 4 av 9 deler»** kunngjøres ikke for skjermleseren (PR #39). Forslag: send teksten til appens statusregion.
7. **`aria-selected` og `aria-readonly`** på valgt celle og rutenettet er ikke satt (Story 2.9). Vurder om Enter gir tilbakemelding i NVDA, og om `aria-label` på cellen gir at NVDA leser rad og uke to ganger.
8. **«Kritisk del»** er hardkodet i `feltNavn` (`nb.ts`), selv om `tabell.kritiskDel` finnes.
9. **Ukeknappene** i bestillingsforslagene er `aria-pressed`-knapper med hvert sitt tabulatorstopp (11 stopp ved H = 10). Et ett-valgs-filter passer bedre som `radiogroup` med piltaster (Sebastian, #44).
10. **Radene i den virtualiserte listen** (over 200 forslag) har ingen egen tastaturnavigasjon. Bare rulling i området og «forfalt»-knappen.
11. **Beslutningene D1, D5 og G1 i Story 3.2** (redusert bevegelse, arkgrensen på 1200 px, og en henvisning til en del som filteret skjuler) er støttet av Carmen, Idun og Oda i #56 (1. desember), og #56 er flettet. Testen skal bekrefte at bygget gjør det som er bestemt (A24 for D1). Tabellen i #60 er oppdatert med det.

## Funnlogg

Hvert funn rettes i Story 3.4 eller føres i `issues.md` med ansvarlig (AK).

| Nr | Del og steg | Funn | Alvorlighet (blokkerer, bør rettes, kan vente) | Rettet i 3.4 eller `issues.md` | Ansvarlig |
|---|---|---|---|---|---|
| | | | | | |

## Konklusjon

_Fylles ut etter at del A og B er gjort._

- Tastaturtesten: _gjennomført / ikke gjennomført_, antall funn: _n_
- Skjermlesertesten (NVDA): _gjennomført / ikke gjennomført_, antall funn: _n_
- Kontrast: _bekreftet i begge visninger, med unntak av …_
- 1366 × 630 og 200 % zoom: _bekreftet, med unntak av …_
- Klar for prøvetesten 5. desember: _ja / nei, fordi …_
