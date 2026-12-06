# Review av PR #67 (Story 4.2: Sammenligning i kjernen)

## 2026-12-04 kl. 08:13 — Sebastian

### Oppgave
Sebastian ba om code review av #67 (Iduns Story 4.2) og fikk anbefalingen sin lagt inn som kommentar i PR-en.

### Plan
- `bmad-code-review` på `origin/main...origin/story/4.2-sammenligning` (`97fd37c` og `7f7acb1`). #67 bygger rett på `main`.
- Modus `full` mot `spec-4-2-sammenligning-i-kjernen.md` (draft), Story 4.2 og 4.3 i `epics.md`, AD-3, AD-10, AD-11 og fasit 03.
- Fire reviewere som subagenter. Verification Gap og Acceptance Auditor kjørte testene i midlertidige worktrees. Begge er fjernet, og `node_modules` er urørt.

### Resultat
- Ingen brudd på akseptkriteriene. Begge retningene stemmer med fasit 03, og `tsc` og testene er grønne.
- Triage: 2 beslutninger, 8 rettinger, 2 utsatt og 9 forkastet.
- **Beslutningene:**
  - **D1:** typeendringen `forrigeTidspunkt` (S5) ligger i samme PR som koden. Det strider mot AD-3, som krever en egen PR for `typer.ts` som flettes først. S1–S5 er ikke godkjent.
  - **D2:** et forslag som har flyttet uke, står ikke alltid rett under hverandre (S1). Det strider mot AC-en i Story 4.3.
- **Rettingene:**
  1. `forrigeTidspunkt` er ikke testet. Med `ny.tidspunkt` er alle 1518 testene fortsatt grønne.
  2. `SAMMENLIGNING_03_TIL_02` har feil `forrigeTidspunkt`.
  3. Rekkefølgen etter den nye stykklisten (S1, S2, S4) er ikke låst med en test. Med den gamle rekkefølgen først er testene fortsatt grønne.
  4. Testen for «hele delen» før uke 1 er svak.
  5. Fasittesten bygger kjeden selv i stedet for å bruke `lagBestillingsplan`.
  6. Kommentaren i `fasit-leser` er halvveis oppdatert.
  7. Formatet på `forrigeTidspunkt` er ikke beskrevet.
  8. Oppføringen «Før/etter-sammenligning» i ordbanken er ufullstendig.
- **Sebastian anbefalte A på begge:**
  - D1: skill ut `forrigeTidspunkt` i en egen PR som godkjennes av Idun og Carmen. Gruppen godkjenner S1–S4, og Sebastian sier ja til S1–S4 og selve S5.
  - D2: behold S1, og skriv forbeholdet inn i AC-en for 4.3 i `epics.md`.
- Lagt inn som review-kommentar (COMMENTED) på #67, 07:12Z: https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/67

### Åpne punkter
- Idun skiller ut `forrigeTidspunkt` i en egen PR for `typer.ts`, som Carmen og Idun godkjenner, og retter punkt 1–8 i #67. Gruppen godkjenner S1–S4.
- Forbeholdet for et forslag som har flyttet uke, må skrives inn i AC-en for Story 4.3 i `epics.md` (D2: A).
- Fasittesten for 4.2 bør bruke `lagUtdrag` når 4.1 er flettet.
- 4.3 trenger en test for at forrige kjøring hentes for riktig ferdigprodukt.
- #68 og #69 (4.3 og 4.4) har ingen review ennå. Sjekkpunktet er 9.12.
