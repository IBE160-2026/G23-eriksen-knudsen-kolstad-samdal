---
title: COSI - MRP Tilgjengelighetstest (Story 3.4)
status: testen er ferdig (del A–D, 3.–4. desember). Funn 1 og 2 er rettet i #65, og funn 3 er godtatt som kjent begrensning 13. desember (F11 i retroen for Epic 3). Konklusjonen er godkjent av Sebastian, Idun og Carmen
created: 2026-12-01
---

# Tilgjengelighetstest (Story 3.4)

Dette dokumentet er testskjemaet og resultatet for tastaturtesten og skjermlesertesten før prøvetesten 5. desember (EXPERIENCE.md › Accessibility Floor, UX-DR33, UX-DR34, WCAG 2.1 AA, 2.4.11).

**Regel (AK i Story 3.4):** appen testes **manuelt** med bare tastatur og med **NVDA**. Automatiske verktøy erstatter ikke de to testene. Målingene i del C og D er forhåndskontroller som sparer tid, og de teller ikke som test.

**Status:** testen er **ferdig**, og begge testene er gjort manuelt. Del B (NVDA) er **gjort 3. desember**, og funn 1 og 2 er testet på nytt 4. desember etter #65. Del C og D er kontrollert manuelt 4. desember. Funn 1 og 2 er rettet, og funn 3 kan vente (ansvarlig: Oda). Konklusjonen står nederst. Sebastian, Idun og Carmen har godkjent den (Carmen 4. desember, #58). Svarene i del B er det testeren limte inn fra NVDAs talevisning, ført inn uendret. Del A (bare tastatur) er **gjort 3.–4. desember** av Carmen i Chrome på macOS: alle 25 steg er OK, og ingen feil er funnet. Resultatene i del A er det testeren rapporterte, ført inn uendret. Der et delpunkt i et steg ikke er rapportert, står det «Ikke notert».

## Oppsett

