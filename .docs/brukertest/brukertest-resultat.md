---
title: COSI - MRP Brukertest (SM-3): prosedyre, oppgaver og resultat
status: utkast. Introduksjonen, lappene og rubrikken er ikke godkjent av gruppen, og ingen test er gjort
created: 2026-12-01
---

# Brukertest (SM-3, Story 3.5)

Dette dokumentet er prosedyren, materialet og resultatet for brukertesten (PRD §8.1, SM-3, EXPERIENCE.md › Brukertest). Testen bruker bare trinn 1 og 2 i PRD §7.1: opplasting, beregning, eksepsjoner, resultattabell, bestillingsforslag og forklaringer.

**Status.** Introduksjonen, oppgavelappene og rubrikken under er **forslag** (`[ASSUMPTION]` til gruppen har godkjent dem, PRD §9 nr. 4). Prøvetesten og brukertesten er **ikke gjort**. Alle resultatfeltene er tomme med vilje. Ingen resultater er fylt inn på vegne av en testperson eller en vurderer.

**Tidsplan** (PRD §8.1, sprint change proposal 30.11): beslutningene tas **innen fredag 4.12**. Prøvetest **lørdag 5.12**. Brukertest **7.–10.12**. Rettelser og dokumentasjon 11.–14.12.

## 1. Beslutninger gruppen må ta innen 4.12

| # | Beslutning | Forslag | Besluttet (dato, av hvem) |
|---|---|---|---|
| 1 | Introduksjonen til brukertesten (PRD §9 nr. 4) | Teksten i avsnitt 4 (Sebastians forslag, tilpasset 22.11) | |
| 2 | Oppgavelappene og svarene (avsnitt 5) | Som i avsnitt 5. Svarene er fra `testeksempel-01-fasit.xlsx` | |
| 3 | Rubrikken for oppgave 2 (avsnitt 6) | Som i avsnitt 6 | |
| 4 | Hvem gjør prøvetesten? PRD §8.1 sier et gruppemedlem. Sebastian foreslår en person utenfor gruppen | Følg PRD-en (et gruppemedlem). Velger gruppen en utenfor, må PRD §8.1 rettes | |
| 5 | Hvem vurderer oppgave 2 (to gruppemedlemmer, hver for seg)? | To som ikke var testleder | |
| 6 | Hvem er testleder, og hvem tar tiden og skriver notater? | | |
| 7 | Samtykket og hva som skjer med opptaket (avsnitt 8) | Skriftlig samtykke til opptak av skjerm og lyd. Opptaket slettes etter vurderingen | |
| 8 | Hvordan lukkes PRD §9 nr. 4, og rettes PRD §8.1 hvis valget i punkt 4 endrer den? | Etter at punkt 1–4 er besluttet | |

## 2. Testbygget (Story 3.5, AD-17, UX-DR36)

Mål: én fast versjon som alle testpersonene bruker, så testen måler appen og ikke oppsettet. Sjekklisten fylles ut av den som lager bygget.

| # | Krav | Gjort (dato, av hvem) | Merknad |
|---|---|---|---|
| 1 | Branchen `brukertest` er laget fra `main` etter at Story 3.1–3.4 er flettet. Forklaringspanelet (3.2) og hoppene (3.3) er med | | commit: |
| 2 | Branchen har en fast adresse på Vercel som ikke endres 7.–10.12 | | adresse: |
| 3 | Branchen er **frosset** i testuka. Ingen flettinger og ingen rettelser, også ikke «bare en liten tekst» | | |
| 4 | Bygget viser bare bestillingsplanen (§8.1: trinn 1–2). Produksjonskapasiteten er ikke bygd (Epic 5 er kuttet), og flagget `VITE_KAPASITET` er ikke innført, så vilkåret «er den flettet inn, skjules den» slår aldri til. Kontroller at radiogruppen «Hva vil du beregne?» ikke viser noe kapasitetsvalg | | |
| 5 | **SM-1 og SM-2 for testeksempel 01 er bekreftet på akkurat den adressen** før første test: Beregn gir 59 bestillingsforslag og 4 kritiske deler (300-003 Hjul, 300-004 Armlene, 300-005 Gassfjær og 300-006 Stolfot). Fasittestene (`tests/fasit/`) er grønne på akkurat den commiten | | |
| 6 | `testeksempel-01.xlsx` som appen deler ut, er **samme fil** som den som ligger på testmaskinen (sammenlignet med sjekksum) | | sjekksum: |
| 7 | Fasiten ligger ikke på testmaskinen | | |
| 8 | Ingen tredjeparts analyse eller måling er slått på (NFR-4) | | |
| 9 | Prøvd i samme nettleser og på samme PC som skal brukes i testen (Chrome eller Edge, maksimert vindu, 100 % zoom) | | |

Tastatur- og skjermlesertesten (Story 3.4, `tilgjengelighetstest.md`) skal være gjort før prøvetesten, og funnene rettet eller ført i `issues.md`.

