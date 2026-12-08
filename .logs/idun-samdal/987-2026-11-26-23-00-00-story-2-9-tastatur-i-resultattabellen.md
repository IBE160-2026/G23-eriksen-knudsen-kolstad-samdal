# Story 2.9: Tastatur i resultattabellen

## 2026-11-26 kl. 23:00 — Idun-Samdal

### Oppgave
Bygge Story 2.9 (tastatur i resultattabellen) og sette den til kontroll hos Carmen.

### Plan
- WAI-ARIA grid på den ekte `<table>` med roving tabindex (én tabulatorstopp).
- Navigasjon som ren funksjon (`flytt`) i `tabell-modell.ts`, så den kan testes alene.
- Rulling uten at cellen havner bak ukeoverskriften, venstrekolonnene eller kjøringslinjen (`rull.ts`).
- Navn for skjermleseren bare på cellen med tabulatorstoppet, for å unngå titusener av attributter med 1000 rader.
- Gren `story/2.9-tastatur-i-resultattabellen` fra `story/2.8-ytelse-1000-rader`.

### Resultat
- Endret: `Resultattabell.tsx`, `DelTbody.tsx`, `tabell-modell.ts`, `nb.ts`, `sider.css`. Nytt: `rull.ts`, `tests/ui/resultattabell-tastatur.test.ts`, `e2e/resultattabell-tastatur.spec.ts` (`test.fixme` til 2.5). `vitest` 1036/1036, `tsc`, lint og build uten feil.
- Prøvd i Chromium med en midlertidig testside (slettet etterpå) mot en syntetisk `Resultat` (9 og 651 deler) i 1366 × 768, 1366 × 630 og 1000 × 630: tabulator, alle tastene, Enter og mellomrom, filter og WCAG 2.4.11 (geometrisk og med `elementFromPoint`) gikk grønt. Tegningen av 1000 rader er uendret (320–620 ms).
- Commit på `story/2.9-tastatur-i-resultattabellen`, pushet. PR: https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/41 med base `story/2.8-ytelse-1000-rader` (reviewer: carmenkolstad).

### Åpne punkter
- PR #41 venter på Carmen. Den er stablet på #40, #39 og #38: flett i rekkefølgen #38, #39, #40, #41.
- Carmen bør bekrefte Ctrl+Home og Ctrl+End: de går til første og siste uke (datacellene), ikke til delens felt.
- Skru på Playwright-testene i `e2e/resultattabell-tastatur.spec.ts` når Story 2.5 er flettet inn, og prøv tastaturet gjennom den ekte appen.
- NVDA-testen (cirka 15 minutter) er ikke gjort og må gjøres før levering.
- Navnet for skjermleseren settes etter at tabulatorstoppet er flyttet, så et museklikk kan gi en celle uten navn første gang.
- Story 2.10 må flytte tabulatorstoppet og fokus til cellen med eksepsjonen (`setAktiv` i `Resultattabell.tsx`); tilstanden bør løftes opp da.
