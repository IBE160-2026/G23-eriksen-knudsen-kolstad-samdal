# Story 2.11: Bestillingsforslag med ukefilter

## 2026-11-27 kl. 01:00 — Idun-Samdal

### Oppgave
Bygge Story 2.11 (bestillingsforslag med ukefilter) og sette den til kontroll hos Carmen.

### Plan
- Liste med fast høyde og egen rulling, ukefilter med antall, forfalt-knapp som hopper til delen (`hoppTilDel` fra 2.10), og meldingene for tom uke og kjøring uten forslag.
- Modell for antall per uke og filter som ren logikk (`forslag-modell.ts`).
- Gren `story/2.11-bestillingsforslag` fra `story/2.10-kritiske-deler`.

### Resultat
- Nytt: `Bestillingsforslag.tsx`, `forslag-modell.ts`, `tests/ui/bestillingsforslag.test.ts`, `e2e/bestillingsforslag.spec.ts` (`test.fixme` til 2.5). Endret: `Resultatside.tsx`, `nb.ts`, `sider.css`, og en test fra 2.6. `vitest` 1077/1077, `tsc`, lint og build uten feil.
- Prøvd i Chromium med en midlertidig testside (slettet etterpå), 5 og 40 forslag: filter, tom uke, «Vis alle uker», tallboksene uendret, forfalt-knappen hopper til riktig celle, klikk på raden utenom knappen gjør ingenting, fast høyde og rulling. Funn: statuslinjen «Viser N av 40» skjøv innholdet under 29 px; plassen er nå reservert.
- Commit på `story/2.11-bestillingsforslag`, pushet. PR: https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/44 med base `story/2.10-kritiske-deler` (reviewer: carmenkolstad). Jeg skrev først #43 i beskrivelsen, men #43 er Story 2.1; rettet til #44.
- Alle skjermstoriene i Epic 2 (2.6–2.11) er nå sendt til kontroll.

### Åpne punkter
- PR #44 venter på Carmen. Den er stablet på #42, #41, #40, #39 og #38: flett i rekkefølgen #38, #39, #40, #41, #42, #44.
- Skru på Playwright-testene i `e2e/bestillingsforslag.spec.ts` når Story 2.5 er flettet inn, og kontroller listen mot arket Bestillingsforslag i fasit 01 (25 i uke 2 for 300-002 Rygg, 175 hjul med «! 50 forfalt»).
- Når en uke ikke har forslag, forsvinner listen og siden under flytter seg opp. Avgjør om den faste høyden skal beholdes med en tom boks.
- Piltast mellom ukeknappene er ikke bygget (de er `aria-pressed`-knapper, ikke radioknapper).
- Listeområdet har `tabindex="0"` (ekstra tabulatorstopp) så tastaturet kan rulle det.
- Kjeden av stablede PR-er (#38–#44) må flettes i rekkefølge, og Playwright må kjøres for hele Epic 2 når 2.5 er inne.