Steg som **krever Story 3.3** (hoppene åpner panelet, «Gå til forklaringen» og linjen «→ Vis», Esc fra hele siden) er merket «**Krever 3.3**». **Story 3.3 er flettet til `main` (`3996828`) 1. desember, så alle stegene kan testes på et bygg fra `main`.** Forventningene i stegene følger spec-en for 3.3 (#57) og de beslutningene som er avgjort 1. desember i #60 (K2/V1, V2, V7 og V10). Blir noe endret etter 3. desember, oppdateres stegene.

| | |
|---|---|
| Dato og tid | Del B (NVDA): 3. desember 2026. Del A: 3.–4. desember 2026 |
| Tester (tastatur) | Carmen. Tilleggskontroll på Windows 4. desember (A12/kjent punkt 1, A19, A20): Oda |
| Tester (NVDA) | Oda |
| Bygg | **Tilleggskontroll del A (4. desember):** https://cosi-mrp-brukertest.vercel.app, `brukertest` `37d2d7e` (med #65). **Del A (tastatur, 3.–4. desember):** `main` `21126c4` (#62 flettet 3. desember), bygget lokalt og vist med `npm run preview` på `http://localhost:4180`. **Del B (NVDA, 3. desember):** produksjonsadressen, `main` `d90a2ad`. **Ny test av B11 og B20 (4. desember):** både Vercel-forhåndsvisningen for #65 (`story/3.4-nvda-funn`) og https://cosi-mrp-brukertest.vercel.app (`brukertest` `37d2d7e`, med #65). Testen kjøres på et bygg fra `main` `3996828` (eller nyere), som har Story 3.2 og 3.3 (hoppene). Forhåndsmålingene i del C og D er gjort på `2a6af55` (PR #56, Story 3.2). `2a6af55` er samme kode som `main` `d5ca8af` (squash-fletting av #56). **Story 3.3 er ikke med i forhåndsmålingene:** kontrast og reflow for «Gå til forklaringen», «har også» og fokusringen på panelets overskrift er ikke målt, så del C og D bør ses over for dem under testen |
| Nettleser og versjon | Del A: Chrome 158.0.8127.108 på macOS. Tilleggskontroll del A: Microsoft Edge 158.0.4370.45 (64-biters) på Windows 11 Home. Del B (3. og 4. desember): Microsoft Edge, versjon 158.0.4370.45 (lest av på testmaskinen 4. desember) |
| NVDA-versjon | NVDA 2026.3.2. Bærbart tastaturoppsett med Caps Lock som NVDA-tast |
| Operativsystem | Del A: macOS 26.6.2 (MacBook-tastatur: Home/End = Fn+←/→, PgUp/PgDn = Fn+↑/↓, Ctrl+Home/End = Ctrl+Fn+←/→). Del B: Windows 11 Home |
| Testdata | `testdata/testeksempel-01.xlsx` (Kontorstol Basic). For Kanseller mottak: `testeksempel-02.xlsx`. For feiloppsummeringen: en fil med tre feil, som i UJ-4 |
| Vindu og zoom | 1366 × 768 ved 100 %, så 1366 × 630 og zoom opp til 200 % (del D) |
| Visning | lys, så mørk (del C) |

## Del A. Bare tastatur (cirka 35–45 minutter)

Legg musa bort. Gå gjennom UJ-1, UJ-2 og UJ-4 (EXPERIENCE.md › Key Flows). For hvert steg: gikk det å gjøre med bare tastaturet? Var fokus alltid synlig? Ble fokus aldri skjult bak et fast lag (kjøringslinjen, ukeoverskriften, venstrekolonnene, arket nederst)?

Fyll ut: **OK**, eller **Funn** med nummer i funnloggen nederst.

| # | Steg | Forventet | Resultat | Fokus synlig og ikke skjult | Merknad |
|---|---|---|---|---|---|
| A1 | Tab fra adresselinjen | Appmenyen først, så innholdet | OK | Ja | Appmenyen, så «Kom i gang». Ingen problemer |
| A2 | Introduksjon: «Kom i gang» med Enter | Kommer til startsiden (UJ-1 punkt 1) | OK | Ikke notert | Enter på «Kom i gang» åpner «Ny kjøring» med nedlasting av mal og opplasting |
| A3 | Last ned testeksempel 01 og velg filen med tastaturet («Velg fil» med Enter eller mellomrom) | Fildialogen åpnes, filen velges | OK | Ikke notert | Nedlasting av testeksempel 01, fildialogen åpnet med tastaturet og filen valgt. Ikke notert om både Enter og mellomrom ble prøvd |
| A4 | Beregn med Enter | Kjøringen går til Resultat. Fokus er på overskriften | OK | Ja | Beregn med Enter åpner Resultat, fokus på resultatoverskriften |
| A5 | Tab over Resultat | Appmeny, kjøringslinje, seksjonsmeny, tallbokser, «Slik leser du resultatet», kritiske deler, bestillingsforslag, tabell, «Gå til forklaringen» (bare når panelet er åpent), panel | OK | Ja | Tab gjennom hele resultatsiden i logisk rekkefølge, ingen problemer funnet |
| A6 | Seksjonsmenyen: velg «Kritiske deler» | Siden ruller til seksjonen, overskriften får fokus | OK | Ja | Seksjonsmenyen › Kritiske deler ruller til seksjonen, fokus tydelig synlig |
| A7 | **Krever 3.3.** Kritiske deler: Enter på 300-003 Hjul | Tabellen ruller til delen, fokus på Nettobehov uke 1, panelet åpnes med «Bestilling forsinket» øverst (UJ-2 punkt 2) | OK | Ja | Enter på 300-003 Hjul: fokus på Nettobehov uke 1 (50), panelet åpnes med «Bestilling forsinket · uke 1» |
| A8 | **Krever 3.3.** Tab til «Gå til forklaringen», Enter | Fokus flyttes til panelets overskrift | OK | Ja | «Gå til forklaringen» flytter fokus til panelets overskrift «300-003 Hjul – Nettobehov, uke 1», tydelig fokusring |
| A9 | Esc | Panelet lukkes, fokus tilbake på cellen | OK | Ja | Esc fra panelets overskrift lukker panelet, fokus tilbake på Hjul, Nettobehov uke 1 (50) |
| A10 | Bestillingsforslag («! 50 forfalt» åpner panelet, Story 3.3): «Uke 1» med Enter, så «! 50 forfalt» | Filteret viser uke 1, og «! 50 forfalt» hopper til Hjul og åpner panelet (UJ-2 punkt 4) | OK | Ikke notert | «Uke 1» og «! 50 forfalt» med tastaturet: fokus til 300-003 Nettobehov uke 1 (50), panelet med «Bestilling forsinket · uke 1» |
| A11 | «Vis alle uker» | Fokus går til «Alle uker» | OK | Ja | «Vis alle uker» med tastaturet: «Alle uker 59» aktivert, fokus på «Alle uker» |
| A12 | Tabellen: piltaster, Home, End, Ctrl+Home, Ctrl+End, PgUp, PgDn | Fokus flytter én celle om gangen, stopper ved kanten, og cellen er alltid synlig | OK | Ja | Piltaster, Home/End (Fn+←/→), Ctrl+Home/End (Ctrl+Fn+←/→) og PgUp/PgDn (Fn+↑/↓) på Mac virker som forventet. **Kjent punkt 1 (rullefeltet i vanlig Chrome på Windows) er ikke dekket:** macOS viser rullefeltene bare under rulling<br>**Tilleggskontroll på Windows 4. desember (Oda, Edge):** OK. End, Ctrl+End, Ctrl+Home og PgDn (Fn-tastene på bærbar): cellen med fokus er helt synlig hver gang og ligger ikke bak rullefeltene. Kjent punkt 1 er dermed sjekket |
| A13 | Enter på en celle med panelet lukket | Panelet åpnes. Piltast flytter målet, og panelet følger | OK | Ja | Enter åpner panelet. Piltastene flytter målet, og panelet blir åpent og følger med |
| A14 | Henvisning i «Tallene» med Tab og Enter | Valgt celle og fokus flyttes til cellen tallet kommer fra | OK | Ja | Henvisningen «Bruttobehov: 100» under «Tallene», aktivert med tastaturet: fokus og valgt celle til Hjul (300-003), Bruttobehov uke 4 (100), panelet oppdatert |
| A15 | **Krever 3.3.** En celle uten eksepsjon i en kritisk del (for eksempel Hjul, Bruttobehov, uke 3): «Vis» | Målet flyttes til eksepsjonens celle | OK | Ja | «Vis» i panelet fra Hjul, Bruttobehov uke 3, aktivert med tastaturet: hopper til Hjul (300-003), Nettobehov uke 1 (50), panelet viser «Bestilling forsinket · uke 1» |
| A16 | «Vis bare kritiske deler» | Valgt celle og panel nullstilles hvis delen skjules | OK | Ja | Gjentatt med testeksempel 01. Hjul (300-003), kritisk: panelet blir stående når «Vis bare kritiske deler» slås på. Rygg (300-002), ikke kritisk: panelet lukkes når filteret slås på. Filteret viser 4 av 9 deler. Synlig fokusring ble observert i første gjennomføring. Fokus ble ikke kontrollert særskilt på nytt i gjentakelsen |
| A17 | «Last opp ny fil» med en fil med tre feil (UJ-4) | Feiloppsummeringen får fokus og er leselig. Feilene står per ark med radnummer | OK | Ja | V-F05.xlsx med Beregn fra tastaturet: tre feil på Stykkliste, Prognostiserte behov (MPS) og Planlagte mottak. Leselige, og oppsummeringen har tydelig fokusramme |
| A18 | Rett filen og last opp igjen (UJ-4 punkt 4) | Går gjennom. Filvalget var nullstilt | OK | Ikke notert | testeksempel-02.xlsx lastet opp og beregnet med tastaturet etter V-F05: feilene borte, Resultat for Kontorstol Pro med 5 kritiske deler og 49 bestillingsforslag |
| A19 | Bytt til mørk visning med tastaturet, og tilbake | Knappen nederst i appmenyen virker, fokus blir på knappen | OK | Ikke notert | Bytte til mørk og tilbake til lys visning med tastaturet virker begge veier. Ikke notert om fokus ble på knappen<br>**Tilleggskontroll på Windows 4. desember (Oda, Edge):** OK. Mørk og lys visning med Enter, og fokus blir på knappen begge veier |
| A20 | **Nullstill** mellom oppgavene, slik Story 3.5 beskriver det: lukk panelet med **Lukk** (ikke Esc), velg «Alle uker», slå «Vis bare kritiske deler» av, og rull til toppen. **Tillegg:** prøv også Esc, og merk om Esc virker uansett hvor fokus står (med 3.3) eller bare med fokus i tabellen eller panelet (før 3.3, kjent punkt 5) | Panelet lukkes med Lukk, og filtrene står som ved åpning. Esc er en tilleggstest og ikke det prøvetesten bruker | OK | Ikke notert | Panelet lukkes med «Lukk», med Esc i panelet og med Esc fra et annet område på resultatsiden (V7). Ikke notert: resten av nullstillingen («Alle uker», filteret av, til toppen), hvor fokus ble stående etter Esc utenfor, og Esc fra «Gå til forklaringen»<br>**Tilleggskontroll på Windows 4. desember (Oda, Edge):** OK. Hele nullstillingen er gjort: Lukk lukker panelet, og fokus går til cellen panelet ble åpnet fra. «Alle uker» viser 59 forslag, filteret er av, og Shift+Tab til «Last opp ny fil» ruller til toppen. Esc med fokus på «Vis bare kritiske deler» lukker panelet, og fokus blir på kontrollen |
| A21 | Shift+Tab bakover fra panelet til toppen av siden | Rekkefølgen er motsatt, ingen tastaturfelle, og ingen stopp i skjulte elementer | OK | Ja | Shift+Tab fra panelet bakover til «Introduksjon» i appmenyen: logisk rekkefølge, synlig fokus, ingen tastaturfelle og ingen skjulte stopp |
| A22 | Mellomrom (i stedet for Enter) på en celle, et radnavn, delens felt og en knapp | Det samme som Enter, og siden ruller ikke | OK | Ikke notert | Mellomrom på en tallcelle, et radnavn, delens felt og «Lukk» gjør det samme som Enter. Siden ruller ikke |
| A23 | `ytelse-1000.xlsx` (651 deler): Ctrl+End, PgUp i siste uke, og hopp til siste kritiske del (hopp: **krever 3.3** for panelet) | Cellen med fokus er alltid synlig og ikke bak faste lag. Tabellen henger ikke (virtualisert). Hoppet gir fokus og markering | OK | Ja | ytelse-1000.xlsx (463 kritiske deler, 5 406 bestillingsforslag) på main 21126c4: Ctrl+End, PgUp og piltastene virker, fokus synlig, kolonnebreddene stabile (kjent punkt 2), tabellen fryser ikke. Ikke notert: hoppet til siste kritiske del (krever 3.3) og hopp i innholdet ved lange beskrivelser (kjent punkt 3) |
| A24 | Redusert bevegelse: slå av animasjonseffekter i Windows (Innstillinger › Tilgjengelighet › Visuelle effekter), åpne panelet og hopp (D1 i Story 3.2) | Panelet glir ikke inn, og det blir ikke et ark. Markeringen av delen etter hopp er kort og uten bevegelse | OK | Ikke notert | Testet med «Reduser bevegelse» i macOS (i stedet for Windows): panelet åpnes og lukkes uten glideanimasjon (D1). Ikke notert: at panelet ikke ble et ark, og markeringen etter hopp |
| A25 | **Valgfritt, krever 3.3 (V1):** `testeksempel-04.xlsx`. Hopp til 300-022 fra kritiske deler og fra «! forfalt», og kontroller navigasjonen | Hoppet lander på cellen med Bestilling forsinket (Nettobehov, uke 7), ikke på delens felt. Det står bare én markering. Panelet viser «har også 1 annen eksepsjon: Ledetid overskrider horisont» med en «Vis»-knapp som er nåbar med Tab. Hele delen lyses opp kort | OK | Ikke notert | testeksempel-04.xlsx, 300-022 Skruesett M8, Nettobehov uke 7: panelet viser «Bestilling forsinket · uke 7» først, så «Skruesett M8 har også 1 annen eksepsjon» med «Ledetid overskrider horisont, hele delen → Vis». Ikke notert: hvilken vei hoppet kom fra (kritiske deler eller «! forfalt»), om begge veier er prøvd, og om «Vis» er nådd med Tab |

## Del B. Skjermleser med NVDA (cirka 15 minutter)

**Obligatoriske (AK):** B1 (kunngjøringen etter Beregn), B3 (seksjonsmenyen), B4 (tallboksene), B6 (kritiske deler), B9 og B10 (tabellen som grid, ukeoverskrift og radnavn leses), B13 og B14 (forklaringspanelet) og B18 (feiloppsummeringen). Det er det akseptkriteriet krever, og det er det som skal rekkes på cirka 15 minutter. De andre punktene er tillegg hvis tiden holder. Skriv «ikke rukket» i resultatkolonnen i stedet for å hoppe over dem stille.

NVDA i Chrome eller Firefox, med testeksempel 01. Skriv det NVDA faktisk leser, ordrett, i resultatkolonnen. **Forventet** er det EXPERIENCE.md og koden sier. Avvik er funn.

| # | Hva | Forventet | NVDA leste (ordrett) | Resultat |
|---|---|---|---|---|
| B1 | **(AK)** Kunngjøringen etter Beregn | «Leser filen …», «Beregner …» og «Kjøringen er ferdig: 59 bestillingsforslag, 4 kritiske deler.» (én statusregion) | Beregner … / Resultat for Kontorstol Basic  overskrift    nivå 1 / Kjøringen er ferdig: 59 bestillingsforslag, 4 kritiske deler. | OK («Leser filen …» står ikke i Talevisning, bare «Beregner …». Sluttmeldingen, som er den viktige, ble lest. Med en liten fil går lesingen trolig så fort at meldingen byttes ut før NVDA rekker å lese den.) |
| B2 | Resultat: overskrift og kjøringslinje | Én h1. «Kontorstol Basic (100-002)» og «Horisont: 10 uker» | Kontorstol Basic (100-002) / Horisont: 10 ukertesteksempel-01.xlsxKjørt 03.12.2026 kl. 11:22 | OK |
| B3 | **(AK)** Seksjonsmenyen | `nav` «Seksjoner i resultatet» med `aria-current` på aktiv seksjon | Seksjoner i resultatet  navigasjon landemerke  Kritiske deler4  knapp / Bestillingsforslag59  knapp / Resultattabell  knapp | OK («gjeldende» ble ikke lest. Det stemmer med koden: `aria-current="location"` settes først når en seksjon er rullet inn i bildet, og øverst på siden er ingen seksjon aktiv. Ikke prøvd med NVDA etter rulling.) |
| B4 | **(AK)** Tallboksene | Fire lenker med tall og tittel. Er tallet 0, sier forklaringen det | 4Kritiske delerDeler der planen ikke går opp.  besøkt  lenke / 5Bestillingsforslag i uke 1Skal bestilles eller settes i produksjon denne uka.  besøkt  lenke / 59Bestillingsforslag i altAlle forslagene i horisonten.  besøkt  lenke / 2Forslag med forfalt mengdeNoe av mengden skulle vært bestilt før uke 1.  besøkt  lenke | OK |
| B5 | «Slik leser du resultatet» | `details` med `summary`, åpen | Slik leser du resultatet  knapp  utvidet | OK |
| B6 | **(AK)** Kritiske deler | En knapp per del med navnet «300-003 Hjul, Bestilling forsinket, uke 1. Bestillingen skulle vært sendt før uke 1. Se forklaring» | Kritiske deler  region  liste  med 4 elementer  300-003 Hjul, Bestilling forsinket, uke 1. Bestillingen skulle vært sendt før uke 1. Se forklaring  knapp | OK |
| B7 | Bestillingsforslag: ukeknappene og tabellen | «Uke 1, 5 forslag», `aria-pressed`. «! 50 forfalt» heter «50 forfalt: se eksepsjonen for 300-003 Hjul» | **B7a:** Uke 1, 5 forslag  veksleknapp  ikke trykket<br>**B7b:** tabell  med 6 rader og 6 kolonner  rad 3  Forfalt  kolonne 6  50 forfalt: se eksepsjonen for 300-003 Hjul  knapp | B7a: OK<br>B7b: OK |
| B8 | Statusmeldingen ved ukebytte | «Uke 1: viser 5 av 59 forslag» kunngjøres i statusregionen, ikke to ganger | Uke 1: viser 5 av 59 forslag | OK |
| B9 | **(AK)** Resultattabellen som grid: gå til en celle | «300-003 Hjul, Nettobehov, Uke 1, 50». Ukeoverskrift og radnavn leses. Bare celler har fokus (roving tabindex) | 100-002 Kontorstol Basic, Bruttobehov, Uke 1, 20  Uke 1  kolonne 3 | OK («Vis bare kritiske deler» gikk til Armlene, Nettobehov, uke 1 (sist valgte celle), ikke til første celle. Første celle nådd etterpå. «Uke 1» leses to ganger: i cellens navn og som kolonneoverskrift, med «kolonne 3» (kjent punkt 7).) |
| B10 | **(AK)** Piltast i tabellen | Hver celle leses med rad og uke. Fokus går ikke tapt | **B10a:** 100-002 Kontorstol Basic, Planlagte mottak, Uke 1, 0  Uke 1  kolonne 2<br>**B10b:** 100-002 Kontorstol Basic, Planlagte mottak, Uke 2, 0  Uke 2  kolonne 3 | B10a: OK<br>B10b: OK |
| B11 | Delens felt og «Kritisk del» | Varenummer, beskrivelse, type, lager, SS, ledetid og «Kritisk del» leses | **B11a:** 100-002 Kontorstol Basic, Planlagte mottak  radoverskrift  kolonne 1<br>**B11b:** 100-002 Kontorstol Basic, Ferdigvare  radoverskrift  Bruttobehov  rad 2  til og med 7<br>**B11c:** 300-003 Hjul, Komponent (Kjøpes inn), Kritisk del  radoverskrift  Bruttobehov  rad 20  til og med 25<br>**Ny test 4. desember:**<br>100-002 Kontorstol Basic, Planlagte mottak  radoverskrift  kolonne 1<br>100-002 Kontorstol Basic, Ferdigvare, lagerbeholdning 0, sikkerhetslager 0, ledetid 0 uker  radoverskrift  Bruttobehov  rad 2  til og med 7<br>**B11c (ny test 4. desember):**<br>300-003 Hjul, Komponent (Kjøpes inn), lagerbeholdning 80, sikkerhetslager 30, ledetid 1 uke, Kritisk del  radoverskrift  Bruttobehov  rad 20  til og med 25<br>300-003 Hjul. Bestilling forsinket · uke 1. Bestillingen skulle vært sendt før uke 1. | B11a: OK<br>B11b: Funn 1 (lager, SS og ledetid leses ikke, som i B11c)<br>B11c: Funn 1 (Lager, SS og ledetid leses ikke. NVDA leser bare «300-003 Hjul, Komponent (Kjøpes inn), Kritisk del», selv om «Lager 80 · SS 30 · L 1» står synlig i feltet.)<br>**Ny test 4. desember (rettelsen i #65): godkjent.** Lager, SS og ledetid leses nå i delens felt |
| B12 | Eksepsjonsmarkør | «Bestilling forsinket, uke 1», ikke farge alene | Resultattabell for Kontorstol Basic (100-002), horisont 10 uker  region / Resultattabell for Kontorstol Basic (100-002), horisont 10 uker  tabell / 300-003 Hjul, Nettobehov, Uke 1, 50, Bestilling forsinket, uke 1 | OK |
| B13 | **(AK)** Forklaringspanelet: åpning | `aside` «Forklaring». Overskriften (h3) og bare det første kortet kunngjøres cirka 300 ms etter at målet har stoppet | 300-003 Hjul – Nettobehov, uke 1. Bestilling forsinket · uke 1. Bestillingen skulle vært sendt før uke 1. | OK (Ordet «Forklaring», navnet på panelet, leses ikke ved åpning. Overskriften og bare det første kortet leses, som forventet.) |
| B14 | **(AK)** Panelet: innhold | Eksepsjonskort («Melding:» og «Hvorfor:»), svaret, «Utregning» som tabell, «Tallene» med henvisningsknapper, «Regelen» (h4) | 300-003 Hjul – Nettobehov, uke 1  overskrift    nivå 3 / knapp    Lukk / 50 / 300-003 Hjul – Nettobehov, uke 1. Bestilling forsinket · uke 1. Bestillingen skulle vært sendt før / uke 1. / liste  med 1 element  Bestilling forsinket · uke 1 / Bestillingen skulle vært sendt før uke 1. / Melding:   Lageret for Hjul (300-003) blir −20 i uke 1. Du må bestille Hjul nå, og bør avtale raskere / levering hvis du kan: 50 Hjul skulle vært bestilt før uke 1. De 50 er lagt til forslaget på 175 i / uke 1, men kommer tidligst i uke 2. Leveranse til kunde blir forsinket. / Hvorfor:   Disponibel beholdning i uke 1 er −20, så behovet er større enn lageret og de planlagte / mottakene. Nettobehovet skulle vært bestilt før uke 1, men planen starter i uke 1, og ledetiden er / 1 uke. Derfor kommer varene tidligst i uke 2 (uke 1 + ledetid 1). Tabellen viser 30 i uke 1, høyere / enn −20, fordi den regner med at de 50 kommer i tide. / ut av liste  I uke 1 mangler det 50 Hjul for å holde sikkerhetslageret på 30. / overskrift    nivå 4  Utregning / tabell  med 2 rader og 2 kolonner  rad 1  kolonne 1  Disponibel beholdning / kolonne 2  = 80 + 0 − 100 = −20 / rad 2  kolonne 1  Nettobehov / kolonne 2  = maks(0, 30 − (−20)) = 50 / ut av tabell  overskrift    nivå 4  Tallene / liste  med 4 elementer  Lagerbeholdningen fra malen: 80 / knapp    Planlagte mottak: 0 / knapp    Bruttobehov: 100 / Sikkerhetslager: 30 / ut av liste  overskrift    nivå 4  Regelen / Nettobehov = maks(0, sikkerhetslager − disponibel beholdning). Mottak som kommer senere, regnes med / først hvis behovet ellers ikke er dekket. | OK (Lest med ↓ én linje om gangen (les alt med Caps Lock + A virket ikke). Under «Tallene» er 2 av 4 knapper (Planlagte mottak, Bruttobehov). Lagerbeholdningen og sikkerhetslageret er tekst, trolig fordi de kommer fra malen og ikke fra en celle.) |
| B15 | Panelet: hold inne en piltast | Køen fylles ikke. Bare siste mål kunngjøres | 300-003 Hjul, Nettobehov, Uke 4, 100  Uke 4  kolonne 5 / 300-003 Hjul, Nettobehov, Uke 5, 175  Uke 5  kolonne 6 / 300-003 Hjul, Nettobehov, Uke 6, 150  Uke 6  kolonne 7 / 300-003 Hjul – Nettobehov, uke 6. I uke 6 mangler det 150 Hjul for å holde sikkerhetslageret på 30. | OK (Cellene leses underveis. Panelet kunngjøres bare én gang, for siste celle (uke 6). «Ledetid overskrider horisont» kom etterpå, trolig fra musepekeren over tegnforklaringen.) |
| B16 | **Krever 3.3.** «Gå til forklaringen» | Lenken leses, og fokus flyttes til overskriften | **B16a:** Gå til forklaringen  knapp<br>**B16b:** 300-003 Hjul – Nettobehov, uke 1  overskrift    nivå 3 | B16a: OK<br>B16b: OK<br>(«Gå til forklaringen» leses som knapp, ikke lenke. Navnet og fokusflyttingen er riktige.) |
| B17 | **Krever 3.3.** Linjen «Hjul har 1 eksepsjon: … → Vis» | Leses som tekst og en knapp. Navnet har samme format som markørene og setningen fra 2.4 (V4 i spec-en for 3.3): «Vis Bestilling forsinket, uke 1. Bestillingen skulle vært sendt før uke 1.» | liste  med 1 element  Vis Bestilling forsinket, uke 1. Bestillingen skulle vært sendt før uke 1.  knapp | OK |
| B18 | **(AK)** Feiloppsummeringen | Får fokus og leses. «Filen har 3 feil. Ingenting er beregnet.» (når B18 er gjort, lukk punktet «Kort skjermlesertest med NVDA av feiloppsummeringen» i `.logs/carmen-kolstad/issues.md`, fra Story 1.12) | Beregner … / Filen har 3 feil. Ingenting er beregnet. Rett feilene i Excel og last opp filen på nytt.  region  Filen har 3 feil. Ingenting er beregnet. Rett feilene i Excel og last opp filen på nytt.  overskrift    nivå 1  Den lagrede kjøringen er ikke endret.  region    Stykkliste (1 feil)  overskrift    nivå 2  Stykkliste (1 feil)  tabell    rad 1  kolonne 1  Ark  kolonne 2  Sted  kolonne 3  Felt  kolonne 4  Feil  rad 2  Ark  kolonne 1  Stykkliste  Sted  kolonne 2  rad 9  Felt  kolonne 3  Antall  Feil  kolonne 4  «0» er ikke et gyldig antall. Skriv et heltall som er 1 eller mer.  ut av tabell  ut av region  region    Prognostiserte behov (arket MPS) (1 feil)  overskrift    nivå 2  Prognostiserte behov (arket MPS) (1 feil)  tabell    rad 1  kolonne 1  Ark  kolonne 2  Sted  kolonne 3  Felt  kolonne 4  Feil  rad 2  Ark  kolonne 1  Prognostiserte behov (arket MPS)  Sted  kolonne 2  uke 3  Felt  kolonne 3  Antall ferdigprodukter  Feil  kolonne 4  «−5» er ikke et gyldig antall. Skriv et heltall som er 0 eller mer.  ut av tabell  ut av region  region    Planlagte mottak (1 feil)  overskrift    nivå 2  Planlagte mottak (1 feil)  tabell    rad 1  kolonne 1  Ark  kolonne 2  Sted  kolonne 3  Felt  kolonne 4  Feil  rad 2  Ark  kolonne 1  Planlagte mottak  Sted  kolonne 2  rad 2  Felt  kolonne 3  Uke  Feil  kolonne 4  Uke 0 er før horisonten. Første uke i horisonten er uke 1. | OK |
| B19 | Tabellen med over 100 deler (`ytelse-1000.xlsx`) | `aria-rowcount` og `aria-rowindex` gir riktig plass. Lesemodus og søk finner bare delene som er tegnet (kjent avveining) | 200-050 Montasje 50 Kritisk del Komponent (Produseres selv) lagerbeholdning 63, sikkerhetslager 12, ledetid 2 uker Antall: 2 per 100-900 / Planlagte ordrefrigivelser  rad 3907  Uke 12  kolonne 13 | OK (NVDA sa «rad 3907», som er siste rad i hele tabellen (overskriftsraden + 651 deler × 6 rader), selv om bare noen rader er tegnet. Uke 12 er siste uke i horisonten. Tallet i cellen ble ikke lest.) |
| B20 | Lukk panelet med Esc | Fokus blir på cellen, og NVDA sier «Forklaringen er lukket.» (endret 4. desember etter #65, Idun. Før #65 sto det «Fokus tilbake på cellen, og NVDA leser cellen». Fokus forlater ikke cellen, så NVDA leser den ikke på nytt) | _ingenting lest_<br>**Ny test 4. desember** (panelet åpnet på Hjul, Nettobehov, uke 1, så Esc):<br>300-003 Hjul – Nettobehov, uke 1. Bestilling forsinket · uke 1. Bestillingen skulle vært sendt før uke 1.<br>Forklaringen er lukket. | Funn 2 (Ingenting ble lest da panelet ble lukket med Esc.)<br>**Ny test 4. desember (rettelsen i #65): godkjent.** NVDA leser «Forklaringen er lukket.», og fokus står på cellen. Cellen leses ikke på nytt etter Esc. Det er slik #65 er laget: fokus forlater aldri cellen, så NVDA har ingen fokusendring å lese, og statusmeldingen erstatter opplesningen av cellen |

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
| Introduksjon | OK | OK | |
| Ny kjøring, med feiloppsummering | OK | OK | |
| Resultat: kjøringslinje, tallbokser, seksjonsmeny | OK | OK | |
| Kritiske deler, bestillingsforslag | OK | OK | |
| Resultattabell med eksepsjonsmarkører og valgt celle | OK | OK | |
| Forklaringspanel og eksepsjonskort | OK | OK | |
| Fokusringen på alle typer element (knapp, celle, lenke, tallboks) | OK | OK | |
| Lagrede kjøringer, Veiledning | OK | OK | |

**Kontrollert 4. desember av Oda** i Microsoft Edge 158.0.4370.45 på Windows 11, mot https://cosi-mrp-brukertest.vercel.app (`37d2d7e`). Alle flatene er OK i både lys og mørk visning. Testeren opplever mørk visning som tydeligere i farge og tekst.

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
| 1366 × 630, 100 % | OK | |
| 1366 × 768, 150 % | OK | Merknad 13.12: det er ikke notert om fokus ble flyttet ned i en del. Carmens måling 12.12 viser at delens felt da er dekket også ved 150 % (F11 i retroen for Epic 3). Resultatet fra 4.12 er ikke endret |
| 1366 × 630, 200 % (ukeoverskriften, cellen med fokus og delens felt synes. Se også kjent punkt 4 under) | OK, med funn 3 | Med forklaringspanelet åpent synes lite av tabellen: cirka 2,5 rader i høyden og 3 uker i bredden. Delens felt følger med sideveis, men ikke nedover. Står fokus på for eksempel Planlagte ordrefrigivelser, synes ikke delens felt lenger, så man ser ikke hvilken komponent man er på. Panelet får også bare cirka to linjer. Det kan rulles, men man kan ikke gjøre tabellen mindre for å gi panelet mer plass |
| 800 og 1024 px (arket nederst) | OK | |

**Kontrollert 4. desember av Oda** i Microsoft Edge 158.0.4370.45 på Windows 11, mot https://cosi-mrp-brukertest.vercel.app (`37d2d7e`).

## Gruppen må avgjøre

**Alt er avgjort:** Oda testet med NVDA (Edge på Windows), og Carmen testet med bare tastatur. Story 3.3 var flettet før testen, og Oda førte funnloggen og konklusjonen. Spørsmålene står under for sporbarhet.

1. **Hvem tester med NVDA, på Windows, og i hvilken nettleser?** Helst den samme som i brukertesten (Chrome eller Edge), og NVDA fungerer i Chrome, Firefox og Edge. Navn trengs innen 3. desember (T1–T3 i #60).
2. **Hvem tester med bare tastatur?**
3. **Hva gjør vi hvis 3.3 ikke er klar 4. desember?** Avklart: 3.3 er flettet til `main` (`3996828`) 1. desember, så alle stegene kan testes. Skulle bygget likevel ikke ha 3.3, testes 3.2 og stegene merket «Krever 3.3» føres som «ikke testet» og tas før prøvetesten 5. desember (Carmen).
4. **Hvem fører funnloggen og konklusjonen?**

## Kjente punkter som skal sjekkes i testen

Disse er funnet tidligere og er ført i `issues.md`. Testeren bør se særlig på dem.

1. **Rullefeltet i vanlig Chrome på Windows (Story 2.9):** rettelsen i `rull.ts` regner synlig område fra `clientWidth` og `clientHeight`, men er bare prøvd i headless Chromium uten rullefelt. Sjekk i vanlig Chrome at cellen med fokus ikke havner bak rullefeltet (End, Ctrl+End, PgDn). **Sjekket 4. desember i Edge (Chromium) på Windows 11: OK** (A12).
2. **Kolonnebredder ved rulling i den virtualiserte tabellen:** er rettet i PR #54 (`357fb89`, med regresjonstest). **Verifiser at det er rettet:** ukekolonnene skal ikke flytte seg når delene byttes ut. Sjekk med `ytelse-1000.xlsx`.
3. **Hopp når en lang beskrivelse brytes over flere linjer (PR #54, Odas funn):** delene som ikke er tegnet, har en anslått høyde. Er noen høyere, kan innholdet hoppe litt når man ruller oppover. Sjekk med `ytelse-1000.xlsx`.
4. **Delens felt er høyere enn plassen over arket ved 150–200 % zoom (Story 3.2):** toppen vises, resten ligger bak arket. UX-DR22 er ikke oppfylt ordrett. Det er ikke vurdert om det er et WCAG-brudd (rettet 13.12, F11 i retroen for Epic 3. Før sto det at det oppfyller WCAG 2.4.11 AA).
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
| 1 | B11 (B11b og B11c) | I fokusmodus leser delens felt bare varenummer, beskrivelse, type og «Kritisk del». Lager, SS og ledetid står synlig i feltet («Lager 80 · SS 30 · L 1»), men leses ikke. De leses når NVDA leser feltet som radoverskrift ved bytte til en ny del (B19) | Bør rettes | Rettet i 3.4 (#65), godkjent ved ny NVDA-test 4. desember | Idun (rettelse), Oda (ny test) |
| 2 | B20 | Esc lukket panelet, men NVDA leste ingenting. Det er ikke notert om fokus kom tilbake til cellen | Bør rettes | Rettet i 3.4 (#65), godkjent ved ny NVDA-test 4. desember | Idun (rettelse), Oda (ny test) |
| 3 | D, 1366 × 630 ved 200 % | Med forklaringspanelet åpent synes bare cirka 2,5 rader og 3 uker av tabellen, og panelet får cirka to linjer. Delens felt synes ikke når fokus står lenger ned i delen (for eksempel Planlagte ordrefrigivelser), så man ser ikke hvilken komponent man er på. Fordelingen mellom tabell og panel kan ikke endres. Henger sammen med kjent punkt 4. Tabellen kan rulles i to retninger, men det er tungt å bruke. Det er ikke vurdert om det er et WCAG-brudd (rettet 13.12, F11). Påvist også ved 150 % (Carmen, 12.12, #125) | Kan vente (Sebastian, 4. desember, #58). Prøvetesten og brukertesten bruker 100 % | Godtatt av gruppen 13.12, rettes ikke (F11 i retroen for Epic 3, #125). Står som kjent begrensning i README | Oda (4. desember) |

## Konklusjon

Svarene om funn 3 og om «Klar for prøvetesten» er fra Sebastian, Idun og Carmen (#58, 4. desember). Alle tre sier «kan vente» om funn 3 og «ja» til prøvetesten. Funn 3 ble godtatt som kjent begrensning av alle fire 13. desember (F11 i retroen for Epic 3, #125).

- Tastaturtesten: gjennomført 3.–4. desember (Chrome på macOS, `main` `21126c4`). 25 av 25 steg OK. Antall funn: 0. Kolonnen for synlig fokus er «Ikke notert» for A2, A3, A10, A18, A19, A20, A22, A24 og A25, så for de ni stegene sier testen at stegene virket, men ikke om fokusringen var synlig hele veien (tilføyd 12.12, T6 i retroen for Epic 3). Tilleggskontrollen på Windows sier hvor fokus står i A19 og A20, men ikke at fokusringen synes. Tilleggskontroll på Windows 4. desember (Edge, `37d2d7e`): A12 med kjent punkt 1 (rullefeltet), A19 og A20 er OK. A24 er gjort med «Reduser bevegelse» i macOS i stedet for Windows-innstillingen
- Skjermlesertesten (NVDA): gjennomført 3. desember, antall funn: 2 (B11 og B20). Begge er rettet i #65 og godkjent ved ny NVDA-test 4. desember, både på forhåndsvisningen for #65 og på https://cosi-mrp-brukertest.vercel.app (`37d2d7e`)
- Kontrast: bekreftet i begge visninger (Oda, 4. desember, Edge på Windows). Ingen funn
- 1366 × 630 og 200 % zoom: bekreftet ved 100 %, 150 %, 800 og 1024 px. Ved 200 % synes lite av tabellen og panelet samtidig, og delens felt forsvinner nedover i delen (funn 3). **Tilføyd 13.12:** Carmens måling 12.12 viser det samme ved 150 % når fokus står nede i en del. Kravet om at ingenting skjules opp til 200 % (UX-DR34), er derfor ikke oppfylt når panelet er et ark. Gruppen har godtatt det som kjent begrensning, og det rettes ikke (F11 i retroen for Epic 3)
- **Testene er gjort manuelt:** tastaturtesten (del A) og skjermlesertesten med NVDA (del B) er gjort av personer, med bare tastatur og med NVDA. Del C og D er også kontrollert manuelt (Oda, 4. desember). Playwright-målingene i del C og D var bare forhåndskontroller og er ikke brukt i stedet for testene
- Klar for prøvetesten 5. desember: **ja**. Del A er OK på macOS (25 av 25) og på Windows. De to funnene fra NVDA-testen (B11 og B20) er rettet i #65 og godkjent ved ny test. Kontrasten er OK i begge visninger, og del D er OK ved 100 % og 150 % zoom, 1024 px og 800 px. Del A er testet på `main` `21126c4` og den første NVDA-testen på `main` `d90a2ad`. Tilleggskontrollen av del A, den nye NVDA-testen av B11 og B20, og del C og D er gjort på `37d2d7e`, som er bygget prøvetesten bruker (https://cosi-mrp-brukertest.vercel.app). Funn 3 gjelder bare 200 % zoom med panelet åpent, og stopper ikke prøvetesten. **Tilføyd 13.12:** dette var vurderingen 4. desember. Målingen 12.12 viser at funn 3 også gjelder ved 150 % (F11 i retroen for Epic 3)
