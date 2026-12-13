---
title: COSI - MRP Brukertest (SM-3): prosedyre, oppgaver og resultat
status: brukertesten er gjennomført 7.–10. desember (T1, T3, T4 og T5 7. desember, T2 og T7 8. desember og T6 10. desember), og testresultatet er oppsummert i avsnitt 11. Introduksjonen er godkjent 3.–4. desember. Lappene og rubrikken er godkjent av hele gruppen 4. desember. Prøvetesten er gjort 5. desember. T6 holdes utenfor SM-3 og statistikken (avgjort av gruppen 11. desember, #109). Forbedringstiltakene i resultattabellen (sprint-change-proposal-2026-12-11.md, forslag 1 og 2) er gjennomført og flettet til main 12. desember (#120). Hovedbeslutningene etter testen (beslutning 2–5 og 7) er vedtatt 11. desember og står i avsnitt 11. Noen underpunkter og presiseringer (T7 og presiseringene til reserveplanen) er ikke uttrykkelig besvart av Oda
created: 2026-12-01
updated: 2026-12-12
---

# Brukertest (SM-3, Story 3.5)

Dette dokumentet er prosedyren, materialet og resultatet for brukertesten (PRD §8.1, SM-3, EXPERIENCE.md › Brukertest). Testen bruker bare trinn 1 og 2 i PRD §7.1: opplasting, beregning, eksepsjoner, resultattabell, bestillingsforslag og forklaringer.

**Status.** Introduksjonen er godkjent av Sebastian, Idun og Oda (4. desember). Oppgavelappene og rubrikken under er **godkjent av hele gruppen** (PRD §9 nr. 4): Carmen 1. desember, og Oda, Idun og Sebastian 4. desember (#81). De kan skrives ut til prøvetesten. Prøvetesten er gjort 5. desember (avsnitt 10). Brukertesten ble gjennomført 7.–10. desember, og resultatet er oppsummert i avsnitt 11. Forbedringstiltakene etter testen er gjennomført og står der (#107 og #120). Ingen resultater er fylt inn på vegne av en testperson eller en vurderer.

**Tidsplan** (PRD §8.1, sprint change proposal 30. november): beslutningene tas **innen fredag 4. desember**. Prøvetest **lørdag 5. desember**. Brukertest **7.–10. desember**. Rettelser og dokumentasjon 11.–14. desember.

## 1. Beslutninger

Beslutningene for Story 3.5 (introduksjonen, lappene, rubrikken, hvem som gjør prøvetesten, vurderere, testleder, opptak og bygget) står i **én tabell, i del 4 (B1–B11) i `.docs/planning-artifacts/gruppens-avklaringer-2026-12-01.md` (#60)**, med forslag, svar og dato. Dette dokumentet har ingen egen beslutningstabell, så det bare er én kilde. B4 er avgjort 3. desember (en person utenfor gruppen). Inntil videre er det åpnet for at samme person også kan gjøre brukertesten (4. desember, se avsnitt 10). Navn til B6 og B11 trengs innen 3. desember, og resten av del 4 innen 4. desember (PRD §9 nr. 4).

## 2. Testbygget (Story 3.5, AD-17, UX-DR36)

Mål: én fast versjon som alle testpersonene bruker, så testen måler appen og ikke oppsettet. Sjekklisten fylles ut av den som lager bygget.

| # | Krav | Gjort (dato, av hvem) | Merknad |
|---|---|---|---|
| 1 | Branchen `brukertest` er laget fra `main` når **Story 3.2, 3.3 og eventuelle rettelser fra 3.4** er flettet (Carmen, 1. desember). 3.4 er et testdokument og stopper ikke bygget. Forklaringspanelet og hoppene er med | 3.–4. desember, Idun | commit: `37d2d7e` (lik `main` 4. desember). Har 3.1–3.3, rettelsene for NVDA-funnene B11 og B20 fra 3.4 (#65) og logoen (#71). Ikke Epic 4. 3.4-testen (#58) er gjennomført (del A–D), og tilleggskontrollen av del A, den nye NVDA-testen av B11 og B20, og del C og D er gjort på `37d2d7e` |
| 2 | Branchen har en fast adresse på Vercel som ikke endres 7.–10. desember. **Adressen er åpen uten innlogging.** Vercel krever innlogging for forhåndsvisninger av brancher, men ikke for produksjonsadressen, så testbygget trenger et eget Vercel-prosjekt med `brukertest` som produksjonsbranch, eller at beskyttelsen for forhåndsvisninger er slått av. Den som lager bygget, gjør dette sammen med Sebastian | 2. og 4. desember, Oda (for Sebastian) | adresse: https://cosi-mrp-brukertest.vercel.app (eget Vercel-prosjekt `cosi-mrp-brukertest`, produksjonsbranch `brukertest` fra 4. desember, #63) |
| 2b | **Adressen er åpnet i et privat vindu uten innlogging og viser appen** (ingen innloggingsside fra Vercel). Gjøres på akkurat den adressen testpersonene får | 4. desember, Oda og Idun | Oda åpnet adressen i et privat vindu uten innlogging, og appen vises (#63). Idun: adressen svarer 200 uten omdirigering til `vercel.com/sso-api`, og den laster `index-BFPdMJ1r.js` og `index-Cg6MAElD.css`, de samme filene som et lokalt bygg av `37d2d7e` gir. Vite gir filene navn etter innholdet, så adressen viser `37d2d7e` |
| 3 | Prøvetesten 5. desember kjøres på brukertest-adressen. **Én oppdatering er tillatt etter prøvetesten** (rettelser fra den). Fra **7. desember** er branchen **frosset** til 10. desember: ingen flettinger og ingen rettelser, heller ikke «bare en liten tekst». Adressen endres ikke | 5. og 6. desember, Sebastian | Prøvetesten ble kjørt på https://cosi-mrp-brukertest.vercel.app, som lastet `index-BFPdMJ1r.js` (`37d2d7e`). **Den ene oppdateringen er gjort 6. desember:** `brukertest` står på `98fa269`, med #88 (#87, funn 1 i avsnitt 9 og funn 3 i avsnitt 10) og #90 (funn 1 i avsnitt 10), tatt fra `main` (`c2b251a` og `a8c7435`). Lint, bygg, enhetstestene og e2e for Kritiske deler og forklaringspanelet (Chromium og Firefox) var grønne før push. Adressen laster `index-lVZOHCCn.js` og `index-BbMXAubV.css`, de samme filene som et lokalt bygg av `98fa269`. Sebastian kontrollerte adressen i Chrome i 1366 × 630 ved 100 %: linja for Hjul i Kritiske deler viser «… · 9 forslag for denne delen», og hele eksepsjonskortet for Hjul synes i panelet uten rulling. `testeksempel-01.xlsx` er ikke endret (punkt 6). Fra 7. desember er branchen frosset |
| 4 | Bygget viser bare bestillingsplanen (§8.1: trinn 1–2). Produksjonskapasiteten er ikke bygd (Epic 5 er kuttet), og flagget `VITE_KAPASITET` er ikke innført, så vilkåret «er den flettet inn, skjules den» slår aldri til. Radiogruppen «Hva vil du beregne?» **finnes ikke** i bygget (den kommer i Epic 5): kontroller at Ny kjøring ikke viser noe valg | 4. desember, Idun | Ingen radiogruppe på Ny kjøring på adressen |
| 5 | **SM-1 og SM-2 for testeksempel 01 er bekreftet på akkurat den adressen** før første test: Beregn gir 59 bestillingsforslag og 4 kritiske deler (300-003 Hjul, 300-004 Armlene, 300-005 Gassfjær og 300-006 Stolfot). Fasittestene (`tests/fasit/`) er grønne på akkurat den commiten | 4. desember, Idun | På adressen: testeksempel 01 gir 59 bestillingsforslag i alt og 4 kritiske deler (300-003, 300-004, 300-005 og 300-006). `tests/fasit/` på `37d2d7e`: 46/46 grønne. **Sjekket på nytt på `98fa269` (6. desember, Idun):** testeksempel 01 gir 59 bestillingsforslag og 4 kritiske deler på adressen, og `tests/fasit/` er 46/46 grønne |
| 6 | `testeksempel-01.xlsx` som appen deler ut, er **samme fil** som den som ligger på testmaskinen (sammenlignet med sjekksum) | 4.–5. desember, Idun og Sebastian | sjekksum (SHA-256): `1ac6e8db71e54352305acdd5209693efe6ecb6f6932dee7a632379530ba6540a`. Fila adressen deler ut, `public/` og `testdata/` på `37d2d7e` har denne (Idun, 4. desember). Fila på skrivebordet på testmaskinen har samme sjekksum (Sebastian, 5. desember) |
| 7 | Fasiten ligger ikke på testmaskinen | 5. desember, Sebastian | **Delvis.** Fasiten var ikke tilgjengelig under prøvetesten og ligger ikke på skrivebordet, men den finnes i repoet på PC-en (`testdata/`) og ligger dermed på testmaskinen. Det gjelder Sebastians PC. De andre i gruppen må sjekke det samme på sin egen PC før første test, som i punkt 9 |
| 8 | Ingen tredjeparts analyse eller måling er slått på (NFR-4) | 4. desember, Idun. 6. desember, Sebastian | `index.html` på adressen har bare `/visning.js` og `/assets/index-BFPdMJ1r.js`, og CSP-en sier `default-src 'self'` og `connect-src 'self'`. Sjekket på nytt etter oppdateringen 6. desember (`98fa269`): bare `/visning.js`, `/assets/index-lVZOHCCn.js` og `/assets/index-BbMXAubV.css`, og den samme CSP-en |
| 9 | Prøvd i samme nettleser og på samme PC som skal brukes i testen (Chrome eller Edge, maksimert vindu, 100 % zoom) | 5. desember, Sebastian (gjelder bare hans PC) | Edge på Sebastians Lenovo-PC med skjermoppløsning 1920 × 1200 og 125 % skalering i Windows (cirka 1536 × 960 CSS-piksler, over minsteskjermen på 1366 × 768), maksimert vindu og 100 % zoom. Den samme PC-en brukes i hans brukertester. De andre i gruppen bruker egne PC-er, og hver av dem må gjøre dette punktet på sin egen PC før første test |

Tastatur- og skjermlesertesten (Story 3.4, `tilgjengelighetstest.md`) skal være gjort før prøvetesten, og funnene rettet eller ført i `issues.md`.

## 3. Oppsett og prosedyre

**Oppsett per testperson** (EXPERIENCE.md › Brukertest):

1. Samme nettleser for alle (Chrome eller Edge), maksimert vindu og 100 % zoom. **Skjermen er minst 1366 × 768.** Forklaringspanelet blir et ark nederst under 1200 px (D5), og oppgavene er laget for panelet ved siden av tabellen.
2. Et nytt privat vindu per testperson, så ingen lagret kjøring eller introduksjonsside henger igjen. Testpersonen ser da introduksjonssiden først.
3. Bare `testeksempel-01.xlsx` ligger på skrivebordet. Fasiten ligger ikke på maskinen.
4. Testlederen leser introduksjonen ordrett fra et ark (cirka 1 minutt). Den forklarer ikke «kritisk del» eller «eksepsjon».
5. Testpersonen laster selv opp testeksempel 01. Opplastingen tas ikke tid på.
6. **Kontroll før oppgave 1:** Endringer vises ikke i seksjonsmenyen, det står ingen statusmelding i kjøringslinjen, og kjøringslinjen viser «Kontorstol Basic (100-002)» og «Horisont: 10 uker».

**Under oppgavene:**

1. Oppgavene gis én og én på en lapp, som ligger synlig hele oppgaven. De neste lappene holdes skjult til forrige oppgave er besvart og notert (Carmen, 6. desember).
2. **Nullstill før hver lapp:** lukk panelet med «Lukk» (ikke Esc). Story 3.3 er flettet, og Esc lukker nå panelet fra hele resultatsiden (V7), men «Lukk» gjør nullstillingen lik for alle og ikke avhengig av hvor fokus står, sett ukefilteret til «Alle uker», slå av «Vis bare kritiske deler» og rull til toppen av resultatet. Det gjøres likt for alle og er ikke hjelp.
3. **Tidsregel:** klokka starter når testpersonen har lest lappen høyt, og stopper når hun sier at hun har svaret og begynner å si det. Ved 3:00 er oppgaven feilet.
4. **Testlederen** sier bare «Hva ser du etter nå?» og «Fortsett slik du ville gjort selv.» Alt annet regnes som hjelp og noteres.
5. **Notater:** svaret ordrett, veien (tallbokser, seksjonsmeny, rulling, tabell, panel) og tid.
6. Testlederen kan hjelpe med tekniske problemer (for eksempel at siden ikke laster), men aldri med hvordan oppgavene løses.

## 4. Introduksjon (godkjent, leses ordrett)

**Godkjent 3.–4.12** (Sebastian, Idun og Oda), en strammet versjon av Sebastians tekst. Grensen på 3 minutter nevnes ikke i introduksjonen. Teksten låses etter prøvetesten 5.12.

> «Takk for at du stiller opp. Det er appen vi tester, ikke deg, så du kan ikke gjøre noe feil.
>
> Tenk deg at du er Kari. Hun kjøper inn deler til en liten fabrikk som lager kontorstoler. Hun bruker appen COSI - MRP til å finne ut hva hun må bestille, og når. Hun laster opp en Excel-fil som viser hva stolene består av, hva som ligger på lager og hva som skal lages. Så regner appen ut resten.
>
> Først laster du opp filen «testeksempel 01», som ligger på skrivebordet, og trykker Beregn. Deretter får du tre korte oppgaver på hver sin lapp, én om gangen. Les lappen høyt, og si fra når du har svaret.
>
> Si gjerne høyt hva du tenker og ser etter mens du jobber. Jeg kan ikke hjelpe deg med selve oppgavene, bare hvis noe teknisk slutter å virke. Har du noen spørsmål før vi begynner?»

## 5. Oppgavelapper og svar

Svarene er fra `testdata/testeksempel-01-fasit.xlsx`. Lappene skrives ut én per ark, med bare teksten på lappen.

| Oppgave (SM-3) | Tekst på lappen | Riktig svar | Kjente feilsvar som noteres | Flater som skal bære den |
|---|---|---|---|---|
| **1. Finn en kritisk del** | «Finn en kritisk del i planen. Si hvilken del det er.» | Én av 300-003 Hjul, 300-004 Armlene, 300-005 Gassfjær eller 300-006 Stolfot. Svar med bare typen eller antallet er ikke løst | 100-002 Kontorstol Basic og 300-008 Trekk | Tallboksen og Kritiske deler øverst. Merket «Kritisk del» og markøren i tabellen |
| **2. Forklar en eksepsjon med egne ord** | «Appen har markert hjul som kritisk del. Forklar med egne ord hva som er galt, og hva Kari bør gjøre.» (fra 6. desember, funn 2 i avsnitt 10) | Bestilling forsinket i uke 1 for 300-003 Hjul. Løst når både A og B i rubrikken er dekket | «leverandøren er sen», «hjulene er ødelagt» og en forklaring av bruttobehovet alene | Linjen i kritiske deler og forklaringspanelet med eksepsjonen først |
| **3. Les av mengde og frigivelsesuke** | «Appen foreslår å bestille rygger. Finn det første bestillingsforslaget for Rygg (det med tidligst uke). Hvor mange rygger gjelder det? I hvilken uke må Kari sende bestillingen til leverandøren?» | **25 rygger, frigivelsesuke 2** (300-002 Rygg) | Uke 3, som er uka ryggene kommer | Bestillingsforslag med hjelpeteksten om frigivelsesuke. Med «Alle uker» som startvalg er svaret synlig uten å endre filteret |

En oppgave er løst når svaret er riktig **innen 3 minutter**. Målet er at alle testpersonene løser alle oppgavene. Feiler to eller flere testpersoner på samme oppgave, endres teksten eller layouten (SM-3).

## 6. Rubrikk for oppgave 2

- **A, hva som er galt:** Kari er for sent ute med å bestille hjul, så det mangler hjul i uke 1. **A er dekket når testpersonen sier minst én av de to** (at bestillingen er for sen, eller at det mangler hjul i uke 1) **og ikke sier noe feil.** Begge delene trenger ikke med, siden de henger sammen, og kravet skal ikke være strengere enn at en som ikke er fagperson kan klare det. Gruppen har valgt at én er nok (B9 i #60, 4. desember).
- **B, hva hun bør gjøre:** bestille nå, be om raskere levering eller si fra at leveransen blir forsinket. Én av de tre er nok.
- **Oppgave 2 er løst når både A og B er dekket** innen 3 minutter (SM-3).
- **Ikke godkjent:** «leverandøren er sen», «hjulene er ødelagt», og en forklaring av bruttobehovet alene.

**Eksempler for de to vurdererne** (godkjent av gruppen 4. desember):

| | Godkjent | Ikke godkjent |
|---|---|---|
| **A** | «Hjulene skulle vært bestilt før, så det mangler hjul i uke 1.» «Bestillingen kommer for sent, og lageret går tomt i første uke.» «Det blir ikke nok hjul i uke 1.» «Hjulene kommer for sent.» «Hjulene kommer først i uke 2.» | «Leverandøren er sen.» «Hjulene er ødelagt.» «Det er for mange hjul.» «Hjul er en kritisk del» (gjentar bare typen). «Bruttobehovet er 100» (forklarer et tall, ikke hva som er galt) |
| **B** | «Bestille hjul nå.» «Ringe leverandøren og be om raskere levering.» «Si fra til kunden at leveransen blir forsinket.» | «Vente til uke 2.» «Ikke gjøre noe.» «Produsere hjulene selv» (hjul kjøpes inn). «Se på tabellen» |

Er svaret blandet (noe riktig og noe feil), regnes det som ikke godkjent for den delen. Uenighet mellom vurdererne noteres og avgjøres av gruppen.
- Vurderes av **to gruppemedlemmer hver for seg**.

## 7. Notatskjema per testperson (kopieres per person, anonymisert)

| | |
|---|---|
| Testperson-ID (ikke navn) | T__ (P0 for prøvetesten) |
| Dato og tid | |
| Testleder og notatfører | |
| Bakgrunn (innkjøp og planlegging, Excel, fag. Uten navn) | |
| Nettleser, PC og vindu | |
| Samtykke til å delta og til anonymiserte notater gitt (ja/nei) | |
| Kontroll før oppgave 1 gjort (ja/nei) | |

| Oppgave | Tid (min:sek) | Svar ordrett | Vei (tallbokser, seksjonsmeny, rulling, tabell, panel) | Løst / feilet | Feiltype | Hjelp gitt (hva og når) | Vurdering A og B (oppg. 2) |
|---|---|---|---|---|---|---|---|
| 1 | | | | | | | |
| 2 | | | | | | | |
| 3 | | | | | | | |

**Kategorier for «Feiltype»** (bruk koden i skjemaet):

| Kode | Betydning |
|---|---|
| F1 | Fant ikke riktig sted i appen (navigasjon: tallboks, seksjonsmeny, rulling) |
| F2 | Fant stedet, men misforsto teksten eller tallet |
| F3 | Forsto riktig, men leste feil tall eller uke (for eksempel uke 3 i stedet for 2) |
| F4 | Klarte ikke å bruke funksjonen (panel, filter, hopp, ukefilter) |
| F5 | Teknisk feil eller tidsavbrudd, ikke testpersonens skyld |
| F6 | Annet (skriv hva) |

Fritt notat (hva testpersonen sa høyt, hva hun lette etter, hva som forvirret):

## 8. Samtykke og personvern (avgjort 4. desember)

**B7 i #60: ingen opptak** (Carmen: ja 1. desember, Idun: avgjort 4. desember). Det står likt her og i EXPERIENCE.md › Brukertest.

- **Ingen opptak** av skjerm eller lyd. Notatføreren skriver svaret ordrett og veien (tallbokser, seksjonsmeny, rulling, tabell, panel), og vurderingen gjøres fra notatene.
- Testpersonen gir **samtykke til å delta** og til at **notatene brukes anonymisert**. Muntlig samtykke holder. Testlederen leser teksten under ordrett, **før** introduksjonen (avsnitt 4), og notatføreren krysser av i notatskjemaet (avsnitt 7). Sier personen nei, gjøres ingen test, og ingenting noteres.
- I dette dokumentet står testpersonene bare med kode (P0, T1–T8) og en grov bakgrunn, aldri med navn.
- Ingen persondata ligger i repoet. Hvem som har vært testperson, skrives ikke ned noe sted.

### Samtykketekst (leses ordrett av testlederen)

> «Før vi begynner: Vi er en studentgruppe i emnet IBE160 som har laget en app, og vi vil se om den er lett å bruke. Det tar cirka 15 minutter.
>
> Det er frivillig å være med, og du kan stoppe når som helst uten å si hvorfor.
>
> Vi tar ikke opptak av skjermen eller av lyd. En av oss skriver ned hva du svarer og hvordan du finner fram i appen. Notatene har ikke navnet ditt, bare en kode, og vi skriver bare kort om bakgrunnen din, for eksempel om du har jobbet med innkjøp eller Excel. Notatene brukes til å forbedre appen og i rapporten vår, og ingen skal kunne kjenne deg igjen i dem.
>
> Er det greit for deg?»

Svarer personen ja, krysser notatføreren av «ja» i notatskjemaet, og testlederen går videre til introduksjonen.

## 9. Forhåndsprøve av forklaringspanelet (AK 2 i Story 3.5)

Forklaringspanelet prøves på **1–2 personer før prøvetesten**, med de fire kritiske delene i testeksempel 01 (300-003 Hjul, 300-004 Armlene, 300-005 Gassfjær og 300-006 Stolfot). For Kanseller mottak brukes testeksempel 02. Funnene rettes eller føres i `issues.md` **før** prøvetesten. Dette er ikke prøvetesten, og den teller ikke med i SM-3.

**Akseptsjekk for 1366 × 768 ved 100 % zoom** (fylles ut av den som gjør forhåndsprøven):

| Sjekk | OK / funn | Merknad |
|---|---|---|
| Hele meldingen for 300-003 Hjul, Nettobehov uke 1, er synlig i panelet uten å rulle, når panelet åpnes fra kritiske deler | **Funn 1** | Ikke hele det røde eksepsjonskortet synes. Cirka 2 linjer nederst må rulles fram, fordi overskriften i panelet tar mye plass. Skjermen var 1920 × 1080 ved 125 % skalering (cirka 1536 × 864 CSS-piksler). På minimumsskjermen 1366 × 768 ved 100 % er høyden enda mindre |
| Panelet legger seg ikke over tabellen, og cellen med fokus er synlig | OK | |
| Eksepsjonen står øverst for hver av de fire delene | OK | 300-003, 300-004, 300-005 og 300-006 |
| Kanseller mottak (testeksempel 02) viser meldingen med «Hvorfor:» | OK | 300-005 Gassfjær i testeksempel 02 |

| | |
|---|---|
| Dato | 4. desember 2026 |
| Bygg (pushet commit eller adresse) | https://cosi-mrp-brukertest.vercel.app (`brukertest` `37d2d7e`). Microsoft Edge (InPrivate) på en bærbar Windows 11-PC, 1920 × 1080 ved 125 % skalering, maksimert vindu og 100 % zoom |
| Deltaker 1 (ID, bakgrunn uten navn) | D1: Oda, gruppemedlem. Kjenner appen og svarene |
| Deltaker 2 (ID, bakgrunn uten navn), valgfri | Ingen. Oda og Carmen gikk gjennom panelet sammen 3. desember på eldre bygg (`main` `d90a2ad` og `21126c4`), men det ble ikke notert |

| Kritisk del | Deltaker | Åpnet panelet fra (kritiske deler / tabell) | Forklart med egne ord (kort) | Forstått (ja/delvis/nei) | Hva var uklart |
|---|---|---|---|---|---|
| 300-003 Hjul | D1 | Kritiske deler | Ikke notert (forklart uten problemer) | Ja | Ingenting |
| 300-004 Armlene | D1 | Kritiske deler | Ikke notert (forklart uten problemer) | Ja | Ingenting |
| 300-005 Gassfjær | D1 | Kritiske deler | Ikke notert (forklart uten problemer) | Ja | Ingenting |
| 300-006 Stolfot | D1 | Kritiske deler | Ikke notert (forklart uten problemer) | Ja | Ingenting |
| Kanseller mottak (testeksempel 02) | D1 | Kritiske deler (300-005 Gassfjær) | «Mottaket på 50 er det ikke behov for» | Ja | Ingenting |

**Begrensning:** Den eneste deltakeren er et gruppemedlem som kjenner appen og svarene. Akseptsjekken er gyldig, men om forklaringene forstås av en som ikke kjenner appen, prøves først i prøvetesten 5. desember (oppgave 2).

**Funn og hva som rettes før prøvetesten:**

| Nr | Funn | Tekst eller layout | Rettet eller `issues.md` | Ansvarlig |
|---|---|---|---|---|
| 1 | Hele meldingen for 300-003 Hjul synes ikke uten å rulle i panelet. Cirka 2 linjer nederst i det røde eksepsjonskortet er skjult, fordi overskriften tar mye plass (EXPERIENCE.md, linje 187) | Layout | Registrert i GitHub-issue #87 som **bør rettes** (Carmens forslag i #85): «Melding:» synes, men slutten av «Hvorfor:»-teksten krever rulling, og mer må rulles på 1366 × 768. `brukertest` kan ikke endres før prøvetesten, så funnet rettes i den ene oppdateringen etter prøvetesten (før 7. desember, avsnitt 2). Testlederen noterer i prøvetesten om P0 må rulle i panelet, og om det påvirker svaret på oppgave 2. **Rettet** i #88 (flettet til `main` 6. desember, `c2b251a`) og med i oppdateringen av `brukertest` 6. desember (`98fa269`, avsnitt 2 punkt 3). Kontrollert av Sebastian i Chrome i 1366 × 630: hele kortet synes uten rulling. #87 er lukket | Sebastian (satt av Oda 4. desember, siden han er testleder og trolig ser det samme i prøvetesten). Bekreftes i #87 |

## 10. Prøvetesten lørdag 5. desember (teller ikke med i resultatet)

Prøvetesten gjøres med full prosedyre og tidtaking av **en person utenfor gruppen** (avgjort 3. desember, B4 i #60, PRD §8.1). Personen kalles **P0** i notatene, aldri med navn. **Inntil videre er det åpnet for at P0 også kan gjøre brukertesten 7.–10. desember** (Oda, 4. desember). Det betyr ikke at det blir slik, bare at det er mulig. Gruppen er uenig om hvordan prøvetesten skal gjøres, og har lite tid og få folk tilgjengelig, så dette kan bli endret. Gjør P0 brukertesten, er ulempen at P0 har sett oppgavene og kan ha fått vite hva som er riktig svar når brukertesten gjøres. **Godtatt av Idun og Sebastian (4. desember):** testlederen sier ikke til P0 om svarene var riktige etter prøvetesten, og P0 merkes i resultatet (avsnitt 11). Idun godkjente i #77, og Sebastian ga godkjenningen til Oda på Teams. Carmen har ikke svart. Idun ville 4. desember at P0 ikke skulle være med i brukertesten. Formålet er å se at introduksjonen og oppgavene fungerer. Resultatet teller ikke med i SM-3 (PRD §8.1).

| | |
|---|---|
| Dato | 5. desember 2026 kl. 12:30 |
| Hvem løste oppgavene | P0 (person utenfor gruppen). Ingen erfaring med innkjøp, middels i Excel, litt praktisk logistikk fra helsefag |
| Testleder | Sebastian (avgjort 4. desember på Teams, B6 i #60), også notatfører |
| Bygg (commit og adresse) | https://cosi-mrp-brukertest.vercel.app (`brukertest` `37d2d7e`) |
| Nettleser, PC og vindu | Edge på en Lenovo-PC med skjermoppløsning 1920 × 1200 og 125 % skalering i Windows, maksimert vindu og 100 % zoom |
| Samtykke og kontroll før oppgave 1 | Samtykke: ja. Kontrollen før oppgave 1 ble gjort |
| Vurdering av oppgave 2 | Bare Sebastian vurderte. Rubrikken krever to vurderere (avsnitt 6), men prøvetesten teller ikke med i SM-3 |

| Oppgave | Tid | Løst / feilet | Svar ordrett | Veien | Hva forvirret |
|---|---|---|---|---|---|
| 1 | 0:03 | Løst, ingen hjelp | «Det mest kritiske er hjul» | Rullet ikke. Gikk rett til Kritiske deler og leste derfra. Sa «mest kritisk» fordi Hjul er rødt og står øverst i listen | Ingenting |
| 2 | 2:03 | Løst, ingen hjelp. A og B godkjent (Sebastian) | «Det som er galt er at den kalkulerer at det er −20 på hjul i uke 1. Bør bestille nå og ikke i uke 1. Bestill før uke 1» | Rullet litt opp og ned. Kom fram til at eksepsjon må bety at noe er galt, og åpnet forklaringen for Hjul i Kritiske deler. Leste nettobehovet under «Hvorfor:» ordrett. Måtte rulle i forklaringspanelet (#87), men det så ikke ut til å være et problem | Ordet «eksepsjon» i lappen |
| 3 | 0:58 | Løst, ingen hjelp | «Kari må bestille 25 rygger i uke 2» | Sa først at det ikke var noe å finne i Kritiske deler. Var innom Bestillingsforslag, rullet ned til resultattabellen og så en stund på Rygg. Gikk tilbake til Bestillingsforslag, valgte uke 1 i ukefilteret (ingen rygg), så uke 2, og fant Rygg med 25 | Lette først i Kritiske deler og resultattabellen |

**Funn fra prøvetesten og hva som rettes før testuka** (endringer i tekst eller layout rettes eller føres i `issues.md` før 7. desember):

| Nr | Funn | Tekst eller layout | Rettet eller `issues.md` | Ansvarlig |
|---|---|---|---|---|
| 1 | P0 forsto ikke «… forslag i alt» under delene i Kritiske deler («Første bestillingsforslag: … · 9 forslag i alt»). P0 fant ikke hvor de 9 forslagene vises | Tekst | Rettes i appen: «9 forslag i alt» blir «9 forslag for denne delen», siden tallet bare gjelder delen på linja og kan forveksles med tallboksen «Bestillingsforslag i alt» (Odas forslag, godkjent av Sebastian 6. desember, #89). Rettelsen er #90 (flettet til `main` 6. desember, `a8c7435`), og den er med i den ene oppdateringen av `brukertest` 6. desember (`98fa269`, avsnitt 2 punkt 3). Kontrollert på adressen av Sebastian. At P0 ikke fant hvor de 9 forslagene vises, løses ikke av teksten og står åpent, fordi en lenke ikke passer rett før frysen | Sebastian (#90), godkjent av Oda |
| 2 | P0 forsto ikke ordet «eksepsjon» i lappen til oppgave 2, men kom fram til at det betyr at noe er galt, og løste oppgaven | Tekst (lappen) | Rettes på lappen, ikke i appen. Ny tekst på lappen til oppgave 2: «Appen har markert hjul som kritisk del. Forklar med egne ord hva som er galt, og hva Kari bør gjøre.» (Odas forslag). Lappene er godkjent av hele gruppen (PRD §9 nr. 4), så endringen trenger alle fire: godkjent av Oda, Sebastian, Carmen og Idun 6. desember (#89). P0 fikk den opprinnelige teksten. **Rettet 6. desember:** lappen i avsnitt 5 og i EXPERIENCE.md › Brukertest har den nye teksten, og avsnitt 3 sier at de neste lappene holdes skjult til forrige oppgave er besvart og notert (Carmen). Lapp 2 skrives ut på nytt før første test | Oda (forslaget), Sebastian (dokumentene og utskriften) |
| 3 | P0 måtte rulle i forklaringspanelet for Hjul, slik funn 1 i avsnitt 9 sier. Det så ikke ut til å påvirke svaret på oppgave 2 | Layout | Rettet i den ene oppdateringen 6. desember som planlagt (#87): #88, godkjent av Oda for UX, flettet til `main` (`c2b251a`) og med på `brukertest` (`98fa269`, avsnitt 2 punkt 3). Kontrollert av Sebastian i Chrome i 1366 × 630 | Sebastian |

Kjente punkter å se etter i prøvetesten (fra tidligere stories):
- Ordlyden i forklaringene utenfor EXPERIENCE.md er utkast. Odas to funn fra Story 3.1 er rettet 4. desember: «høyere enn −20» er byttet med «Uten dem blir lageret −20 i uke 1.», og delnavnet har liten forbokstav midt i setningen («mangler det 50 hjul»). Se om ordlyden ellers er forståelig.
- Åpne designbeslutninger #4 (endelig ordlyd i meldingene, FR-13) og #5 (diskret tegn i cellen for fremskyndet mottak og forfalt frigivelse) prøves her.
- Forhåndsprøven av forklaringspanelet (avsnitt 9) skal være gjort og funnene rettet før prøvetesten.
- D1, D5 og G1 er avgjort 1. desember i #60, og #56 og #57 er flettet. K2/V1, V2, V7 og V10 står i #60 som «meldt av Idun» til Oda har bekreftet dem skriftlig. Ingen av dem ligger på oppgaveveien, så de var ikke krav før prøvetesten.

## 11. Resultat fra brukertesten 7.–10. desember

Resultatet fra brukertesten 7.–10. desember. Testpersonene står anonymisert. PRD §8.1 sier 4–8 testpersoner (hvert gruppemedlem rekrutterer 1–2), så bruk bare radene som trengs. Gjør personen fra prøvetesten (P0) også brukertesten, skrives «gjorde prøvetesten 5.12» i merknaden, så resultatet kan leses med og uten P0.

| Testperson | Oppgave 1 | Oppgave 2 | Oppgave 3 | Merknad |
|---|---|---|---|---|
| T1 | Løst (1 min) | Løst (2,5 min) | Løst (1 min) | 7. desember. Oppgave 2 er vurdert av to (Idun og Oda) |
| T2 | Løst (1,5 min) | Løst (2:59) | Feilet (3 min) | 8. desember. Oppgave 2 er vurdert av tre: Sebastian og Carmen mener at A og B er dekket, mens Idun (testleder) ikke godkjente, fordi svaret kom fra ordlyden i oppgaven og ikke fra appen. Svaret kom innen tidsgrensen. **Avgjort 11. desember: løst** (tre mot en: Sebastian, Carmen og Oda mener at oppgaven er løst, Idun godtar avgjørelsen, men er uenig og mener at den er feilet, se beslutningen under notatene fra T2) |
| T3 | Løst (0:10) | Løst (0:36) | Løst (0:39) | 7. desember. Gjorde prøvetesten 5.12 (P0). Oppgave 2 er vurdert av to (Sebastian og Oda) |
| T4 | Løst (0:13) | Løst (1:06) | Feilet (1:29) | 7. desember. Oppgave 2 er vurdert av to (Sebastian og Oda) |
| T5 | Løst (0:11) | Løst (1:13) | Løst (2:15) | 7. desember. Oppgave 2 er vurdert av to (Oda og Carmen) |
| T6 | Løst (0:05) | Løst (ca. 0:30) | Løst (ca. 0:30) | 10. desember. Et medlem av prosjektgruppen som kjente appen, oppgavene, fasiten og rubrikken på forhånd. **Holdes utenfor SM-3 og statistikken** (løsningsrate og tider), avgjort av hele gruppen 11. desember (#109). Oppgave 2 er vurdert av to (Oda og Sebastian) |
| T7 | Løst (0:08) | Feilet (3:00) | Feilet (2:58) | 8. desember. Oppgave 2 er vurdert av to (Oda og Sebastian) |

### Notater fra T1

| | |
|---|---|
| Dato og tid | 7. desember 2026 kl. 11:45 |
| Testleder og notatfører | Idun |
| Bakgrunn | Kjemi- og prosessoperatør |
| Nettleser, PC og vindu | Chrome på Windows, privat vindu |
| Samtykke og kontroll før oppgave 1 | Samtykke: ja. Kontrollen før oppgave 1 ble gjort |

| Oppgave | Tid | Løst / feilet | Svar (notert) | Veien | Vurdering |
|---|---|---|---|---|---|
| 1 | 1 min | Løst | «Hjul, Armlene, Gassfjærer og Stolfot» | Leste på første del under «Kritiske deler» | |
| 2 | 2,5 min | Løst | Bestilling forsinket i uke 1 for hjul. Nevner at det er bestilt for seint, at lageret ikke har mottatt i tide, og at Kari må be om raskere levering | Leste under «Alle uker» i tabellen | Godkjent (Idun og Oda) |
| 3 | 1 min | Løst | «25 rygger, fra uke 2» | Leste under «Alle uker» i tabellen | |

Ingen feiltype (alle oppgavene ble løst), og ingen hjelp er notert.

**Hva testpersonen sa og hva som forvirret:**
- Brukte litt tid på å forstå innlastingen, siden første del sier at man skal laste ned.
- Ble usikker på punkt 3, «Velg hva du vil beregne, og beregn», etter at filen var lastet opp. Det er ikke noe å velge, så testpersonen trykket bare Beregn.
- Syntes det var litt misvisende med «Bestilling forsinket» i bestillingsforslaget, og at «Kritisk del» ikke virket godt nok fremhevet.

### Notater fra T2

| | |
|---|---|
| Dato og tid | 8. desember 2026 kl. 18:30 |
| Testleder og notatfører | Idun |
| Bakgrunn | Daglig leder |
| Nettleser, PC og vindu | Edge på Mac, privat vindu |
| Samtykke og kontroll før oppgave 1 | Samtykke: ja. Kontrollen før oppgave 1 ble gjort |

| Oppgave | Tid | Løst / feilet | Svar (notert) | Veien | Feiltype | Vurdering |
|---|---|---|---|---|---|---|
| 1 | 1,5 min | Løst | «Hjul, Armlene, Gassfjær eller Stolfot.» | Fant hvor man skulle se det | | |
| 2 | 2:59 | Løst (avgjort av gruppen 11.12) | Bestillingen kommer for sent, skulle vært sendt før. Mye tekst som skrives igjen. Si ifra at alle ikke får varene sine | Svarte ut fra ordlyden i oppgaven, ikke ved å finne det ut i appen |  | A og B godkjent (Sebastian og Carmen). Ikke godkjent (Idun): svaret er ikke funnet i appen. Rubrikken i avsnitt 6 vurderer bare innholdet i svaret. Uenigheten ble avgjort av gruppen 11.12: løst, tre mot en. Idun godtar avgjørelsen, men er uenig (se under) |
| 3 | 3 min | Feilet | Ikke noe svar | Leste i resultattabellen og gikk ikke tilbake til Kritiske deler på «første side», så fant ikke svaret | F1 | |

**Beslutning om oppgave 2 (11. desember):** Oppgave 2 for T2 regnes som **løst**. Sebastian, Carmen og Oda mener at oppgaven er løst. **Idun godtar avgjørelsen, men er uenig.** Hun mener fortsatt at oppgaven er feilet, fordi testpersonen ikke sa det som skal til for å få den godkjent, og ba om at uenigheten presiseres her. Det skrev hun til Oda på Teams 11. desember. Standpunktene er bekreftet skriftlig i kommentarene i #105 og #112 og på Teams 11. desember. Begrunnelsen er at begge delene i rubrikken (A og B, avsnitt 6) er dekket, noe Idun skrev i #105 10. desember, og at svaret kom innen tidsgrensen (2:59). Rubrikken ble godkjent av hele gruppen 4. desember og vurderer bare innholdet i svaret, ikke hvordan det ble funnet.

**Metodisk svakhet (Iduns innvending):** Testpersonen svarte ut fra ordlyden i oppgaven og fant ikke svaret ved å bruke appen. Rubrikken fanger ikke opp det. Resultatet for oppgave 2 viser derfor at svaret var riktig, men ikke sikkert at appen gjorde det mulig å finne det. F1, som Idun satte, er tatt bort fordi oppgaven regnes som løst, slik Idun skrev i #105.

Ingen hjelp er notert.

**Hva testpersonen sa og hva som forvirret:**
- Det kommer ikke godt nok fram at filen er lastet opp, siden det fortsatt er mulig å laste opp. Det var krevende.
- Mye tekst på første side, så det er vanskelig å få oversikt. Spurte om «Bestillingen skulle vært sendt før uke 1» trenger å stå.
- Setningen under bestillingsforslag, «Varene kommer ledetiden senere», er rar.
- Forsto ikke utregningene for hjul (50, 30 og 80).
- For mange forkortninger man ikke skjønner, og dårlig norsk.

### Notater fra T3

T3 er samme person som P0 i prøvetesten (avsnitt 10). P0 har sett oppgavene før, så tidene kan ikke sammenlignes direkte med de andre. Resultatet kan leses med og uten T3. Lapp 2 hadde den nye teksten (funn 2 i avsnitt 10), og P0 fikk den opprinnelige i prøvetesten.

| | |
|---|---|
| Dato og tid | 7. desember 2026 kl. 13:30 |
| Testleder og notatfører | Sebastian |
| Bakgrunn | Som P0 (avsnitt 10): ingen erfaring med innkjøp, middels i Excel, litt praktisk logistikk fra helsefag |
| Nettleser, PC og vindu | Edge på samme PC som i prøvetesten (avsnitt 10): Lenovo med 1920 × 1200 og 125 % skalering i Windows, maksimert vindu og 100 % zoom |
| Samtykke og kontroll før oppgave 1 | Samtykke: ja. Kontrollen før oppgave 1 ble gjort |

| Oppgave | Tid | Løst / feilet | Svar ordrett | Veien | Vurdering |
|---|---|---|---|---|---|
| 1 | 0:10 | Løst | «Jeg ser på "Kritiske deler", det er flere kritiske deler, men jeg velger å si hjul siden den er markert rødt og står øverst» | Så rett på Kritiske deler | |
| 2 | 0:36 | Løst | «Lageret for hjul blir tomt i uke 1, Kari bør bestille hjul nå» | Trykket på Hjul i Kritiske deler, leste forklaringspanelet og formulerte svaret derfra | A og B godkjent (Sebastian og Oda) |
| 3 | 0:39 | Løst | «Kari må bestille 25 rygger i uke 2» | Brukte bare Bestillingsforslag. Gikk gjennom ukene i ukefilteret til Rygg kom opp første gang, og leste av linja for Rygg | |

Ingen feiltype (alle oppgavene ble løst), og ingen hjelp er gitt.

**Hva som forvirret, og forslag** (notert av Sebastian). Branchen `brukertest` er frosset til 10. desember, så forslagene vurderes av gruppen etter testuka:
1. «9 forslag for denne delen» i Kritiske deler bør bli «Totalt 9 bestillingsforslag».
2. Ny kjøring, punkt 3 (Beregn): så lenge det ikke finnes flere beregninger å velge mellom, trengs ingen tekst i boksen. Forslag: fjern teksten, og gjør knappen Beregn større og plasser den midt i boksen (samme punkt som T1 ble usikker på).
3. Navnet «Kritiske deler» forvirret noe. Seksjonen forklarer at delene der er kritiske, men det hadde sett mer riktig ut å kalle den «Avvik».
4. «Bestilling forsinket» og «Mottak forsinket» er vanskelige å skille fra hverandre. Det som skiller dem, er forklaringen av hva som er galt, og den bør beholdes. Forslag: bruk samlebetegnelsen «Kritiske avvik» for de to, og la forklaringen vise forskjellen (T1 syntes også «Bestilling forsinket» var litt misvisende).

### Notater fra T4

T4 hadde ikke sett appen eller oppgavene før. Lapp 2 hadde den nye teksten (funn 2 i avsnitt 10), som for T1 og T3.

| | |
|---|---|
| Dato og tid | 7. desember 2026 kl. 18:00 |
| Testleder og notatfører | Sebastian |
| Bakgrunn | Lærer. Ingen kunnskap om fagstoffet, Excel, innkjøp eller planlegging |
| Nettleser, PC og vindu | Edge på samme PC og med samme vindu som for T3 (avsnitt 10): Lenovo med 1920 × 1200 og 125 % skalering i Windows, maksimert vindu og 100 % zoom |
| Samtykke og kontroll før oppgave 1 | Samtykke: ja. Kontrollen før oppgave 1 ble gjort |

| Oppgave | Tid | Løst / feilet | Svar (notert) | Veien | Vurdering |
|---|---|---|---|---|---|
| 1 | 0:13 | Løst | «Armlene» | Så på Kritiske deler, trykket på Armlene og svarte | |
| 2 | 1:06 | Løst | Bestilling forsinket. Kari må sende bestillingen, bestille nå, så fort som mulig, og be om raskere levering | Trykket på Hjul i Kritiske deler og leste forklaringspanelet. Svarte først på hva som er galt, og rullet så opp og ned i panelet før svaret på hva Kari bør gjøre kom | A og B godkjent (Sebastian og Oda) |
| 3 | 1:29 | Feilet (F2, endret fra F1 11.12, se under) | «20 rygger i uke 1» | Så litt på Kritiske deler og gikk så til Bestillingsforslag. Der så hun rett på uke 2 og 25 rygger, men gikk videre til resultattabellen. Valgte 20 rygger i uke 1 fordi det står «Bruttobehov» der. Hun var ikke sikker på hva bruttobehov betyr, utover at det er det totale behovet | |

Feiltype på oppgave 3: F1 (satt av testlederen, endret til F2 av gruppen 11. desember, se under). Ingen hjelp er gitt på noen av oppgavene.

**Feiltypen endret til F2 (11. desember):** Hele gruppen besluttet å endre feiltypen for T4 på oppgave 3 fra F1 til F2 (beslutning 3 i `sprint-change-proposal-2026-12-11.md`, #114). Begrunnelse: Testpersonen fant tallet i Bestillingsforslag og valgte en rad i resultattabellen, men misforsto hvilken rad som gjaldt. Det passer med F2 (fant stedet, men misforsto teksten eller tallet). Oda tok det opp, og Sebastian, som var testleder, er enig og har ikke noe å legge til utover notatet. Testnotatet over er ikke endret.

**Hva som forvirret** (notert av Sebastian): på oppgave 3 så testpersonen 25 rygger i uke 2 i Bestillingsforslag, men gikk videre til resultattabellen og svarte ut fra raden «Bruttobehov». Hun var ikke sikker på hva bruttobehov betyr, utover at det er det totale behovet.

**Forslag.** Branchen `brukertest` er frosset til 10. desember, så forslaget vurderes av gruppen etter testuka:
1. «Uke» bør stå på samme linje som uketallene i resultattabellen.

### Notater fra T5

T5 hadde ikke gjort prøvetesten. Lapp 2 hadde den nye teksten (funn 2 i avsnitt 10), som for T1, T3 og T4.

| | |
|---|---|
| Dato og tid | 7. desember 2026 kl. 20:30 |
| Testleder og notatfører | Oda |
| Bakgrunn | Logistikkplanlegger |
| Nettleser, PC og vindu | Chrome på Windows 11, 1920 × 1080 med 125 % skalering (endret fra 150 %, fordi 150 % gir cirka 1280 × 720 CSS-piksler, under minsteskjermen på 1366 × 768), maksimert vindu og 100 % zoom |
| Samtykke og kontroll før oppgave 1 | Samtykke: ja. Kontrollen før oppgave 1 ble gjort |

| Oppgave | Tid | Løst / feilet | Svar ordrett | Veien | Vurdering |
|---|---|---|---|---|---|
| 1 | 0:11 | Løst | «Det er 4 kritiske deler. De er hjul, armlene, gassfjær og stolfot, hvor hjul er mest kritisk» | Fant delene i Kritiske deler | Godkjent (Oda) |
| 2 | 1:13 | Løst | «Hva som er galt? Da ser jeg på forklaring. 50 hjul før uke 1 og leveransen er forsinket. Det skulle vært bestilt før uke 1, burde vært bestilt en stund tilbake virker det som.» Brukte så tid på å finne ut hva Kari burde gjøre: «Hun må bestille hjul nå, og be om raskere levering» | Åpnet forklaringspanelet og leste derfra | A og B godkjent (Oda og Carmen) |
| 3 | 2:15 | Løst | «Oi, hvor er ryggene. Der er rygg.» «Første uke er 2, det gjelder 25 rygger.» Bladde så ned til resultattabellen: «Det må sendes i uke 2 for 25 stk» | Fant Rygg i Bestillingsforslag og leste av uke 2 og 25 der. Bladde deretter ned til resultattabellen og bekreftet svaret | Godkjent (Oda) |

Ingen feiltype (alle oppgavene ble løst), og ingen hjelp er gitt.

**Hva som forvirret, og innspill til rapporten** (notert av Oda). Branchen `brukertest` er frosset til 10. desember, så innspillene vurderes av gruppen etter testuka:
1. Ukenummeret i resultattabellen oppleves som utydelig (T4 hadde et lignende forslag).
2. «Ordrefrigivelse» skapte noe usikkerhet for en som ikke jobber med innkjøp.

### Notater fra T6

T6 er et medlem av prosjektgruppen, ikke en testperson rekruttert slik PRD §8.1 sier. T6 kjente appen, oppgavelappene, fasiten og rubrikken på forhånd (lappene og rubrikken ble godkjent av hele gruppen 4. desember), så testen er ikke blind. Den ble gjort som en intern gjennomkjøring og **holdes utenfor SM-3 og statistikken** (løsningsrate og tider). Det avgjorde hele gruppen 11. desember (#109). T6 står her som en intern brukertest. Lapp 2 hadde den nye teksten (funn 2 i avsnitt 10), som for T1, T3, T4 og T5.

| | |
|---|---|
| Dato og tid | 10. desember 2026, ca. kl. 13:20–13:35 |
| Testleder og notatfører | Ingen fra gruppen. Claude Code leste introduksjonen (avsnitt 4) ordrett og ga lappene én om gangen i en chat, etter avsnitt 3. T6 skrev svarene selv og tok tiden selv |
| Bakgrunn | Medlem av prosjektgruppen. Kjente appen, oppgavene, fasiten og rubrikken |
| Nettleser, PC og vindu | Chrome på MacBook, privat vindu. Skjermoppløsning og zoom er ikke bekreftet (avsnitt 3 krever minst 1366 × 768 og 100 % zoom) |
| Samtykke og kontroll før oppgave 1 | Samtykke: ikke aktuelt (medlem av prosjektgruppen). Kontrollen før oppgave 1 ble gjort |

| Oppgave | Tid | Løst / feilet | Svar ordrett (skrevet av T6) | Veien | Vurdering |
|---|---|---|---|---|---|
| 1 | 0:05 | Løst | «hjul» | Trykket på Kritiske deler i seksjonsmenyen, som førte rett ned til de fire kritiske delene | |
| 2 | ca. 0:30 | Løst | «bestillingen er forsinket da den skulle vært sendt før uke 1. Den disponible beholdningen er i negativ beholdning som vil si at det finnes ett større behov enn de har varer til. Kari må da bestille hjul nå og prøve å avklare raskere levering» | Trykket på Hjul i Kritiske deler og leste forklaringspanelet | Godkjent (Oda og Sebastian). A er dekket: «bestillingen er forsinket da den skulle vært sendt før uke 1». B er dekket: «bestille hjul nå» og «avklare raskere levering». Ingenting i svaret er feil. Sebastian var verken testperson eller testleder for T6 (B5). B6 sier at Sebastian ikke kan være en av de to som vurderer oppgave 2, og B6 er ikke formelt endret |
| 3 | ca. 0:30 | Løst | «rygg som er i frigivelseuke 2 der det skal bestilles inn 25 stk» | Trykket på Bestillingsforslag i seksjonsmenyen, som førte rett ned til lista med alle ukene, og fant Rygg der | |

Ingen hjelp er gitt. Ingen feiltype, siden alle oppgavene ble løst.

**Avvik fra prosedyren:**
1. Ingen testleder eller notatfører fra gruppen. «Løst» på oppgave 1 og 3 er satt ut fra fasiten i avsnitt 5, ikke av en testleder.
2. Svarene ble skrevet i chatten, ikke sagt høyt, og T6 tenkte ikke høyt.
3. Tiden ble tatt av T6 med stoppeklokke, men noen av tidene er avrundet («ca.»).
4. Lappene ble gitt i chatten, ikke på papir.
5. Nullstillingen før hver lapp ble gjort av T6 selv, uten at noen kontrollerte den.
6. Skjermoppløsning og zoom er ikke bekreftet (se over).

**Hva som forvirret:** ingen konkrete observasjoner er notert.

### Notater fra T7

| | |
|---|---|
| Dato og tid | 8. desember 2026 ca. kl. 13:00 |
| Testleder og notatfører | Oda |
| Bakgrunn | Logistikk og innkjøp, tidligere erfaring med SAP |
| Nettleser, PC og vindu | Chrome på ASUS (Windows), 1920 × 1200 med 125 % skalering og 100 % zoom (zoom lagt inn 12.12 av Oda, testleder) |
| Samtykke og kontroll før oppgave 1 | Samtykke: ja, gitt før oppgavene. Kontrollen før oppgave 1 ble gjort |

| Oppgave | Tid | Løst / feilet | Svar (notert) | Veien | Feiltype | Vurdering |
|---|---|---|---|---|---|---|
| 1 | 0:08 | Løst | «Det er hjul» | Bladde ned og så på «Kritiske deler» | | |
| 2 | 3:00 | Feilet | «Behovet er større enn det som er på lageret, hun må jo bare bestille 20 til da.» Avsluttet med «Jeg vet ikke om jeg skjønte forklaringen» | Klikket på «Se forklaring» etter ca. 40 sekunder og leste i forklaringspanelet | F2 | Ikke godkjent (Oda og Sebastian). A er ikke dekket: svaret sier ikke at bestillingen er for sen eller at det mangler hjul i uke 1, men forklarer en mengdeforskjell (nær «en forklaring av bruttobehovet alene»). B er bare delvis dekket: «bestille 20 til» handler om mengde, ikke om å bestille nå eller be om raskere levering |
| 3 | 2:58 | Feilet | Sa først «Hun må bestille i uke 2, 25 stk», men endret svaret til «Sende bestilling i uke 1 da» rett før tiden var ute | Bladde mellom «Bestillingsforslag» og resultattabellen | F2 | Det endelige svaret (uke 1) er feil. Mengden (25) var riktig |

Ingen hjelp er notert. Testpersonen hadde ikke gjort prøvetesten 5.12.

**Hva testpersonen sa og hva som forvirret:**
- Leste ikke «Før kjøring» og veiledningen før oppgavene. Sa selv etter testen at det hadde vært lettere å forstå hva man skulle se etter hvis hun hadde fått bla litt først.
- Var usikker på om hun forsto forklaringen i oppgave 2.
- Gikk fra riktig frigivelsesuke (uke 2) til uke 1 i oppgave 3 rett før tiden var ute.

**Per oppgave:** antall løst av antall testpersoner, tid for dem som løste oppgaven (laveste, høyeste og median) og feiltyper. T6 er ikke med (#109). T3 gjorde også prøvetesten, så resultatet står både med og uten T3.

| Oppgave | Løst | Tid for løste (laveste–høyeste, median) | Vanligste feiltype |
|---|---|---|---|
| 1 | 6 av 6 (uten T3: 5 av 5) | 0:08–1:30, median 0:12 (uten T3: 0:08–1:30, median 0:13) | Ingen |
| 2 | 5 av 6 (uten T3: 4 av 5) | 0:36–2:59, median 1:13 (uten T3: 1:06–2:59, median 1:52) | F2 (T7). T2 har ingen feiltype på oppgave 2 (#112) |
| 3 | 3 av 6 (uten T3: 2 av 5) | 0:39–2:15, median 1:00 (uten T3: 1:00–2:15, median 1:38) | F1 (T2) og F2 (T4 og T7). T4 er endret fra F1 til F2 (11.12). T4 og T7 gikk fra Bestillingsforslag til resultattabellen og svarte med uke 1 |

T1 og T2 har avrundede tider i notatene («1 min», «1,5 min» og «2,5 min»). De er regnet som 1:00, 1:30 og 2:30. Uten T3 er medianen 1:51,5 for oppgave 2 og 1:37,5 for oppgave 3, rundet opp til 1:52 og 1:38. Medianen for oppgave 3 uten T3 bygger på bare to tider.

**Brukertesten:** gjennomført 7.–10. desember med sju testpersoner. Seks telles i SM-3 (T1–T5 og T7). T6 er holdt utenfor (#109).

**SM-3, testresultat:** Målet om at alle testpersonene løser alle oppgavene, er ikke nådd. Tre testpersoner (T2, T4 og T7) løste ikke oppgave 3, og én testperson (T7) løste ikke oppgave 2. Resultatet gjelder appen slik den var i testuka, og endres ikke av forbedringene etterpå.

**SM-3, krav om endring:** Oppgave 3 når grensen i SM-3 (to eller flere feilet), så SM-3 krever at teksten eller layouten endres. Kravet er oppfylt: endringene i resultattabellen ble flettet til `main` 12. desember (#120). Oppgave 2 er under grensen etter gruppens vurdering av T2, så SM-3 krever ingen endring der (se de metodiske forholdene under).

**Forbedringstiltak:** Fire endringer er gjort etter testen (nr. 1–4 i tabellen under). Endringene i resultattabellen for oppgave 3 er **gjennomført**: «Uke» i hjørnet på samme linje som uketallene, og en hjelpetekst over tabellen (`sprint-change-proposal-2026-12-11.md`, forslag 1 og 2, #120, flettet 12. desember). Ingen av endringene er testet på nye testpersoner, så effekten av dem er ikke bekreftet (beslutning 4).

**Reserveplanen** (godkjent av hele gruppen 11. desember, beslutning 5 i `sprint-change-proposal-2026-12-11.md`, #114): Er endringene for oppgave 3 ikke flettet mandag 14. desember kl. 12, leveres appen uten dem, og tiltakene står som planlagt, ikke gjennomført. Da er kravet om endring i SM-3 ikke oppfylt. **Reserveplanen ble ikke tatt i bruk**, fordi #120 ble flettet 12. desember. Carmen har foreslått presiseringer: gjennomgang, visuell kontroll, automatiske tester og NVDA-kontroll skal være gjort før fletting, en kritisk feil som ikke kan rettes forsvarlig før innleveringen, fører til reversering, og gruppen avgjør om reserveplanen tas i bruk. Sebastian og Idun støtter presiseringene, men Oda har ikke svart på dem ennå.

**Endringer testen førte til** (tekst, layout eller rutiner, med dato og hvem):

| Nr | Hva ble endret | Begrunnelse (hvilken oppgave og hvilket funn) | Dato | Ansvarlig |
|---|---|---|---|---|
| 1 | Kort 3 på Ny kjøring: «Velg hva du vil beregne, og beregn» → «Beregn» (#107) | T1: det er ikke noe å velge | 10.12 | Idun |
| 2 | Hjelpeteksten over Bestillingsforslag: «Varene kommer ledetiden senere.» → «Varene kommer når ledetiden er gått.» (#107) | T2: rar setning | 10.12 | Idun |
| 3 | Resultattabellen: hjørnet over delens felt og radnavnene viser «Uke» på samme linje som uketallene. Ordet er skjult for skjermleseren, som fortsatt leser «Uke 1» … fra hver ukeoverskrift (#120, forslag 1) | Oppgave 3: T2, T4 og T7 feilet. T4 og T5: ukene er utydelige i resultattabellen | 12.12 | Sebastian (gjennomgått av Oda) |
| 4 | Hjelpetekst over resultattabellen: «**Planlagte ordrefrigivelser** viser hvor mye du må bestille eller sette i produksjon, og i hvilken uke, som i Bestillingsforslag. **Planlagte ordremottak** viser når varene fra forslagene kommer. **Bruttobehov** viser det som trengs i uka, før lager og planlagte mottak trekkes fra.» Den er knyttet til tabellen med `aria-describedby`, og tabellområdet er 50 px lavere for å gi plass (#120, forslag 2) | Oppgave 3: T4 svarte ut fra raden Bruttobehov, og T4 og T7 gikk fra Bestillingsforslag til resultattabellen og svarte med uke 1. T5: «ordrefrigivelse» skaper usikkerhet | 12.12 | Sebastian (gjennomgått av Oda) |

Endringene før testuka står i avsnitt 9 og 10 og gjentas ikke her.

**Det rapporten bør nevne:** brukertesten ble flyttet fra 2.–7. desember til 7.–10. desember (kuttmøtet 30. november), og det er fire dager igjen til rettelser etter siste test (11.–14. desember), ikke åtte (sprint change proposal 30. november).

Metodiske forhold:

- T3 gjorde også prøvetesten (P0), så resultatet er oppgitt med og uten T3.
- T6 er holdt utenfor SM-3 og statistikken (avgjort av hele gruppen 11. desember, #109).
- Idun vurderte at T2s svar på oppgave 2 kom fra ordlyden i oppgaven fremfor informasjonen i appen. Gruppen avgjorde oppgaven som løst, tre mot én (#112). Idun godtar avgjørelsen, men mener fortsatt at oppgaven er feilet (#114, 11. desember). Med Iduns vurdering ville to ha feilet oppgave 2, og den ville da også ha nådd grensen i SM-3.
- **Testlederen som vurderer (B5 og B6):** B5 foreslår at de to som vurderer oppgave 2, ikke skal ha vært testleder. Bare Carmen har svart på B5 (1. desember), og den ble aldri vedtatt. B6 ble avgjort 4. desember for prøvetesten (#84: «Sebastian er testleder i prøvetesten») og sier at Sebastian er testleder og ikke kan vurdere oppgave 2. B6 ble ikke oppdatert da testlederrollen i den ordinære brukertesten ble fordelt mellom Idun, Sebastian og Oda. I alle seks testene var testlederen en av vurdererne: Idun for T1 og T2, Sebastian for T3 og T4, og Oda for T5 og T7. Hele gruppen besluttet 11. desember at de opprinnelige vurderingene av oppgave 2 står, og at oppgaven ikke vurderes på nytt (beslutning 2 i `sprint-change-proposal-2026-12-11.md`, #114). At testlederen var en av vurdererne, er en metodisk begrensning. B5 og B6 har fått en datert merknad i `gruppens-avklaringer-2026-12-01.md`, og vedtaket fra 4. desember er ikke skrevet om.
- Feiltypen for T4 på oppgave 3 ble ført som F1 av testlederen og endret til F2 av hele gruppen 11. desember (beslutning 3 i `sprint-change-proposal-2026-12-11.md`, #114). Begrunnelsen står ved T4. T7 står som F2, slik testlederen førte den. Idun har spurt om T7 heller er F3 (#119), og gruppen beholder F2 med mindre Oda, som var testleder, bekrefter at det var en ren lesefeil. Oda har ikke svart på det (12. desember). T2 beholder F1. Feiltypene påvirker ikke SM-3.
- Veiledningen i appen og «Slik leser du resultatet» var tilgjengelige under testen, men introduksjonen sa ikke at testpersonene kunne bruke dem, og det ble ikke notert systematisk om de gjorde det. T7 leste ikke veiledningen og sa etter testen at det hadde vært lettere å forstå hva hun skulle se etter hvis hun hadde fått bla litt først. Det er derfor usikkert i hvilken grad bruken av veiledningen påvirket testresultatene. Ved en eventuell ny test bør introduksjonen si om veiledningen kan brukes, og notatskjemaet bør registrere om den blir brukt.
- Oppsettet var ikke likt for alle. Testpersonene brukte Chrome eller Edge, slik prosedyren tillot, på Windows (T1, T3, T4, T5 og T7) og Mac (T2). Testlederen var Idun (T1 og T2), Sebastian (T3 og T4) eller Oda (T5 og T7). Skjermoppløsningen er ikke notert for T1 og T2.
- De andre funnene fra testpersonene tas ikke inn i omfanget før innleveringen, og det gjøres ingen flere endringer knyttet til dem (avgjort av hele gruppen 11. desember, beslutning 7 i `sprint-change-proposal-2026-12-11.md`, #114). De omtales som videre arbeid i rapporten og føres i `issues.md`. At en oppgave ble løst, er ikke alene grunn til å avvise et funn.
- Endringene etter brukertesten er ikke testet på nye testpersoner, og det gjøres ingen ny test før innleveringen (avgjort av hele gruppen 11. desember, beslutning 4 i `sprint-change-proposal-2026-12-11.md`, #114). Effekten av endringene er derfor ikke bekreftet. En ny test er anbefalt videre arbeid og bør i så fall dokumenteres for seg, adskilt fra disse resultatene.
