---
title: 'COSI - MRP: sprint change proposal etter brukertesten (SM-3)'
status: flettet 11.12 (#114), godkjent av Idun og Sebastian. Hovedbeslutningene 1–7 er vedtatt av hele gruppen 11.12 i #114. Noen underpunkter og presiseringer er ikke uttrykkelig besvart av Oda: T7, presiseringene til reserveplanen og at hvert funn vurderes for seg. Forslag 1, 2 og 4 er gjennomført i #120 (flettet 12.12). Forslag 3 er ferdigstilt i #119, men ikke flettet til main ennå. Odas gjennomgang av revisjonen er ikke registrert i #114, men hun har svart på alle beslutningene og godkjent #120
created: '2026-12-11'
updated: '2026-12-12'
language: nb
author: Carmen (med bmad-correct-course)
---

# Sprint change proposal 2026-12-11

## Sammendrag

Oppgave 3 i brukertesten ble feilet av tre av seks testpersoner. Da krever SM-3 at teksten eller layouten endres. Forslaget er to små endringer i resultattabellen og en plan for å dokumentere resultatet før innleveringen 15.12. Gruppen vedtok hovedbeslutningene 1–7 11.12 (#114). Noen underpunkter og presiseringer er ikke uttrykkelig besvart av Oda (se tabellen). Forslag 1 og 2 er gjennomført med dokumentene i forslag 4 i #120, flettet 12.12. Forslag 3 (avsnitt 11) er ferdigstilt i #119, men ikke flettet til `main` ennå.

## Til gruppen: beslutninger

Hele gruppen (Sebastian, Oda, Idun og Carmen) vedtok hovedbeslutningene 1–7 11.12 i #114. Vedtaket står først i hver rad, og forslaget gruppen tok stilling til, står etter «Forslaget:». Gruppen har ingen regel om flertall eller enstemmighet. Noen underpunkter og presiseringer er ikke uttrykkelig besvart av Oda, og det står i raden det gjelder.

| # | Beslutning | Alternativer og anbefaling |
|---|---|---|
| 1 | Godkjenne forslaget og sette ansvarlige for utvikling, gjennomgang og avsnitt 11 | **Ansvarlige besluttet 11.12** (#114, issuecomment-7633249072, godkjent av gruppen): de står i del 5 |
| 2 | B5 og B6 (fakta i forslag 3, punkt 4) | **Vedtatt 11.12 av alle fire:** De opprinnelige vurderingene av oppgave 2 står, og oppgaven vurderes ikke på nytt. At testlederen var en av vurdererne, er en metodisk begrensning. B5 og B6 i `gruppens-avklaringer-2026-12-01.md` har fått daterte merknader, og vedtaket fra 4.12 er ikke skrevet om. Idun mener fortsatt at T2 feilet oppgave 2, og uenigheten står i avsnitt 11. *Forslaget:* **Anbefaling:** Gruppen avklarer om B5 skal gjelde, og oppdaterer B6 til slik testlederrollen faktisk ble fordelt. Utfallet fjerner ikke kravet om endring for oppgave 3, som ikke vurderes etter rubrikken. En ny vurdering av oppgave 2 kan derimot gi et tilsvarende krav om endring for oppgave 2. Gruppen avgjør også om vurderingene av oppgave 2 skal gås gjennom på nytt |
| 3 | Feiltypen for T4 på oppgave 3: F1 eller F2 | **Vedtatt 11.12 av alle fire:** T4 endres fra F1 til F2, med datert begrunnelse i avsnitt 11, og testnotatet er uendret. T2 beholder F1. Oda tok bare opp T4. T7 beholder F2, med mindre Oda, som var testleder, bekrefter at det var en ren lesefeil (Sebastian, Idun og Carmen. Oda har ikke svart på det). *Forslaget:* Oda spør om T4 heller er F2 (fant stedet, men misforsto hvilken rad som gjaldt). Det er en endring i testprotokollen, og Sebastian var testleder. Feiltypen påvirker ikke SM-3. **Anbefaling:** F1 står slik testlederen førte den, til testlederen eller gruppen har vurdert spørsmålet |
| 4 | Ny test av endringene på nye testpersoner | **Vedtatt 11.12 av alle fire:** (a), ingen ny test før innleveringen. Effekten av endringene er ikke bekreftet, og det står som en begrensning. Ny test er anbefalt videre arbeid. *Forslaget:* **(a)** Ingen ny test. Det står i rapporten som en begrensning. **(b)** En minimal test: 1–2 personer utenfor gruppen gjør bare oppgave 3, med samme lapp og tidsgrense, på forhåndsvisningen etter at forslag 1 og 2 er flettet. **Anbefalt tidspunkt for beslutningen: 13.12.** Det er ikke en vedtatt frist, men (b) er neppe mulig å gjennomføre hvis beslutningen kommer senere. En eventuell ny test dokumenteres for seg, adskilt fra de opprinnelige SM-3-resultatene |
| 5 | Reserveplan | **Vedtatt 11.12 av alle fire**, slik den står i forslaget. **Ikke tatt i bruk:** #120 ble flettet 12.12, før fristen. Carmens presiseringer (gjennomgang, visuell kontroll, automatiske tester og NVDA-kontroll før fletting, reversering ved kritiske feil, og at gruppen avgjør) støttes av Sebastian og Idun, men Oda har ikke svart på dem. *Forslaget:* «Er PR-en for forslag 1 og 2 ikke flettet 14.12 kl. 12, leveres appen uten kodeendringen, og avsnitt 11 og rapporten oppgir tiltakene som planlagt, ikke gjennomført.» |
| 6 | Arbeid lørdag 12.12 | **Besluttet 11.12** (godkjent av gruppen): Sebastian starter 11.12 kveld, PR-en er klar senest lørdag 12.12 kveld, gjennomgås så fort den er klar og flettes senest søndag 13.12 kveld (del 5) |
| 7 | Hva som skjer med de andre funnene fra testpersonene (tabellen sist i del 2) | **Vedtatt 11.12 av alle fire:** Ingen flere endringer knyttet til funnene før innleveringen. De blir videre arbeid i rapporten og `issues.md`. Sebastian og Idun støtter også Carmens forslag om å vurdere hvert funn kort i rapporten, mens Oda svarte på anbefalingen under. *Forslaget:* **Anbefaling:** Funn som ikke er vurdert, føres i `issues.md` eller i rapporten som videre arbeid, så de ikke forsvinner. Gruppen avgjør hva som skjer med hvert funn |

## Grunnlag

Forslaget følger opp brukertesten 7.–10. desember (PRD §8.1, SM-3, Story 3.5). Det blir en beslutning først når gruppen har godkjent det. Endringsforslagene i del 4 ble godkjent av Carmen ett for ett 11.12. Etter gjennomgangen til Oda og Sebastian i #114 er de revidert, og revisjonen er godkjent av Carmen punkt for punkt samme dag.

Forslaget bygger på disse beslutningene fra gruppen:

- **T6 holdes utenfor SM-3 og statistikken.** Endelig avklart: avgjort av hele gruppen 11.12 (#109) og flettet til `main` i #113 (`575bad4`).
- **Oppgave 2 for T2 er avgjort som løst**, tre mot én, 11.12. Idun godtar avgjørelsen, men er uenig. Feiltypen F1 er fjernet fra oppgave 2 for T2. Endelig avklart og flettet til `main` i #112 (`a2ef31d`).

## 1. Hva som har skjedd

SM-3 sier: «Feiler to eller flere testpersoner på samme oppgave, endres teksten eller layouten.» Seks testpersoner telles (T1–T5 og T7). T3 er samme person som P0 i prøvetesten, så resultatet oppgis med og uten T3.

| Oppgave | Løst | Løst uten T3 | Feilet |
|---|---|---|---|
| 1 Finn en kritisk del | 6 av 6 | 5 av 5 | – |
| 2 Forklar en eksepsjon | 5 av 6 | 4 av 5 | T7 |
| 3 Les av mengde og frigivelsesuke | **3 av 6** | **2 av 5** | **T2, T4 og T7** |

**Testresultat:** Målet i SM-3, at alle testpersonene løser alle oppgavene, er ikke nådd.

**Krav om endring:** Oppgave 3 når grensen i SM-3 (to eller flere feilet), så SM-3 krever at teksten eller layouten endres. Oppgave 1 og 2 er under grensen.

**Problemet:** Appen regner riktig. Svaret (25 rygger, frigivelsesuke 2) står i Bestillingsforslag. Det er uklart for brukeren hvilket tall som er bestillingen, og resultattabellen trekker testpersonene bort fra svaret:

- **T4** så 25 rygger i uke 2 i Bestillingsforslag, men gikk videre til resultattabellen og svarte «20 rygger i uke 1», fordi det står «Bruttobehov» der.
- **T7** sa først riktig svar, men gikk fram og tilbake mellom Bestillingsforslag og resultattabellen og endret svaret til uke 1 rett før tiden var ute.
- **T2** leste bare i resultattabellen og fant ikke svaret.
- **T5** løste oppgaven, men gikk også ned i resultattabellen for å bekrefte svaret.

I resultattabellen for 300-002 Rygg er den første raden **Bruttobehov, med 20 i uke 1**. Det er nøyaktig svaret T4 ga og uka T7 endte på. Bestillingen står i den sjette raden, **Planlagte ordrefrigivelser, med 25 i uke 2**. I den femte raden, **Planlagte ordremottak**, står 25 i uke 3, som er det kjente feilsvaret på lappen (`testeksempel-01-fasit.xlsx`, arket Fasittabell).

Ukeoverskriften i tabellen viser bare tallene 1–10, og ordet «Uke» er skjult for øyet. T4 og T5 sa begge at ukene er utydelige i tabellen. T5 sa også at «ordrefrigivelse» skapte usikkerhet for en som ikke jobber med innkjøp.

**Type:** misforståelse i brukergrensesnittet, ikke en teknisk feil og ikke et nytt krav.

## 2. Konsekvenser

### Epics

| Epic | Konsekvens |
|---|---|
| 1 og 4 | Ingen |
| 2 | Story 2.7 (resultattabellen) får nye ledd i akseptansekriteriene (forslag 1 og 2) |
| 3 | Story 3.5 / SM-3 er det som utløser endringen. Selve storyen endres ikke |
| 5 og 6 | Ingen (ikke startet i v1) |

Det blir ingen nye epics eller stories og ingen ny rekkefølge.

### Dokumenter

| Dokument | Hva endres |
|---|---|
| PRD | Ingen. SM-3-regelen virker som den skal, FR-14 og FR-17 står, og MVP og minstekravet er uendret |
| `epics.md` | Story 2.7 (nye ledd i akseptansekriteriene) og en henvisning i planen for 11.–14.12 (forslag 4) |
| DESIGN.md og EXPERIENCE.md | Resultattabellen: «Uke» i hjørnet og hjelpeteksten over tabellen (forslag 4) |
| Arkitektur | Ingen. Endringen er bare tekst og markup i UI |
| `ordbank.md` | Ingen. Ingen nye ord tas i bruk |
| `brukertest-resultat.md` | Avsnitt 11: oppsummering, SM-3 og endringene, og status øverst (forslag 3) |
| Kode og tester | `Resultattabell.tsx`, `src/tekster/nb.ts`, CSS for plasseringen, enhetstesten for ukeoverskriften. Hele e2e-suiten kjøres (del 5) |

### Andre funn fra testpersonene

| Funn | Testperson | Status |
|---|---|---|
| «Velg hva du vil beregne» på kort 3, når det ikke er noe å velge | T1, T3 | Tittelen er rettet i #107. T3s forslag om å fjerne teksten og gjøre Beregn større er ikke vurdert |
| «Varene kommer ledetiden senere» er en rar setning | T2 | Rettet i #107 |
| Ukene er utydelige i resultattabellen | T4, T5 | Forslag 1 |
| «Ordrefrigivelse» skaper usikkerhet | T5 | Delvis dekket av forslag 2 |
| Uklart hva starten betyr (laste ned eller opp), og om filen er lastet opp | T1, T2 | Ikke vurdert, til gruppen |
| «Bestilling forsinket» og «Mottak forsinket» er misvisende eller vanskelige å skille | T1, T3 | Ikke vurdert, til gruppen |
| «Kritisk del» er ikke fremhevet nok, og «Kritiske deler» bør hete «Avvik» | T1, T3 | Ikke vurdert, til gruppen |
| «9 forslag for denne delen» bør bli «Totalt 9 bestillingsforslag» | T3 | Ikke vurdert, til gruppen |
| Mye tekst, forkortelser og dårlig norsk. Forsto ikke utregningen for hjul | T2 | Ikke vurdert, til gruppen |

Funn som ikke dekkes av forslag 1 og 2 eller av #107, inngår ikke automatisk i omfanget før innleveringen. Gruppen avgjør hva som skjer med dem (beslutning 7, vedtatt 11.12).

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
- **Lenke fra tabellen til Bestillingsforslag.** Det krever mer kode og fokushåndtering, og prioriteres derfor ikke innenfor det avgrensede omfanget før innleveringen. Et beslektet punkt står åpent fra prøvetesten: P0 fant ikke hvor de 9 forslagene for en kritisk del vises, og en lenke fra Kritiske deler ble utsatt fordi testbygget skulle låses for testuka (funn 1 i avsnitt 10 i `brukertest-resultat.md`).

**Risiko:** Hjelpeteksten tar flere linjer over tabellen og skyver den ned. Kravet om ingen rulling i 1366 × 630 (UX-DR7) gjelder startsiden, ikke Resultat, men tabellen kontrolleres visuelt i både 1366 × 630 og 1366 × 768, og hele e2e-suiten kjøres (del 5). Endringene er ikke testet på nye testpersoner (se beslutning 4).

## 4. Endringsforslag

Forslag 1 er et støttetiltak. Forslag 2 er hovedtiltaket mot problemet i oppgave 3. Sammen er de de foreslåtte tiltakene som følge av SM-3. Om de virker, er ikke prøvd i en ny brukertest.

### Forslag 1: «Uke» synlig i ukeoverskriften i resultattabellen (layout)

**Story 2.7, UX-DR21, `Resultattabell.tsx`.**

**Før:** Ukeoverskriften viser bare tallene `1 2 3 … 10`. «Uke» står bare for skjermleseren (`skjult-visuelt`). Hjørnet over delens felt og radnavnene (`tabellhjorne`, colSpan 2) er tomt.

**Etter:** Hjørnet viser «Uke», høyrejustert på samme linje som uketallene og i samme stil som ukeoverskriften. Teksten i hjørnet er `aria-hidden`, og skjermleseren leser fortsatt «Uke 1», «Uke 2» og så videre fra hver `<th>`. Hjørnet er ikke et tabulatorstopp og ikke et stopp for piltastene. Uketallene, kolonnebreddene (gh-51) og det låste hjørnet ved rulling er uendret. Enhetstesten for ukeoverskriften (`tests/ui/resultattabell.test.ts`, som forventer «Uke 1 Uke 2 … Uke 10») må oppdateres, siden hjørnet nå har tekst.

**Begrunnelse:** T4 foreslo det med de samme ordene («“Uke” bør stå på samme linje som uketallene»), og T5 sa det samme. Hjørnet er tomt i dag, så det koster ingen plass.

### Forslag 2: Hjelpetekst over resultattabellen (tekst)

**Story 2.7, UX-DR21, `Resultattabell.tsx` og `src/tekster/nb.ts` (`resultat.tabell`).**

**Før:** Over tabellen står bare tegnforklaringen og «Vis bare kritiske deler». Ingenting sier hvilken rad som er bestillingen.

**Etter:** På en egen linje i full bredde rett over verktøylinja (tegnforklaringen og «Vis bare kritiske deler») står én hjelpetekst i `ink-secondary`, i samme stil som hjelpeteksten over Bestillingsforslag:

> «**Planlagte ordrefrigivelser** viser hvor mye du må bestille eller sette i produksjon, og i hvilken uke, som i Bestillingsforslag. **Planlagte ordremottak** viser når varene kommer. **Bruttobehov** viser det som trengs i uka, før lager og planlagte mottak trekkes fra.»

De tre radnavnene står i fet (`<strong>`), slik ledetekstene i forklaringspanelet («**Melding:**», «**Hvorfor:**») og navnene i Veiledning gjør. Fet uten farge bryter ikke SM-C3. Radnavnene hentes fra `tabell.rader` i `nb.ts`, så hjelpeteksten følger med hvis de endres. «Planlagte mottak» er også et radnavn, men står uten fet, så det er tydelig hvilke tre rader som forklares. Hjelpeteksten er knyttet til tabellen med `aria-describedby`, slik at skjermleseren leser den når fokus kommer inn i rutenettet. Faglig presisjon går foran lengden. Teksten kortes ikke ned for å holde seg innenfor et bestemt antall linjer, og forklaringen av Bruttobehov beholdes.

**Begrunnelse:** Teksten står der T4 og T7 gikk seg vill, ikke bare i «Slik leser du resultatet», som de allerede hadde rullet forbi. Første setning bruker ordene fra ordbanken (Planlagt ordrefrigivelse: «må bestilles eller settes i produksjon») og fra «Slik leser du resultatet». «Som i Bestillingsforslag» knytter tabellen til lista for dem som går ned for å bekrefte svaret (T5 og T7). Andre setning skiller Planlagte ordremottak fra Planlagte ordrefrigivelser: for Rygg står 25 i uke 3 der, og uke 3 er det kjente feilsvaret. Tredje setning forklarer Bruttobehov, som T4 svarte ut fra uten å vite hva det betyr. Teksten bruker bare ord fra ordbanken og ikke «behov» alene om Bruttobehov.

### Forslag 3: Resultatet i `brukertest-resultat.md`, avsnitt 11 (dokumentasjon)

Avsnitt 11 fylles ut på grunnlag av `main` med #112 og #113 (`a2ef31d`). Linja «SM-3: _oppfylt / ikke oppfylt._» erstattes av to linjer, så testresultatet og kravet om endring står hver for seg, slik SM-3 i PRD skiller målet fra regelen om endring. T6 er ikke med (#109).

**1. Tabellen «Per oppgave»**, før: tom. Etter:

| Oppgave | Løst | Tid for løste (laveste–høyeste, median) | Vanligste feiltype |
|---|---|---|---|
| 1 | 6 av 6 (uten T3: 5 av 5) | 0:08–1:30, median 0:12 (uten T3: 0:08–1:30, median 0:13) | Ingen |
| 2 | 5 av 6 (uten T3: 4 av 5) | 0:36–2:59, median 1:13 (uten T3: 1:06–2:59, median 1:52) | F2 (T7). T2 har ingen feiltype på oppgave 2 (#112) |
| 3 | 3 av 6 (uten T3: 2 av 5) | 0:39–2:15, median 1:00 (uten T3: 1:00–2:15, median 1:38) | F1 (T2 og T4) og F2 (T7). T4 og T7 gikk fra Bestillingsforslag til resultattabellen og svarte med uke 1 |

Fotnote under tabellen: «T1 og T2 har avrundede tider i notatene (“1 min”, “1,5 min” og “2,5 min”). De er regnet som 1:00, 1:30 og 2:30. Uten T3 er medianen 1:51,5 for oppgave 2 og 1:37,5 for oppgave 3, rundet opp til 1:52 og 1:38. Medianen for oppgave 3 uten T3 bygger på bare to tider.»

**2. SM-3**, før: «_oppfylt / ikke oppfylt._». Etter:

> **SM-3, testresultat:** Målet om at alle testpersonene løser alle oppgavene, er ikke nådd. Oppgave 3 ble feilet av tre (T2, T4 og T7), og oppgave 2 av én (T7).
>
> **SM-3, krav om endring:** Oppgave 3 når grensen i SM-3 (to eller flere feilet), så SM-3 krever at teksten eller layouten endres. Endringene i resultattabellen er planlagt (`sprint-change-proposal-2026-12-11.md`, forslag 1 og 2). Oppgave 2 er under grensen, så SM-3 krever ingen endring der. Endringene er foreløpig ikke testet på nye testpersoner.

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
> - Idun vurderte at T2s svar på oppgave 2 kom fra ordlyden i oppgaven fremfor informasjonen i appen. Gruppen avgjorde oppgaven som løst, tre mot én (#112). Med Iduns vurdering ville to ha feilet oppgave 2, og den ville da også ha nådd grensen i SM-3.
> - **Åpne metodiske avklaringer (B5 og B6):** B5 foreslår at de to som vurderer oppgave 2, ikke skal ha vært testleder. Bare Carmen har svart på B5 (1. desember), og den er ikke merket som avgjort. B6 ble avgjort 4. desember for prøvetesten (#84: «Sebastian er testleder i prøvetesten») og sier at Sebastian er testleder og ikke kan vurdere oppgave 2. B6 ble ikke oppdatert da testlederrollen i den ordinære brukertesten ble fordelt mellom Idun, Sebastian og Oda. I alle seks testene var testlederen en av vurdererne: Idun for T1 og T2, Sebastian for T3 og T4, og Oda for T5 og T7. Hvordan B5 og B6 skal forstås og eventuelt oppdateres, er ikke avklart av gruppen.
> - Veiledningen i appen og «Slik leser du resultatet» var tilgjengelige under testen, men introduksjonen sa ikke at testpersonene kunne bruke dem, og det ble ikke notert systematisk om de gjorde det. T7 leste ikke veiledningen og sa etter testen at det hadde vært lettere å forstå hva hun skulle se etter hvis hun hadde fått bla litt først. Det er derfor usikkert i hvilken grad bruken av veiledningen påvirket testresultatene. Ved en eventuell ny test bør introduksjonen si om veiledningen kan brukes, og notatskjemaet bør registrere om den blir brukt.
> - Oppsettet var ikke likt for alle. Testpersonene brukte Chrome eller Edge, slik prosedyren tillot, på Windows (T1, T3, T4, T5 og T7) og Mac (T2). Testlederen var Idun (T1 og T2), Sebastian (T3 og T4) eller Oda (T5 og T7). Skjermoppløsningen er ikke notert for T1 og T2.
> - Endringene etter brukertesten er foreløpig ikke testet på nye testpersoner. Om det skal gjøres en ny test, vurderer gruppen. En eventuell ny test dokumenteres for seg, adskilt fra disse resultatene.

**5. Status, frontmatter og rad T8.** Statusformuleringene oppdateres i samme endring som ferdigstiller avsnitt 11, ikke før:

- I `status` i frontmatter blir det stående at brukertesten er ferdig (7.–10. desember), og at resultatet er oppsummert i avsnitt 11. `updated` får datoen det føres inn.
- I avsnittet «**Status.**» øverst byttes «Brukertesten **pågår** fra 7. desember. Bare testene som er gjort, er ført inn i avsnitt 11.» ut med «Brukertesten ble gjennomført 7.–10. desember, og resultatet er oppsummert i avsnitt 11.»
- I ingressen til avsnitt 11 byttes «Fylles ut etter at testene er gjort.» ut med «Resultatet fra brukertesten 7.–10. desember.» Resten av ingressen står.
- Den tomme raden T8 fjernes.

### Forslag 4: Dokumentene følger endringene

Dokumentene endres i samme PR som koden. De nye leddene i akseptansekriteriene for Story 2.7 merkes «(lagt til etter brukertesten, SM-3, `sprint-change-proposal-2026-12-11.md`)», fordi storyen er ferdig.

| Dokument | Hvor | Endring |
|---|---|---|
| `epics.md` | Story 2.7, akseptansekriteriet om tabellen | Nytt ledd: «**Og** hjørnet over delens felt og radnavnene viser “Uke” på samme linje som uketallene, skjult for skjermleseren, som fortsatt leser “Uke 1” … fra hver ukeoverskrift, og hjørnet er ikke et tabulatorstopp eller et stopp for piltastene. Enhetstesten for ukeoverskriften er oppdatert, og den kontrollerer at hver ukeoverskrift fortsatt er `<th scope="col">` med det tilgjengelige navnet “Uke 1” … “Uke H”, og at “Uke” i hjørnet er `aria-hidden`» |
| `epics.md` | Story 2.7, nytt akseptansekriterium | «**Gitt** seksjonen Resultattabell **Når** den vises **Så** står hjelpeteksten fra forslag 2 ordrett på en egen linje i full bredde over verktøylinja, med radnavnene Planlagte ordrefrigivelser, Planlagte ordremottak og Bruttobehov i fet **Og** hjelpeteksten er knyttet til tabellen med `aria-describedby`, slik at skjermleseren leser den når fokus kommer inn i rutenettet» |
| `epics.md` | «Ny plan etter kuttmøtet 30.11» | Linja for 11.–14.12 får «(SM-3: `sprint-change-proposal-2026-12-11.md`)». `updated` endres |
| DESIGN.md | Components › Resultattabellcelle | «Hjørnet over radnavnene viser “Uke” i samme stil som ukeoverskriften. Over tabellen står en hjelpetekst på en egen linje i full bredde, i `ink-secondary`, med de tre radnavnene i fet, som ledetekstene i forklaringspanelet.» |
| EXPERIENCE.md | Component Patterns › Resultattabell | Hjelpeteksten ordrett, at den er knyttet til tabellen med `aria-describedby`, og at «Uke» står i hjørnet |

Planen, ansvaret og kontrollene står i del 5.

## 5. Overlevering og plan

**Omfang: lite (minor).** Utvikleragenten kan gjøre endringene direkte. Det er ingen ny story og ingen endring i backlog, arkitektur eller MVP. `sprint-status.yaml` finnes ikke i repoet, så den oppdateres ikke.

| Når | Hva | Hvem |
|---|---|---|
| 11.12 | Godkjenne forslaget, sette ansvarlige og ta stilling til beslutningene øverst. Ansvarlige og planen ble godkjent 11.12 (beslutning 1 og 6) | Gruppen |
| 12.12 | PR for forslag 1 og 2, med tester og forslag 4, i én PR til `main` (`bmad-build`). Kontroll: `tsc -b`, lint, `npm test` og **hele e2e-suiten** i Chromium og Firefox (flere av testene, blant annet for forklaringspanelet, hopp til forklaringen, ytelse og tastatur i resultattabellen, måler layouten, og hjelpeteksten skyver tabellen ned). I tillegg en visuell kontroll av resultattabellen i både 1366 × 630 og 1366 × 768. Starter 11.12 kveld, PR-en er klar senest lørdag 12.12 kveld | Sebastian |
| 12.–13.12 | Gjennomgang så fort PR-en er klar, med den visuelle kontrollen i 1366 × 630 og 1366 × 768 på forhåndsvisningen. Fletting senest søndag 13.12 kveld (AD-18: en PR som har ventet mer enn ett døgn på ny gjennomgang etter at forfatteren har svart, kan godkjennes av hvem som helst andre i gruppen) | Oda, med Idun som reserve |
| 12.–13.12 | NVDA-kontroll av hjelpeteksten på forhåndsvisningen (akseptansekriteriet i Story 2.7), sammen med gjennomgangen | Oda (foreslått av Carmen, som jobber på Mac, og bekreftet av Oda 11.12, issuecomment-7634689585). Resultatet skrives som kommentar i PR-en |
| 12.–13.12 | Avsnitt 11 etter forslag 3, som egen PR. Alt unntatt nr. 3 og 4 i endringstabellen kan skrives med en gang. Nr. 3 og 4 legges inn når PR-en for forslag 1 og 2 er flettet. 13.12 er anbefalt tidspunkt for beslutningen om en ny test (beslutning 4) | Carmen skriver, Idun gjennomgår |
| 14.12 | Buffer: avsluttende kvalitetssikring og eventuelle rettelser. Rapporten tar med SM-3-resultatet og de metodiske forholdene. Reserveplanen kl. 12 (beslutning 5, vedtatt) er ikke i bruk, fordi PR-en ble flettet 12.12 | Gruppen |
| 15.12 | Innlevering kl. 15:00 | – |

12.12 er en lørdag. Gruppen godkjente planen og ansvarlige 11.12 (beslutning 1 og 6, #114, issuecomment-7633249072). Forslag 1 og 2 deles ikke i to PR-er, siden de endrer de samme filene og det samme akseptansekriteriet.

**Utfall 12.12:** Oda godkjente den visuelle kontrollen i 1366 × 630 og 1366 × 768 og NVDA-kontrollen (#120). Testene ble kjørt lokalt på `f5dc890`: `npm test` 1622 av 1622, og e2e 434 av 434 i Chromium og Firefox. Oda godkjente PR-en, og Sebastian flettet #120 12.12. Etter `f5dc890` ble bare spesifikasjonen endret (`c063a1e`).

**Avvik fra forslag 2 og 4 i PR-en for forslag 1 og 2** (funn 1 og 2 i #114, issuecomment-7632647690):

- Andre setning i hjelpeteksten er «**Planlagte ordremottak** viser når varene fra forslagene kommer.», fordi «viser når varene kommer» også passer på raden Planlagte mottak. Carmen godkjente teksten 11.12 (issuecomment-7633402631). Den står ett sted i `nb.ts` (`resultat.tabell.hjelp`).
- Tabellområdet er 50 px lavere (`max-height` fra `- 120px` til `- 170px`), så bunnen av området er i vinduet etter hopp fra seksjonsmenyen når hjelpeteksten står over tabellen. Endringen står i `spec-sm3-resultattabell-uke-og-hjelpetekst.md` og var med i den visuelle kontrollen.
- Akseptansekriteriet om skjermleseren sier at hjelpeteksten er knyttet til tabellen med `aria-describedby`, og at det er prøvd i NVDA. Det lover ikke at skjermleseren leser teksten når fokus kommer inn i rutenettet, siden det ikke er sikkert med `aria-describedby` på tabellen.

**Den visuelle kontrollen er bestått** når hjelpeteksten står på en egen linje i full bredde uten å dekke eller klemme verktøylinja, og minst én hel del (alle seks radene) er synlig under ukeoverskriften når Resultattabell velges i seksjonsmenyen, i både 1366 × 630 og 1366 × 768.

**Når er det lyktes:**

- Forslag 1 og 2 er flettet til `main` med grønne tester innen 13.12.
- Story 2.7, DESIGN.md, EXPERIENCE.md og appen sier det samme.
- Avsnitt 11 er utfylt med SM-3-konklusjonen, endringene og de metodiske forholdene.
- 15.12: rapporten skiller testresultatet (målet i SM-3 er ikke nådd) fra kravet om endring, og sier hva som ble endret og at effekten ikke er prøvd i en ny brukertest.
