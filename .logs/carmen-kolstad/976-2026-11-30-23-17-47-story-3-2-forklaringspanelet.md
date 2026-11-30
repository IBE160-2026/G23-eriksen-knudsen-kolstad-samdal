# Story 3.2: Forklaringspanelet

## 2026-11-30 kl. 23:17 — Carmen Kolstad

### Oppgave
Bygge forklaringspanelet (Story 3.2, FR-18, UX-DR26) med BMAD Build mot den flettede kontrakten fra Story 3.1, og så commite, pushe og lage PR mot main. Før byggingen gikk vi gjennom PR #53 (3.1) og PR #54 (virtualisering) og testet #54 med ekte data.

### Plan
- Analyse av 3.2 mot PRD, epics, arkitektur og EXPERIENCE. Beslutningene (B1–B4, `valgt` beholdes) er ført inn i spec-en.
- Gjennomgang av PR #53 i to runder. Kontrakten: import rett fra `tekster/forklaring.ts` og `forklarCelle(del, rad, uke, resultat.deler)`.
- Vurdering og teknisk test av PR #54: fokusfeil ved PageUp og kolonnebredder som skifter, utskrift med tomme sider. Funnene er gitt til Carmen som forslag til kommentar.
- BMAD Build. Plan: [spec-3-2-forklaringspanelet.md](../../.docs/implementation-artifacts/spec-3-2-forklaringspanelet.md).
  - Grenen ble spolt fram til main (`67d1c42`, med 3.1) med `--ff-only`.
  - Spec-en ble gjennomgått og godkjent, og så bygget.
  - Gjennomgang med tre lag ga 20 funn: 9 rettet og 11 avvist med begrunnelse (Review Triage Log i spec-en).
  - Uavhengig kvalitetssikring fant én blokkerende feil, som er rettet: ukeoverskriften havnet bak kjøringslinjen etter Ctrl+End når panelet var et ark.

### Resultat
- **Commit `95e3cb7`** («Story 3.2: Forklaringspanelet») på `story/3.2-forklaringspanelet`:
  - Nye filer: `src/ui/forklaringspanel/` (`Forklaringspanel.tsx`, `Eksepsjonskort.tsx`, `Kunngjoring.tsx`).
  - Endret: `Resultattabell.tsx` (`mal` ved siden av `valgt`, `apne`, `folgMal`, `lukk`, `folgHenvisning`), `tabell-modell.ts` (`Forklaringsmal`, `malFraPlass`, `plassFraMal`, `henvisningsplass`, `eksepsjonerFor`, generisk `valgEtterFilter`), `rull.ts` (arket som nederkant), `sider.css` (panel, ark under 1200 px, `:has()`), `nb.ts` (`resultat.panel`) og ordbanken (Forklaringsmål, Ark, Kunngjøring).
  - Tester: `tests/ui/forklaringspanel.test.ts` og `e2e/forklaringspanel.spec.ts` (22 tester per nettleser, også regresjonstester for 1024, 800 og 150 % zoom).
- `DelTbody`, `Resultatside`, `tekster/forklaring.ts` og testene fra Epic 2 er uendret.
- **Verifisert:**
  - vitest 1459/1459, `tsc`, lint og build grønne.
  - `test:e2e` 271 bestått. Én upload-test i Firefox (`opplasting.spec.ts:402`, fildialog) var ustabil og besto 5 av 5 ved ny kjøring.
  - Panelet ble tegnet for alle 3 166 mål i testeksempel 01–05 uten feil.
  - Med #54 flettet inn i en egen kopi: vitest 1472/1472 og e2e 276/276.
- `epic-3-context.md` er holdt utenfor PR-en (generert BMAD-kontekst, ikke en leveranse).

### Åpne punkter
- D1: epics.md (Story 3.2) sier «under 900 px eller `prefers-reduced-motion`» gir ark. 3.2 følger EXPERIENCE og DESIGN (redusert bevegelse fjerner bare glidingen). Gruppen må bekrefte, eller rette epics.md.
- D5: panelet blir et ark under 1200 px, ikke 900 px som i DESIGN.md (Carmens beslutning 30.11). Ikke godkjent av gruppen ennå.
- G1: en henvisning til en del filteret «Vis bare kritiske deler» skjuler, er midlertidig ren tekst med «(skjult av filteret)». Gruppen må velge (a) slå av filteret eller (b) ren tekst.
- Høy zoom (3.4): delens felt (192 px) er delvis bak arket ved 150–200 % zoom (oppfyller WCAG 2.4.11 AA, men ikke UX-DR22 ordrett). Ved 1366 × 630 med 200 % zoom er arket bare 77 px.
- Esc lukker panelet bare med fokus i tabellen eller panelet. Prøvetesten nullstilles med Esc (EXPERIENCE l.385). Tas med i 3.3/3.5 eller i instruksen til den som leder testen.
- NVDA-test av panelet og kunngjøringen i 3.4.
- PR #54 gir flettekonflikter i `Resultattabell.tsx` og `tabell-modell.ts` (behold begge sidene, én konflikt deler en avsluttende `}`).
