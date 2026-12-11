# Nyeste UX: Odas v3 med mørk Design B

## 2026-11-19 kl. 21:35 — Carmen Kolstad (etterdokumentert 2026-11-22)

> **Skrevet i ettertid 2026-11-22 kl. 22:06**, ut fra commit, README og filtider. Det ble ikke skrevet sesjonslogg samme dag. Prompter, mellomsteg og hvilke forslag fra Claude Code som ble endret eller avvist, er ikke dokumentert og er derfor ikke tatt med.

### Oppgave
Ifølge commit-meldingen og README: lage en kopi av Odas UX-prototype 17.11 versjon 3 med det mørke temaet fra Carmens Design B, uten å endre Odas original. Selve forespørselen til Claude Code er ikke lagret.

### Plan
Ikke dokumentert. README viser i ettertid at struktur, innhold og logikk skulle være Odas, og at bare det visuelle skulle komme fra Design B.

### Resultat
- **Commit `d12fc23`** (19.11 kl. 21:35, `Co-Authored-By: Claude Opus 5.5`): `ux/Nyeste-UX/` med `index.html`, `data.js` og `README.md`.
  - Kilde: Odas `ux-prototype-2026-11-17-v3` på `origin/Oda/Branch`, commit `0200f22`.
  - Fra Oda: struktur, sider, tekster, valg og logikk, inkludert Prototypevalg U1–U14. `data.js` er en uendret kopi.
  - Fra Carmen: mørkt tema med fargene fra `COSI-MRP-UX-v3-Design-B` ([987](987-2026-11-16-18-47-08-ux-samlet-prototype-og-design-b.md)).
  - README: «Forslag, ikke godkjent av gruppen.» PRD-en og ordbanken er autoritative.
  - Avklares med gruppen ifølge README: helt mørk eller lys bakgrunn, mørk som standard mot DESIGN.md, og avvikene fra Odas v3 mot PRD-en (U14, U5, ord som mangler i ordbanken).
- **Bare lokalt, ikke i Git:** `ux/COSI-MRP-UX-v4-Oda-Design-B-mork/` (filtid 19.11 kl. 21:28–21:31), med samme kilder ifølge README. Den ser ut til å være en tidligere versjon av `Nyeste-UX`, men det er ikke dokumentert.
- **Samme dag i main:** Odas prototype v3 ble flettet inn med PR #15 (19.11 kl. 21:34). Carmens kopi bygger på commiten fra Oda/Branch, ikke på main.

**Hva som skjedde senere (dokumentert andre steder):**
- 21.11 ble `Nyeste-UX` brukt som rådgivende UX-grunnlag i Carmens arkitektur ([988](988-2026-11-21-14-52-55-arkitektur-ad1-ad8-og-spine.md)).
- 22.11 meldte Carmen at gruppen har valgt Odas v3 på main som felles UX-grunnlag. Ifølge Odas README godkjente gruppen lys som standard og mørk som valg (U7). Oda la de felles UX-dokumentene i main (PR #17). `Nyeste-UX` forblir et individuelt forslag, og den mørke standardvarianten ble ikke valgt. Se [985](985-2026-11-22-22-06-00-felles-arkitektur-og-ux-vedtak-22-11.md).

### Åpne punkter
- Ingen nye.
