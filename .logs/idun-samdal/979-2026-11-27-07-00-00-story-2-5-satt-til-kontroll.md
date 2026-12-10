# Story 2.5 satt til kontroll, og #45 oppdatert etter at #47 ble flettet

## 2026-11-27 kl. 07:00 — Idun-Samdal

### Oppgave
Sette Story 2.5 til kontroll hos Carmen. #47 (Story 2.2) er flettet, men #45 (Story 2.3) er det ikke.

### Plan
- Oppdatere #45 mot `main` (slå sammen fasit-leseren, la fasittestene gå gjennom den ekte `beregnBestillingsplan`), så 2.5 kan stables på #45.
- Rebase 2.5 fra den lokale basen `base/2.5-lokal` til #45.

### Resultat
- #45: `main` er merget inn, `tests/hjelpere/fasit-leser.ts` er slått sammen med Carmens leser fra #47 (45 linjer lagt til), og fasittestene kjører gjennom `beregnBestillingsplan`. 1169/1169 tester grønne. PR-beskrivelsen er oppdatert, og det er lagt en kommentar på PR-en.
- 2.5: `story/2.5-beregningen-i-kjoringen` er rebaset til én commit på #45, pushet. PR: https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/48 med base `story/2.3-eksepsjoner-og-kritiske-deler` (reviewer: carmenkolstad). 1182/1182 vitest, `tsc`, lint og build uten feil, og 64/64 Playwright i Chromium og Firefox for `beregning`, `worker` og `opplasting`.
- Funnene fra den samlede kjøringen (se loggen 980) er ikke rettet ennå i #38–#44.

### Åpne punkter
- #45 venter på Carmen, så #48 (2.5). Anbefalt rekkefølge: #45, #38, #48.
- Rett funnene fra loggen 980 (#41 Firefox-tabulatorstopp, #44 dobbel statusregion, #39 e2e-collision, foreldet e2e-test, mine e2e-spesifikasjoner) i de berørte grenene, og velg tiltak for NFR-5.
- Etter at #38 er flettet, må e2e-testen «Resultat sier at bestillingsplanen ikke er beregnet» i `opplasting.spec.ts` byttes ut.
