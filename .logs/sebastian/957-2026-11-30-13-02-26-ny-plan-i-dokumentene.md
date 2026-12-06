# Ny plan etter kuttmøtet i dokumentene

## 2026-11-30 kl. 13:02 — Sebastian

### Oppgave
Sebastian ba meg starte med punkt 1 i anbefalingen fra `bmad-help`: føre forslag 1–6 fra sprint change proposal 2026-11-30 inn i PRD, `epics.md` og EXPERIENCE.md, og lage PR til `main` innen 1.12. Utgangspunktet er at gruppen godkjenner forslaget.

### Plan
- Ny branch `docs/sprint-change-2026-11-30` fra `origin/main`, med forslaget (7fe4c28) cherry-picket inn (3eeac14).
- Endringene ført inn ordrett fra del 4 i `.docs/planning-artifacts/sprint-change-proposal-2026-11-30.md`, med skript som krever nøyaktig ett treff per erstatning.
- Søk etter gamle datoer («2.–7.12», «rundt 27.11») i resten av `.docs`.
- PR som utkast, som merkes klar når gruppen har godkjent.

### Resultat
- Commit acfe2f8 på `docs/sprint-change-2026-11-30`, pushet. [PR #49](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/49) er opprettet som utkast mot `main`.
- PRD: §7.1 kuttmøtets beslutning, §8.1 brukertest 7.–10.12 og prøvetest 5.12, §9 nr. 4 frist 4.12, og `updated`.
- `epics.md`:
  - Datoene.
  - «Rekkefølge mot prøvetesten» er merket som erstattet, og «Til gruppen» som avgjort.
  - Ny seksjon «Ny plan etter kuttmøtet 30.11» med tidsplan, ettdøgnsregelen og reserverekkefølgen for Epic 4.
  - AD-17-sammendraget, UX-DR36, epic-listen og diagrammet er oppdatert.
  - Epic 5 og 6 er merket «Ikke startet i v1».
  - Datoene i Epic 3 og Story 3.5.
- EXPERIENCE.md: Brukertest og Åpne designbeslutninger 1 og 2.
- Utover forslaget, samme datoendring:
  - UX-DR36 («Prøvetest rundt 27.11»).
  - EXPERIENCE.md › Omfang.
  - Ordbanken (Brukertest).
  - Arkitekturen AD-17, med linje i kap. 12 Endringer. Forslaget sa at arkitekturen ikke hadde datoer, men AD-17 hadde én.
- Ikke endret med vilje: addendumet til PRD-en, `kilder.md`, `avvik-mot-prd.md`, `epic-*-context.md` og den opprinnelige planen 23.11 i `epics.md`. Dette står i PR-en.
- `Sebastian/Branch` er uendret. Arbeidet ble gjort på den nye branchen.

### Åpne punkter
- Merk PR #49 klar og flett den når gruppen har godkjent sprint change proposal (ett review, AD-18).
- Når forslaget er godkjent: sett `status` i `sprint-change-proposal-2026-11-30.md` til godkjent av gruppen.

## 2026-11-30 kl. 17:38 — Sebastian

### Oppgave
Gruppen godkjente sprint change proposal på kuttmøtet. Sebastian ba meg føre inn forslag 1–6.

### Plan
- Forslag 1–6 var allerede ført inn på `docs/sprint-change-2026-11-30` (PR #49, se økta over). Jeg kontrollerte at alle seks finnes, og at ingen gamle datoer står igjen.
- Godkjenningen føres inn i forslaget i et midlertidig worktree, så `Sebastian/Branch` ikke berøres.
- PR #49 merkes klar, men flettes ikke (AD-18: en annen i gruppen godkjenner).

### Resultat
- Kontrollert: forslag 1–6 står i `prd.md`, `epics.md` og EXPERIENCE.md. `2.–7.12` står bare som «flyttet fra» i AD-17-sammendraget. Branchen fletter uten konflikter mot `main` (b6e99bd, med 2.7 og 2.8).
- Commit ea64283 på `docs/sprint-change-2026-11-30`, pushet: `status: godkjent av gruppen på kuttmøtet 30.11`, og innledningen sier at gruppen godkjente forslaget, og at endringene er i samme PR.
- PR #49 er merket klar for gjennomgang. Ingen gjennomgåer er satt.

### Åpne punkter
- Flett PR #49 når en annen i gruppen har godkjent den (AD-18).
- Før inn i `epics.md` hvem som fikk Epic 3, Epic 4 og gjennomgangene på kuttmøtet, og hvem som gjør prøvetesten (EXPERIENCE.md, spørsmål 2). Fordelingen er ikke gitt til Claude.
