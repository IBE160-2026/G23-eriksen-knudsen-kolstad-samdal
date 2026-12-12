# Se resultattabellen (PR #39)

## 2026-11-30 kl. 12:37 — Odawol

### Oppgave
Oda vil lære å gjennomgå PR-er slik Sebastian gjør, og ville se resultattabellen fra PR #39 (Story 2.7) før gjennomgangen.

### Plan
- Forklarte Sebastians arbeidsmåte ut fra loggen hans (`../sebastian/964-2026-11-24-17-39-51-review-pr-26-stykklistestruktur.md`) og reviewene hans på PR #33: `bmad-review` med tre lenser, prober, kommentar først og godkjenning i andre runde.
- Pekte ut hva som bør være åpent: PR-en, Story 2.7 i epics.md, EXPERIENCE.md linje 163 og 27, DESIGN.md linje 387–389, AD-14 og ordbanken.
- Satte sammen PR #39 og PR #48 (Story 2.5) i et midlertidig worktree, fordi tabellen trenger beregningen fra 2.5. Bygde, startet `vite preview` på port 4174 og tok skjermbilder med testeksempel 01.

### Resultat
- Tabellen virker med ekte tall: 9 deler, seks rader per del, tegnforklaring, valgt celle med fet radnavn og uke, filteret «Vis bare kritiske deler» (4 av 9) og eksepsjonsmerkene ! og S i uke 1. Lys og mørk visning virker.
- Seksjonene Kritiske deler og Bestillingsforslag har bare overskrift (Story 2.10 og 2.11). Forklaringspanelet kommer i Epic 3.
- Skjermbildene med sjekkpunkter er publisert som en privat side: https://claude.ai/artifact/EqTQ5gdPzjYPVGj4i7jwTN
- Ingenting er pushet eller kommentert på GitHub. Worktreet ligger i midlertidig mappe og er ikke en del av repoet.

### Åpne punkter
- Gjennomgang av PR #39 er ikke gjort ennå. Spørsmål til den: står den blå bakgrunnen på uke 1 i DESIGN.md?
