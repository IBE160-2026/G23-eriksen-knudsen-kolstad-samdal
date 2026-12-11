---
title: 'COSI - MRP: sprint change proposal etter brukertesten (SM-3)'
status: utkast. Forslag 1–4 og hele forslaget er godkjent av Carmen 11.12. Venter på gruppens godkjenning
created: '2026-12-11'
updated: '2026-12-11'
language: nb
author: Carmen (med bmad-correct-course)
---

# Sprint change proposal 2026-12-11

Forslaget følger opp brukertesten 7.–10. desember (PRD §8.1, SM-3, Story 3.5). Det blir en beslutning først når gruppen har godkjent det. Endringsforslagene i del 4 er godkjent av Carmen ett for ett 11.12, og hele forslaget samme dag. Ingenting er bygd eller ført inn ennå.

Forslaget bygger på disse beslutningene fra gruppen:

- **T6 holdes utenfor SM-3 og statistikken.** Endelig avklart: avgjort av hele gruppen 11.12 (#109) og flettet til `main` i #113 (`575bad4`).
- **Oppgave 2 for T2 er avgjort som løst**, tre mot én, 11.12. Idun godtar avgjørelsen, men er uenig. Feiltypen F1 er fjernet fra oppgave 2 for T2. Endelig avklart og flettet til `main` i #112 (`a2ef31d`).

## 1. Hva som har skjedd

SM-3 sier: «Feiler to eller flere testpersoner på samme oppgave, endres teksten eller layouten.» Seks testpersoner telles (T1–T5 og T7). T3 er samme person som P0 i prøvetesten, så resultatet oppgis med og uten T3.

| Oppgave | Løst | Feilet |
|---|---|---|
| 1 Finn en kritisk del | 6 av 6 | – |
| 2 Forklar en eksepsjon | 5 av 6 | T7 |
| 3 Les av mengde og frigivelsesuke | **3 av 6** | **T2, T4 og T7** |

**Testresultat:** Målet i SM-3, at alle testpersonene løser alle oppgavene, er ikke nådd.

**Krav om endring:** Oppgave 3 er over grensen på to, så SM-3 krever at teksten eller layouten endres. Oppgave 1 og 2 er under grensen.

**Problemet:** Appen regner riktig. Svaret (25 rygger, frigivelsesuke 2) står i Bestillingsforslag. Det er uklart for brukeren hvilket tall som er bestillingen, og resultattabellen trekker testpersonene bort fra svaret:

- **T4** så 25 rygger i uke 2 i Bestillingsforslag, men gikk videre til resultattabellen og svarte «20 rygger i uke 1», fordi det står «Bruttobehov» der.
- **T7** sa først riktig svar, men gikk fram og tilbake mellom Bestillingsforslag og resultattabellen og endret svaret til uke 1 rett før tiden var ute.
- **T2** leste bare i resultattabellen og fant ikke svaret.
- **T5** løste oppgaven, men gikk også ned i resultattabellen for å bekrefte svaret.

I resultattabellen for 300-002 Rygg er den første raden **Bruttobehov, med 20 i uke 1**. Det er nøyaktig svaret T4 ga og uka T7 endte på. Bestillingen står i den sjette raden, **Planlagte ordrefrigivelser, med 25 i uke 2** (`testeksempel-01-fasit.xlsx`, arket Fasittabell).

Ukeoverskriften i tabellen viser bare tallene 1–10, og ordet «Uke» er skjult for øyet. T4 og T5 sa begge at ukene er utydelige i tabellen. T5 sa også at «ordrefrigivelse» skapte usikkerhet for en som ikke jobber med innkjøp.

**Type:** misforståelse i brukergrensesnittet, ikke en teknisk feil og ikke et nytt krav.

## 2. Konsekvenser

### Epics

| Epic | Konsekvens |
|---|---|
| 1 og 4 | Ingen |
| 2 | Story 2.7 (resultattabellen) får to nye AK-ledd (forslag 1 og 2) |
| 3 | Story 3.5 / SM-3 er det som utløser endringen. Selve storyen endres ikke |
| 5 og 6 | Ingen (ikke startet i v1) |

Det blir ingen nye epics eller stories og ingen ny rekkefølge.

### Dokumenter

| Dokument | Hva endres |
|---|---|
| PRD | Ingen. SM-3-regelen virker som den skal, FR-14 og FR-17 står, og MVP og minstekravet er uendret |
| `epics.md` | Story 2.7 (to AK-ledd) og en henvisning i planen for 11.–14.12 (forslag 4) |
| DESIGN.md og EXPERIENCE.md | Resultattabellen: «Uke» i hjørnet og hjelpeteksten over tabellen (forslag 4) |
| Arkitektur | Ingen. Endringen er bare tekst og markup i UI |
| `ordbank.md` | Ingen. Ingen nye ord tas i bruk |
| `brukertest-resultat.md` | Avsnitt 11: oppsummering, SM-3 og endringene (forslag 3) |
| Kode og tester | `Resultattabell.tsx`, `src/tekster/nb.ts`, og enhetstestene og e2e for resultattabellen |

## 3. Anbefalt vei

**Direkte justering:** to små endringer i appen, og dokumentasjon av resultatet.

| Alternativ | Vurdering |
|---|---|
| Direkte justering | Valgt. Lav innsats og lav risiko, og det får plass innen 11.–14.12 |
| Tilbakerulling | Ikke aktuelt. Ingenting som er bygd, er feil |
| Ny vurdering av MVP | Ikke aktuelt. MVP og minstekravet påvirkes ikke |

**Alternativer som ikke anbefales:**

- **Nytt navn på raden Planlagte ordrefrigivelser.** Radnavnene er låst i FR-14, fasiten, eksporten og ordbanken, så det gir for mange endringer på fire dager.
- **Farge eller merke på raden.** Det går mot mot-målet SM-C3 og kan forveksles med eksepsjonsmarkørene.
- **Lenke fra tabellen til Bestillingsforslag.** Det krever mer kode og fokushåndtering, og en lenke ble alt valgt bort før frysen (funn 1 i prøvetesten).

**Risiko:** Hjelpeteksten tar cirka to linjer over tabellen. Kravet om ingen rulling i 1366 × 630 (UX-DR7) gjelder startsiden, ikke Resultat, men tabellen kontrolleres visuelt i både 1366 × 630 og 1366 × 768. Endringene er ikke testet på nye testpersoner (se del 5).

## 4. Endringsforslag

Alle fire er godkjent av Carmen 11.12. Forslag 1 er et støttetiltak. Forslag 2 er hovedtiltaket mot problemet i oppgave 3. Sammen er de de foreslåtte tiltakene som følge av SM-3. Om de virker, er ikke prøvd i en ny brukertest.

### Forslag 1: «Uke» synlig i ukeoverskriften i resultattabellen (layout)

**Story 2.7, UX-DR21, `Resultattabell.tsx`.**

**Før:** Ukeoverskriften viser bare tallene `1 2 3 … 10`. «Uke» står bare for skjermleseren (`skjult-visuelt`). Hjørnet over delens felt og radnavnene (`tabellhjorne`, colSpan 2) er tomt.

**Etter:** Hjørnet viser «Uke», høyrejustert på samme linje som uketallene og i samme stil som ukeoverskriften. Teksten i hjørnet er `aria-hidden`, og skjermleseren leser fortsatt «Uke 1», «Uke 2» og så videre fra hver `<th>`. Uketallene, kolonnebreddene (gh-51) og det låste hjørnet ved rulling er uendret.

**Begrunnelse:** T4 foreslo det med de samme ordene («“Uke” bør stå på samme linje som uketallene»), og T5 sa det samme. Hjørnet er tomt i dag, så det koster ingen plass.

### Forslag 2: Hjelpetekst over resultattabellen (tekst)

**Story 2.7, UX-DR21, `Resultattabell.tsx` og `src/tekster/nb.ts` (`resultat.tabell`).**

**Før:** Over tabellen står bare tegnforklaringen og «Vis bare kritiske deler». Ingenting sier hvilken rad som er bestillingen.

**Etter:** Øverst i verktøylinja over tabellen står én hjelpetekst i `ink-secondary`, i samme stil som hjelpeteksten over Bestillingsforslag:

> «Raden **Planlagte ordrefrigivelser** viser hvor mye du skal bestille eller sette i produksjon, og i hvilken uke. Tallene samsvarer med Bestillingsforslag. **Bruttobehov** viser behovet, ikke bestillingsmengden.»

Radnavnene står i fet (`<strong>`), slik ledetekstene i forklaringspanelet («**Melding:**», «**Hvorfor:**») og navnene i Veiledning gjør. Fet uten farge bryter ikke SM-C3. Radnavnene hentes fra `tabell.rader` i `nb.ts`, så hjelpeteksten følger med hvis de endres.

**Begrunnelse:** Teksten står der T4 og T7 gikk seg vill, ikke bare i «Slik leser du resultatet», som de allerede hadde rullet forbi. Første setning bruker de samme ordene som hjelpeteksten i Bestillingsforslag og ordbanken (frigivelsesuke = uka med planlagt ordrefrigivelse). Andre setning knytter tabellen til Bestillingsforslag for dem som går ned for å bekrefte svaret (T5 og T7). Tredje setning svarer direkte på feilsvaret til T4.

### Forslag 3: Resultatet i `brukertest-resultat.md`, avsnitt 11 (dokumentasjon)

Avsnitt 11 fylles ut på grunnlag av `main` med #112 og #113 (`a2ef31d`). Linja «SM-3: _oppfylt / ikke oppfylt._» erstattes av to linjer, så testresultatet og kravet om endring står hver for seg, slik SM-3 i PRD skiller målet fra regelen om endring. T6 er ikke med (#109).

**1. Tabellen «Per oppgave»**, før: tom. Etter:

| Oppgave | Løst | Tid for løste (laveste–høyeste, median) | Vanligste feiltype |
|---|---|---|---|
| 1 | 6 av 6 (uten T3: 5 av 5) | 0:08–1:30, median 0:12 (uten T3: 0:08–1:30, median 0:13) | Ingen |
| 2 | 5 av 6 (uten T3: 4 av 5) | 0:36–2:59, median 1:13 (uten T3: 1:06–2:59, median 1:52) | F2 (T7). T2 har ingen feiltype på oppgave 2 (#112) |
| 3 | 3 av 6 (uten T3: 2 av 5) | 0:39–2:15, median 1:00 (uten T3: 1:00–2:15, median 1:38) | F1 (T2 og T4) og F2 (T7). T4 og T7 gikk fra Bestillingsforslag til resultattabellen og svarte med uke 1 |

Fotnote under tabellen: «T1 og T2 har avrundede tider i notatene (“1 min”, “1,5 min” og “2,5 min”). De er regnet som 1:00, 1:30 og 2:30. Medianen for oppgave 3 uten T3 bygger på bare to tider.»

**2. SM-3**, før: «_oppfylt / ikke oppfylt._». Etter:

> **SM-3, testresultat:** Målet om at alle testpersonene løser alle oppgavene, er ikke nådd. Oppgave 3 ble feilet av tre (T2, T4 og T7), og oppgave 2 av én (T7).
>
> **SM-3, krav om endring:** Oppgave 3 er over grensen på to, så SM-3 krever at teksten eller layouten endres. Endringene i resultattabellen er planlagt (`sprint-change-proposal-2026-12-11.md`, forslag 1 og 2). Oppgave 2 er under grensen, så SM-3 krever ingen endring der. Endringene er foreløpig ikke testet på nye testpersoner.

Til endringene er flettet, står de under SM-3-linja som **planlagt**, ikke i tabellen over endringer.

**3. «Endringer testen førte til»**, før: tom. Etter:

| Nr | Hva ble endret | Begrunnelse | Dato | Ansvarlig |
|---|---|---|---|---|
| 1 | Kort 3 på Ny kjøring: «Velg hva du vil beregne, og beregn» → «Beregn» (#107) | T1: det er ikke noe å velge | 10.12 | Idun |
| 2 | Hjelpeteksten over Bestillingsforslag: «Varene kommer ledetiden senere.» → «Varene kommer når ledetiden er gått.» (#107) | T2: rar setning | 10.12 | Idun |

Forslag 1 og 2 legges inn som nr. 3 og 4 med dato og ansvarlig **først når de er flettet til `main`**. Endringene før testuka står i avsnitt 9 og 10 og gjentas ikke.

**4. «Det rapporten bør nevne»**, tillegg etter dagens tekst:

> Metodiske forhold:
> - T3 gjorde også prøvetesten (P0), så resultatet er oppgitt med og uten T3.
> - T6 er holdt utenfor SM-3 og statistikken (avgjort av hele gruppen 11. desember, #109).
> - Idun vurderte at T2s svar på oppgave 2 kom fra ordlyden i oppgaven fremfor informasjonen i appen. Gruppen avgjorde oppgaven som løst, tre mot én (#112).
> - **Åpne metodiske avklaringer:** B5 sier at de to som vurderer oppgave 2, ikke skal ha vært testleder. I testene var testlederen en av de to vurdererne for T1, T3, T4, T5 og T7. B6 er ikke avklart. Begge står åpne for gruppen.
> - Endringene etter brukertesten er foreløpig ikke testet på nye testpersoner. Om det skal gjøres en ny test, vurderer gruppen.

**5. Frontmatter og rad T8:** `status` blir «brukertesten er ferdig (7.–10. desember), og resultatet er oppsummert i avsnitt 11», og `updated` får datoen det føres inn. Den tomme raden T8 fjernes.

### Forslag 4: Dokumenter, plan og overlevering

**A. Dokumentene følger endringene**, i samme PR som koden:

| Dokument | Hvor | Endring |
|---|---|---|
| `epics.md` | Story 2.7, AK om tabellen | Nytt ledd: «**Og** hjørnet over delens felt og radnavnene viser “Uke” på samme linje som uketallene, skjult for skjermleseren, som fortsatt leser “Uke 1” … fra hver ukeoverskrift» |
| `epics.md` | Story 2.7, nytt AK | «**Gitt** seksjonen Resultattabell **Når** den vises **Så** står hjelpeteksten fra forslag 2 ordrett over tabellen, med radnavnene Planlagte ordrefrigivelser og Bruttobehov i fet» |
| `epics.md` | «Ny plan etter kuttmøtet 30.11» | Linja for 11.–14.12 får «(SM-3: `sprint-change-proposal-2026-12-11.md`)». `updated` endres |
| DESIGN.md | Components › Resultattabellcelle | «Hjørnet over radnavnene viser “Uke” i samme stil som ukeoverskriften. Over tabellen står en hjelpetekst i `ink-secondary`, med radnavnene i fet, som ledetekstene i forklaringspanelet.» |
| EXPERIENCE.md | Component Patterns › Resultattabell | Hjelpeteksten ordrett, og at «Uke» står i hjørnet |

**B. Plan 11.–15.12:**

| Når | Hva | Hvem |
|---|---|---|
| 11.12 | Gruppen godkjenner dette forslaget | Gruppen |
| 12.12 | PR for forslag 1 og 2, med tester og del A (`bmad-build`). Kontroll: `tsc -b`, lint, `npm test`, e2e for resultattabellen i Chromium og Firefox, og en visuell sjekk av resultattabellen i både 1366 × 630 og 1366 × 768 | Settes av gruppen |
| 12.–13.12 | Gjennomgang (AD-18: etter ett døgn kan hvem som helst andre i gruppen godkjenne) | Settes av gruppen |
| 13.12 | Avsnitt 11 etter forslag 3. Nr. 3 og 4 i endringstabellen legges inn når PR-en er flettet | Settes av gruppen |
| 14.12 | Buffer: avsluttende kvalitetssikring og eventuelle rettelser. Rapporten tar med SM-3-resultatet og de metodiske forholdene | Gruppen |
| 15.12 | Innlevering kl. 15:00 | – |

**C. Åpent for gruppen.** Ingen frist er satt i dette forslaget:

- B5 og B6 (forslag 3, punkt 4), som åpne metodiske avklaringer.
- Om endringene skal prøves på nye testpersoner før levering.

## 5. Overlevering

**Omfang: lite (minor).** Utvikleragenten kan gjøre endringene direkte. Det er ingen ny story og ingen endring i backlog, arkitektur eller MVP. `sprint-status.yaml` finnes ikke i repoet, så den oppdateres ikke.

| Hvem | Ansvar | Frist |
|---|---|---|
| Gruppen | Godkjenne forslaget og sette ansvarlige | 11.12 |
| Gruppen | Vurdere de åpne punktene i forslag 4 C | Ingen frist satt her |
| Utvikler (`bmad-build`), settes av gruppen | Forslag 1 og 2, med tester og del A, i én PR til `main` | 12.12 |
| Gjennomgåer, settes av gruppen | Gjennomgang etter AD-18 | 13.12 |
| Settes av gruppen | Avsnitt 11 i `brukertest-resultat.md` etter forslag 3 | 13.12 |

**Når er det lyktes:**

- Forslag 1 og 2 er flettet til `main` med grønne tester innen 13.12.
- Story 2.7, DESIGN.md, EXPERIENCE.md og appen sier det samme.
- Avsnitt 11 er utfylt med SM-3-konklusjonen, endringene og de metodiske forholdene.
- 15.12: rapporten skiller testresultatet (målet i SM-3 er ikke nådd) fra kravet om endring, og sier hva som ble endret og at effekten ikke er prøvd i en ny brukertest.