## 3. Oppsett og prosedyre

**Oppsett per testperson** (EXPERIENCE.md › Brukertest):

1. Samme nettleser for alle (Chrome eller Edge), maksimert vindu og 100 % zoom.
2. Et nytt privat vindu per testperson, så ingen lagret kjøring eller introduksjonsside henger igjen. Testpersonen ser da introduksjonssiden først.
3. Bare `testeksempel-01.xlsx` ligger på skrivebordet. Fasiten ligger ikke på maskinen.
4. Testlederen leser introduksjonen ordrett fra et ark (cirka 1 minutt). Den forklarer ikke «kritisk del» eller «eksepsjon».
5. Testpersonen laster selv opp testeksempel 01. Opplastingen tas ikke tid på.
6. **Kontroll før oppgave 1:** Endringer vises ikke i seksjonsmenyen, det står ingen statusmelding i kjøringslinjen, og kjøringslinjen viser «Kontorstol Basic (100-002)» og «Horisont: 10 uker».

**Under oppgavene:**

1. Oppgavene gis én og én på en lapp, som ligger synlig hele oppgaven.
2. **Nullstill før hver lapp:** lukk panelet (Esc), sett ukefilteret til «Alle uker», slå av «Vis bare kritiske deler» og rull til toppen av resultatet. Det gjøres likt for alle og er ikke hjelp.
3. **Tidsregel:** klokka starter når testpersonen har lest lappen høyt, og stopper når hun sier at hun har svaret og begynner å si det. Ved 3:00 er oppgaven feilet.
4. **Testlederen** sier bare «Hva ser du etter nå?» og «Fortsett slik du ville gjort selv.» Alt annet regnes som hjelp og noteres.
5. **Notater:** svaret ordrett, veien (tallbokser, seksjonsmeny, rulling, tabell, panel) og tid.
6. Testlederen kan hjelpe med tekniske problemer (for eksempel at siden ikke laster), men aldri med hvordan oppgavene løses.

## 4. Introduksjon (forslag, leses ordrett)

> «Takk for at du vil hjelpe oss. Tenk deg at du er Kari. Hun er innkjøper i en liten møbelfabrikk, og hver morgen må hun finne ut hva som skal bestilles. Hun bruker COSI - MRP til dette: Hun laster opp en Excel-fil med stykklisten, lageret og behovene, og appen regner ut bestillingsplanen. Det er appen vi tester, ikke deg. Du kan klikke på det du vil vite mer om. Si gjerne høyt hva du tenker og ser etter mens du jobber. Jeg kan ikke hjelpe deg med selve oppgavene, bare hvis noe teknisk slutter å virke. Først laster du opp filen testeksempel 01, som ligger på skrivebordet. Deretter får du tre korte oppgaver, én om gangen.»

## 5. Oppgavelapper og svar

Svarene er fra `testdata/testeksempel-01-fasit.xlsx`. Lappene skrives ut én per ark, med bare teksten på lappen.

| Oppgave (SM-3) | Tekst på lappen | Riktig svar | Kjente feilsvar som noteres | Flater som skal bære den |
|---|---|---|---|---|
| **1. Finn en kritisk del** | «Finn en kritisk del i planen. Si hvilken del det er.» | Én av 300-003 Hjul, 300-004 Armlene, 300-005 Gassfjær eller 300-006 Stolfot. Svar med bare typen eller antallet er ikke løst | 100-002 Kontorstol Basic og 300-008 Trekk | Tallboksen og Kritiske deler øverst. Merket «Kritisk del» og markøren i tabellen |
| **2. Forklar en eksepsjon med egne ord** | «Appen har funnet en eksepsjon for hjul. Forklar med dine egne ord hva som er galt, og hva Kari bør gjøre.» | Bestilling forsinket i uke 1 for 300-003 Hjul. Løst når både A og B i rubrikken er dekket | «leverandøren er sen», «hjulene er ødelagt» og en forklaring av bruttobehovet alene | Linjen i kritiske deler og forklaringspanelet med eksepsjonen først |
| **3. Les av mengde og frigivelsesuke** | «Appen foreslår å bestille rygger. Finn det første bestillingsforslaget for Rygg (det med tidligst uke). Hvor mange rygger gjelder det? I hvilken uke må Kari sende bestillingen til leverandøren?» | **25 rygger, frigivelsesuke 2** (300-002 Rygg) | Uke 3, som er uka ryggene kommer | Bestillingsforslag med hjelpeteksten om frigivelsesuke. Med «Alle uker» som startvalg er svaret synlig uten å endre filteret |

En oppgave er løst når svaret er riktig **innen 3 minutter**. Målet er at alle testpersonene løser alle oppgavene. Feiler to eller flere testpersoner på samme oppgave, endres teksten eller layouten (SM-3).

## 6. Rubrikk for oppgave 2

