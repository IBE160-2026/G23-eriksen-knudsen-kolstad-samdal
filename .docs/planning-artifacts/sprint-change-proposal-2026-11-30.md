---
title: 'COSI - MRP: sprint change proposal etter kuttmøtet'
status: godkjent av gruppen på kuttmøtet 30.11
created: '2026-11-30'
updated: '2026-11-30'
language: nb
author: Sebastian (med bmad-correct-course)
---

# Sprint change proposal 2026-11-30

Forslaget er laget til kuttmøtet 30.11 (PRD §7.1). Det blir en beslutning først når gruppen har godkjent det på møtet. Endringsforslagene i del 4 er godkjent av Sebastian ett for ett, og hele forslaget 30.11. **Gruppen godkjente forslaget på kuttmøtet 30.11.** Endringene er ført inn i PRD, `epics.md` og EXPERIENCE.md i samme PR som dette dokumentet.

## 1. Hva som har skjedd

Planen fra 23.11 (`epics.md` › Rekkefølge mot prøvetesten) hadde 25 stories før prøvetesten rundt 27.11, og 9 stories, med hele Epic 4, fra 28. til 30.11. Planen sa selv at gruppen måtte vurdere om datoene holdt. Ingen av milepælene holdt:

- **Prøvetesten rundt 27.11 er ikke gjort.** Den trenger hele Epic 2 og Story 3.1–3.3 og 3.5.
- **Epic 2 er ikke flettet.** 2.1–2.4 og 2.6 er på `main`. 2.5 (#48) og 2.7–2.11 (#39–#44) er åpne. Idun svarte på alle punktene i gjennomgangene 26.11 (siste 23:13). Siden har de ventet på ny gjennomgang i fire dager.
- **Epic 3 og Epic 4 er ikke startet.** Ingen branch, ingen kode.
- **Trinn 1–3 er ikke testet** ved kuttmøtet 30.11.
- **Introduksjonen til brukertesten** (PRD §9 nr. 4) er ikke avgjort, og `.docs/brukertest/` finnes ikke.

**Type:** tid og kapasitet, ikke teknikk. Ingenting som er bygd, er feil eller må gjøres om. Årsakene er en for tett plan og at gjennomgangene ble en flaskehals med én gjennomgåer for seks PR-er.

## 2. Konsekvenser

### Epics

| Epic | Konsekvens |
|---|---|
| 1 | Ingen. Ferdig og flettet (1.1–1.13). |
| 2 | Innholdet står. Seks PR-er må gjennomgås og flettes. |
| 3 | Innholdet står. Nye datoer. 3.4 kan gjøres før prøvetesten, som EXPERIENCE.md sier. |
| 4 | Innholdet står. Bygges samtidig med Epic 3, fordi brukertesten bare bruker trinn 1–2 (PRD §8.1). Får reserverekkefølge og sjekkpunkt 9.12. |
| 5 og 6 | Startes ikke i v1 (PRD §7.1: trinn 1–3 ikke testet 30.11). Storyene står som grunnlag for en senere versjon. |

### Dokumenter

| Dokument | Hva endres |
|---|---|
| PRD | §7.1 (kuttbeslutningen), §8.1 (datoer), §9 nr. 4 (frist). MVP og minstekrav er uendret. |
| `epics.md` | Datoene, ny plan etter kuttmøtet, status for Epic 5 og 6, datoene i Epic 3 og Story 3.5. |
| EXPERIENCE.md | Datoene i Brukertest og fristene i Åpne designbeslutninger 1 og 2. |
| Arkitektur | Ingen. AD-17 har ingen datoer. Byggflagget `VITE_KAPASITET` innføres i Epic 5 og lages derfor ikke. Vilkåret i Story 3.5 slår da aldri til. |
| Kode, testdata, Vercel | Ingen. |

## 3. Anbefalt vei

**Hybrid:** direkte justering av plan og rekkefølge, med kuttet av trinn 4 og 5 ført inn som besluttet etter PRD-ens egen regel, og en reserverekkefølge for Epic 4.

| Alternativ | Vurdering |
|---|---|
| Direkte justering (nye datoer, samme stories) | Mulig. Lav innsats, middels risiko fordi marginen før 15.12 er liten. |
| Tilbakerulling | Ikke aktuelt. Ingenting som er bygd, er feil. |
| Ny vurdering av MVP | Delvis. Kuttet av trinn 4 og 5 følger allerede av PRD §7.1. Å kutte i Epic 4 bryter minstekravet (FR-1–FR-23) og brukes bare som reserve etter sjekkpunktet 9.12. |

**Kostnaden** er at det blir fire dager til rettelser etter brukertesten (11.–14.12), ikke åtte. Det står åpent i PRD §8.1 og bør nevnes i rapporten.

**Risiko:**

- Gjennomgangene stopper igjen. Tiltak: regelen om ett døgn (del 4, forslag 4).
- Epic 3 blir ikke ferdig til 4.12. Da flyttes prøvetesten, ikke brukertesten. Prøvetesten kan i verste fall gjøres søndag 6.12.
- Epic 4 blir ikke ferdig. Tiltak: reserverekkefølgen og sjekkpunktet 9.12.

## 4. Endringsforslag

Alle seks er godkjent av Sebastian 30.11.

### Forslag 1: PRD §7.1, kuttbeslutningen

Etter avsnittet «Kuttbeslutning 30. november 2026», som står uendret, kommer et nytt avsnitt:

> **Kuttmøtet 30. november 2026 besluttet:** Trinn 1–3 var ikke testet. Trinn 2 (forklaringene) og trinn 3 var ikke bygd, og deler av trinn 1 lå til gjennomgang. Trinn 4 og 5 startes derfor ikke i v1, og FR-24–FR-26 og FR-30–FR-34 blir stående som beskrevet for en senere versjon. Minstekravet for innlevering er uendret. Ny plan for trinn 1–3 og brukertesten står i `sprint-change-proposal-2026-11-30.md`.

`updated: 2026-11-30`. FR-ene står i §4, så nummerene og henvisningene holder. De flyttes ikke til §7.2.

### Forslag 2: PRD §8.1, datoene for prøvetest og brukertest

**Før:**

> - **Tid:** Brukertesten gjennomføres 2.–7. desember 2026, etter kuttbeslutningen 30. november (§7.1). Da er det åtte dager igjen til fristen for rettelser.
> - **Prøvetest:** Rundt 27. november løser et gruppemedlem oppgavene som en prøve, for å se at introduksjonen og oppgavene fungerer. Prøvetesten teller ikke med i resultatet.

**Etter:**

> - **Tid:** Brukertesten gjennomføres 7.–10. desember 2026. Datoen ble flyttet fra 2.–7. desember på kuttmøtet 30. november (§7.1), fordi forklaringene (trinn 2) ikke var bygd. Etter siste test er det fire dager igjen til fristen for rettelser og dokumentasjon (11.–14. desember).
> - **Prøvetest:** Lørdag 5. desember løser et gruppemedlem oppgavene som en prøve, for å se at introduksjonen og oppgavene fungerer. Prøvetesten teller ikke med i resultatet.

### Forslag 3: PRD §9 nr. 4, fristen for introduksjonen

**Før:** «**Tas opp:** i UX-steget, før prøvetesten rundt 27. november.»

**Etter:** «**Tas opp:** innen fredag 4. desember, før prøvetesten 5. desember (§8.1). Forslaget står i EXPERIENCE.md › Brukertest.»

### Forslag 4: `epics.md`, ny plan etter kuttmøtet

**«Datoer som styrer rekkefølgen»**, før:

> - Skjermene for trinn 1–2 (resultattabell, eksepsjoner, bestillingsforslag, forklaringspanel) klare før prøvetesten rundt 27.11.
> - Trinn 1–3 testet innen kuttmøtet 30.11. Gruppen avgjør da om trinn 4 og 5 startes.
> - Brukertest 2.–7.12 med trinn 1–2. Rettelser etter brukertesten går foran trinn 4.
> - Innlevering 15.12.2026 kl. 15:00.

Etter:

> - Kuttmøtet 30.11: trinn 1–3 var ikke testet, så trinn 4 og 5 startes ikke (PRD §7.1). Ny plan: «Ny plan etter kuttmøtet 30.11» under.
> - Skjermene for trinn 1–2 (resultattabell, eksepsjoner, bestillingsforslag, forklaringspanel) klare før prøvetesten 5.12.
> - Brukertest 7.–10.12 med trinn 1–2. Rettelser etter brukertesten går foran alt annet.
> - Innlevering 15.12.2026 kl. 15:00.

**«Rekkefølge mot prøvetesten»** får overskriften «Rekkefølge mot prøvetesten (opprinnelig plan 23.11, erstattet 30.11)». Teksten står, så endringen kan spores. De to punktene under «Til gruppen (ikke avgjort her)» får «(Avgjort 30.11: se under.)».

**Ny underseksjon** etter den:

> ### Ny plan etter kuttmøtet 30.11
>
> Trinn 1–3 var ikke testet 30.11: 2.5 og 2.7–2.11 lå til ny gjennomgang, og Epic 3 og 4 var ikke startet. Trinn 4 og 5 startes ikke (PRD §7.1). Epic 3 og Epic 4 bygges samtidig, fordi brukertesten bare trenger trinn 1–2 (PRD §8.1). Grunnlag: `sprint-change-proposal-2026-11-30.md`.
>
> | Når | Hva |
> |---|---|
> | Ti 1.12 | 2.5 og 2.7–2.11 flettet til `main` |
> | 2.–4.12 | Epic 3: 3.1 → 3.2 → 3.3 |
> | 1.–8.12 | Epic 4, samtidig: 4.1 og 4.2 → 4.3 og 4.4 → 4.5 |
> | Fr 4.12 | 3.4 tastatur- og NVDA-test. Introduksjonen til brukertesten godkjent (PRD §9 nr. 4) |
> | Lø 5.12 | 3.5: brukertestbygget og prøvetesten |
> | 7.–10.12 | Brukertest, med `brukertest`-branchen frosset |
> | On 9.12 | Sjekkpunkt for Epic 4 (se reserverekkefølge) |
> | 11.–14.12 | Rettelser etter brukertesten, `brukertest-resultat.md` og rapport |
> | Ti 15.12 | Innlevering kl. 15:00 |
>
> **Gjennomgang (AD-18):** En PR som har ventet mer enn ett døgn på ny gjennomgang etter at forfatteren har svart, kan gjennomgås og godkjennes av hvem som helst andre i gruppen. Den første gjennomgåeren får beskjed.
>
> **Reserverekkefølge for Epic 4:** Målet er fortsatt hele minstekravet (FR-1–FR-23). Ligger Epic 4 etter på sjekkpunktet 9.12, bygges det i denne rekkefølgen, og det som kommer sist, kuttes først: 4.1 Husk siste kjøring → 4.5 Eksport (FR-22, arket Sammenligning bare hvis 4.2 er ferdig) → 4.2 Sammenligning i kjernen → 4.3 Endringer på Resultat → 4.4 Lagrede kjøringer. Et kutt i Epic 4 bryter minstekravet. Det avgjøres av gruppen og står i rapporten.
>
> **3.4 før prøvetesten:** Tastatur- og NVDA-testen gjøres før prøvetesten, slik EXPERIENCE.md sier.

`updated: '2026-11-30'`.

### Forslag 5: `epics.md`, datoer og status for Epic 5 og 6

| Linje | Hvor | Før | Etter |
|---|---|---|---|
| 143 | AD-17-sammendraget | Brukertesten 2.–7.12 bruker branchen `brukertest` | Brukertesten 7.–10.12 (flyttet fra 2.–7.12 på kuttmøtet 30.11) bruker branchen `brukertest` |
| 213 | UX-DR36 | fast adresse … for 2.–7.12 | fast adresse … for 7.–10.12 |
| 258 | Epic-liste | …prøvetesten rundt 27.11 (Epic 1–3), kuttmøtet 30.11 (Epic 4) og brukertesten 2.–7.12. | …prøvetesten 5.12 (Epic 1–3), sjekkpunktet 9.12 (Epic 4) og brukertesten 7.–10.12. Datoene ble flyttet på kuttmøtet 30.11. |
| 261 | Diagrammet | (trinn 1–2, før prøvetesten rundt 27.11) | (trinn 1–2, før prøvetesten 5.12) |
| 262 | Diagrammet | (trinn 3, testet innen 30.11) | (trinn 3, samtidig med Epic 3, sjekkpunkt 9.12) |
| 263–264 | Diagrammet, Epic 5 og 6 | (trinn 4, …) / (trinn 5, …) | det samme, med «ikke startet i v1» |
| 299, 305 | Epic-oversikten, Epic 5 og 6 | …kuttes først. | …kuttes først. **Ikke startet i v1** (kuttmøtet 30.11, PRD §7.1). |
| 1223 | Innledningen til Epic 3 | …prøvetesten rundt 27.11. | …prøvetesten 5.12. |
| 1369 | Story 3.5 | …som ikke endres 2.–7.12… | …som ikke endres 7.–10.12… |
| 1378 | Story 3.5 | …prøvetesten gjøres rundt 27.11… | …prøvetesten gjøres lørdag 5.12… |
| 1565, 1709 | Innledningen til Epic 5 og 6 | (uendret) | Ny linje: **Status 30.11:** Ikke startet i v1. Kuttmøtet fant at trinn 1–3 ikke var testet (PRD §7.1). Storyene står som grunnlag for en senere versjon. |

Linje 338 hører til den opprinnelige planen og står uendret.

### Forslag 6: EXPERIENCE.md, brukertesten

| Linje | Før | Etter |
|---|---|---|
| 365 | …skal avgjøres av gruppen før prøvetesten rundt 27.11. | …skal avgjøres av gruppen innen 4.12, før prøvetesten 5.12. |
| 369 | 1. **Testbygg:** én fast adresse for 2.–7.12… | 1. **Testbygg:** én fast adresse for 7.–10.12 (flyttet på kuttmøtet 30.11)… |
| 370 | 2. **Prøvetest** rundt 27.11 med full prosedyre… | 2. **Prøvetest** lørdag 5.12 med full prosedyre… |
| 432 | Spørsmål 1, frist: **Før prøvetesten, rundt 27.11** | **Innen 4.12, før prøvetesten 5.12** |
| 433 | Spørsmål 2, frist: **Før prøvetesten, rundt 27.11** | **Innen 4.12, før prøvetesten 5.12** |

## 5. Overlevering

**Omfang: moderat.** Planen og rekkefølgen endres, men ikke kravene, arkitekturen eller storyene.

| Hvem | Ansvar | Frist |
|---|---|---|
| Gruppen på kuttmøtet | Godkjenne forslaget, fordele Epic 3, Epic 4 og gjennomgangene, og avgjøre hvem som gjør prøvetesten (EXPERIENCE.md, spørsmål 2) | 30.11 |
| Sebastian | Føre forslag 1–6 inn i PRD, `epics.md` og EXPERIENCE.md etter godkjenningen, og PR til `main` | 1.12 |
| Gjennomgåer for #39–#44 og #48 | Ny gjennomgang og godkjenning. Etter ett døgn kan hvem som helst andre i gruppen ta den (forslag 4) | 1.12 |
| Utvikler (`bmad-build`) | Epic 3: 3.1 → 3.2 → 3.3, deretter 3.4 og 3.5 | 4.–5.12 |
| Utvikler (`bmad-build`) | Epic 4 samtidig, i rekkefølgen fra forslag 4 | 8.12, sjekkpunkt 9.12 |
| Gruppen | Godkjenne introduksjonen til brukertesten (PRD §9 nr. 4) | 4.12 |

Valgfritt: `bmad-sprint-planning` («generate sprint plan») kan lage `sprint-status.yaml` fra `epics.md` når endringene er ført inn, så framdriften kan følges utenfor PR-listen.

**Når er det lyktes:**

- 1.12: 2.5 og 2.7–2.11 er flettet til `main`.
- 4.12: 3.1–3.4 er flettet, og introduksjonen er godkjent.
- 5.12: prøvetesten er gjort, og `.docs/brukertest/brukertest-resultat.md` finnes.
- 7.–10.12: 4–8 testpersoner har testet på den frosne `brukertest`-adressen.
- 9.12: Epic 4 er i rute, eller gruppen har brukt reserverekkefølgen.
- 15.12: FR-1–FR-23 og FR-27–FR-29 er ferdige og består SM-1, SM-2 og SM-4.
