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