- **A, hva som er galt:** Kari er for sent ute med å bestille hjul, så det mangler hjul i uke 1.
- **B, hva hun bør gjøre:** bestille nå, be om raskere levering eller si fra at leveransen blir forsinket.
- **Ikke godkjent:** «leverandøren er sen», «hjulene er ødelagt», og en forklaring av bruttobehovet alene.
- Vurderes av **to gruppemedlemmer hver for seg**. Uenighet noteres og avgjøres av gruppen.

## 7. Notatskjema per testperson (kopieres per person, anonymisert)

| | |
|---|---|
| Testperson-ID (ikke navn) | T__ |
| Dato og tid | |
| Testleder og notatfører | |
| Bakgrunn (innkjøp og planlegging, Excel, fag. Uten navn) | |
| Nettleser, PC og vindu | |
| Samtykke gitt (ja/nei) | |
| Kontroll før oppgave 1 gjort (ja/nei) | |

| Oppgave | Tid (min:sek) | Svar ordrett | Vei (tallbokser, seksjonsmeny, rulling, tabell, panel) | Løst / feilet | Feiltype | Hjelp gitt (hva og når) | Vurdering A og B (oppg. 2) |
|---|---|---|---|---|---|---|---|
| 1 | | | | | | | |
| 2 | | | | | | | |
| 3 | | | | | | | |

Fritt notat (hva testpersonen sa høyt, hva hun lette etter, hva som forvirret):

## 8. Samtykke og personvern (forslag)

- **Skriftlig samtykke** fra hver testperson til opptak av skjerm og lyd, før testen. Samtykket sier hva opptaket brukes til (å vurdere appen), at det bare gruppen ser det, at resultatet anonymiseres, og at opptaket **slettes etter vurderingen**.
- I `brukertest-resultat.md` står testpersonene bare med ID og bakgrunn, aldri navn.
- Ingen persondata ligger i repoet. Samtykkene oppbevares utenfor repoet.

## 9. Prøvetesten lørdag 5.12 (teller ikke med i resultatet)

Prøvetesten gjøres med full prosedyre og tidtaking av en person gruppen har valgt (beslutning 4). Formålet er å se at introduksjonen og oppgavene fungerer. Resultatet teller ikke med i SM-3 (PRD §8.1).

| | |
|---|---|
| Dato | |
| Hvem løste oppgavene | |
| Testleder | |
| Bygg (commit og adresse) | |

| Oppgave | Tid | Løst / feilet | Veien | Hva forvirret |
|---|---|---|---|---|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |

**Funn fra prøvetesten og hva som rettes før testuka** (endringer i tekst eller layout rettes eller føres i `issues.md` før 7.12):

| Nr | Funn | Tekst eller layout | Rettet eller `issues.md` | Ansvarlig |
|---|---|---|---|---|
| | | | | |

Kjente punkter å se etter i prøvetesten (fra tidligere stories):
- Ordlyden i forklaringene utenfor EXPERIENCE.md er utkast. «Tabellen viser 30 i uke 1, høyere enn −20» er uklart (Odas funn, Story 3.1), og delnavnet har stor forbokstav midt i setningen («mangler det 50 Hjul»).
- Åpne designbeslutninger #4 (endelig ordlyd i meldingene, FR-13) og #5 (diskret tegn i cellen for fremskyndet mottak og forfalt frigivelse) prøves her.
- Beslutningene D1, D5 og G1 i Story 3.2 og K2 (hvilken celle et hopp lander på ved Ledetid) avgjøres før prøvetesten.
- Forklaringspanelet skal prøves på 1–2 personer med de fire kritiske delene i testeksempel 01 og akseptsjekken for 1366 × 768 (hele meldingen for Hjul, Nettobehov uke 1, synlig uten å rulle). For Kanseller mottak brukes testeksempel 02.

## 10. Resultat fra brukertesten 7.–10.12

Fylles ut etter at testene er gjort. Testpersonene står anonymisert.

| Testperson | Oppgave 1 | Oppgave 2 | Oppgave 3 | Merknad |
|---|---|---|---|---|
| T1 | | | | |
| T2 | | | | |
| T3 | | | | |
| T4 | | | | |

**Per oppgave:** antall løst av antall testpersoner, tid (laveste, høyeste og typisk) og feiltyper.

| Oppgave | Løst | Tid | Vanligste feiltype |
|---|---|---|---|
| 1 | | | |
| 2 | | | |
| 3 | | | |

**SM-3:** _oppfylt / ikke oppfylt._ Feiler to eller flere på samme oppgave, endres teksten eller layouten, og endringen står under.

**Endringer testen førte til** (tekst, layout eller rutiner, med dato og hvem):

| Nr | Hva ble endret | Begrunnelse (hvilken oppgave og hvilket funn) | Dato | Ansvarlig |
|---|---|---|---|---|
| | | | | |

**Det rapporten bør nevne:** brukertesten ble flyttet fra 2.–7.12 til 7.–10.12 (kuttmøtet 30.11), og det er fire dager igjen til rettelser etter siste test (11.–14.12), ikke åtte (sprint change proposal 30.11).
