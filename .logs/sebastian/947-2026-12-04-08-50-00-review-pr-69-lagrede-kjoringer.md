# Review av PR #69 (Story 4.4: Lagrede kjøringer)

## 2026-12-04 kl. 08:50 — Sebastian

### Oppgave
Sebastian ba om code review av #69 (Iduns Story 4.4), den siste PR-en i Epic 4 uten review, og fikk anbefalingen sin lagt inn som kommentar i PR-en.

### Plan
- `bmad-code-review` på bare 4.4-commiten `48a5fc5` (mot `5bc5131`, toppen av 4.3). Modus `full` mot `spec-4-4-lagrede-kjoringer.md` (draft), Story 4.4, spec-en for 4.1, AD-10, FR-21, NFR-10 og EXPERIENCE.md/DESIGN.md.
- Sjekket at 4.4 og 4.5 fletter rent sammen (`git merge-tree 48a5fc5 76e39de`).
- Fire reviewere som subagenter. Verification Gap kjørte enhetstestene i en midlertidig worktree, som er fjernet, og `node_modules` er urørt.

### Resultat
- De funksjonelle akseptkriteriene er oppfylt, og de nye enhetstestene er grønne (25/25).
- Triage: 2 beslutninger, 6 rettinger, 0 utsatt og 9 forkastet.
- **D1:** L1–L7 er ikke godkjent.
  - L2 kunngjør meldingen to ganger (fokus og statusregion).
  - L3 skjuler kjøringer som ikke kan leses, så de ikke kan slettes (NFR-10).
  - L5-teksten står ikke i EXPERIENCE.md.
- **D2:** Sletter Kari den kjøringen som vises på Resultat, sier kjøringslinjen fortsatt «Lagret i nettleseren».
- **Rettingene:**
  1. Andre sletting blir ikke kunngjort (samme feil som punkt 1 i #70, bør bli en felles hjelper i `app/`).
  2. Spørsmålet er ikke koblet til knappene for skjermleser.
  3. «Slett» i bekreftelsen er primærknapp.
  4. En sletting som feiler, tømmer listen.
  5. L1 er ikke testet.
  6. L5 er ikke testet i UI-et.
- **Rettelse:** punkt 11 i reviewen av #70 («slett `lagringOgEksport`») var feil, fordi 4.4 fyller den. Rettelsen står i kommentaren på #69.
- **Sebastian anbefalte:**
  - D1: A. Godkjenn L1–L7, men L2 kunngjøres én gang gjennom statusregionen, med fokus til h1 eller neste «Slett». L5 skrives inn i EXPERIENCE.md, og L3 godtas for v1.
  - D2: A. Fjern kjøringen fra Resultat når den slettede er den som vises.
- Lagt inn som review-kommentar (COMMENTED) på #69, 07:49Z: https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/69
- Alle fem PR-ene i Epic 4 (#66–#70) har nå review fra Sebastian.

### Åpne punkter
- Idun retter punkt 1–6 i #69, og gjør endringene for D1: A og D2: A (fjern kjøringen fra Resultat ved sletting, med en e2e-test). Gruppen godkjenner L1–L7 med endringene, og L5-teksten skrives inn i EXPERIENCE.md.
- Rettelsen til punkt 11 i #70 står bare i kommentaren på #69. Idun må se den før hun retter #70.
