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

## 2026-12-01 kl. 19:40 — Carmen Kolstad

### Oppgave
Kontrollere Odas rettelse i PR #54 (faste ukekolonner, `357fb89`), og etter at #54 ble flettet, gjøre Story 3.2 kompatibel med oppdatert main, oppdatere PR #56 og be Idun om ny gjennomgang.

### Plan
- Uavhengig kontroll av `357fb89` i en egen kopi (#54 + main, og #54 + #56).
- Gå gjennom Iduns kommentar på #56: Firefox-testen for panelet feilet 3 av 4 ganger hos henne (2,7–3,1 s mot 2 s) uten virtualisering, så #54 flettes først.
- Etter at #54 ble flettet (`9b3ce78`): `git merge --no-ff --no-commit origin/main`, konfliktene løst for hånd, alle testene kjørt, og så commit etter Carmens godkjenning.

### Resultat
- **Kontroll av #54 (`357fb89`):** anbefalt GODKJENN.
  - Ukekolonnene står fast ved rulling og filter.
  - 0 av 40 PageUp-trykk med skjult fokus (før 2 av 40).
  - Regresjonstesten feiler uten rettelsen.
  - Testeksempel 01–05 er identiske med main.
  - Kap. 12 dekker bestillingsforslagene og oppfølgingen i 3.4.
- **Merge-commit `c3842f2`** («Merge origin/main inn i story/3.2-forklaringspanelet (etter #54)»):
  - `Resultattabell.tsx`: toppkommentaren har begge avsnittene, importene er slått sammen (`formaterTall` og `Henvisning`), og panelets memoer står foran `tegnDel` og fyllradene.
  - `tabell-modell.ts`: virtualiseringsblokken først, så panelblokken, hver med sin avsluttende `}`.
- **Tester etter flettingen:**
  - `tsc`, lint og build grønne, vitest 1476/1476, og `test:e2e` 278 bestått i Chromium og Firefox (også Firefox-testen som feilet hos Idun).
  - Med `ytelse-1000.xlsx` åpnes panelet på 103–115 ms i Chromium og 171–236 ms i Firefox.
  - Ctrl+End og 40 × PageUp med panelet åpent ga ingen skjult fokus og ingen breddeendring.
  - En henvisning til en del som ikke var tegnet (100-900), tegner delen og flytter fokus dit.
- PR #56 er oppdatert, og Idun er bedt om ny gjennomgang.
- Lukket i `issues.md`: flettekonfliktene med #54.

### Åpne punkter
- D1, D5 og G1 er fortsatt åpne for gruppen. Idun støtter D1 (rette epics.md), D5 (med grensen ført inn i DESIGN.md) og G1 (ren tekst i v1). Oda og Sebastian har ikke svart. Ført i `issues.md` 30.11.
- Spec-en for 3.2 er ikke gjennomgått av gruppen, slik 3.1 ble (Iduns punkt 4). Oda og Sebastian bør bes om å se på den.
