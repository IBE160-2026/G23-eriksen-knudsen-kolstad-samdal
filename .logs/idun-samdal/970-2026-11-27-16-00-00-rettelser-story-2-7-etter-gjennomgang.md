# Rettelser i Story 2.7 (PR #39) etter Carmens gjennomgang

## 2026-11-27 kl. 16:00 — Idun-Samdal

### Oppgave
Behandle Carmens gjennomgang av PR #39 (Story 2.7, resultattabellen): F1 (e2e-testene), F2 (dupliserte React-nøkler) og et mindre punkt (to landemerker som heter «Resultattabell»). PR-en var også i konflikt, siden #38 er squash-flettet.

### Resultat
- Konflikten: `main` er merget inn med `-s ours`, og treet er satt til `main` pluss Story 2.7 alene (bygget ved å bruke 2.7-diffen på `main`). Ingen force-push. Basen er byttet til `main`, og diffen er 13 filer. PR-en er flettbar.
- F1: `goto('/#/ny-kjoring')`, `exact: true` for «Uke 1», markører telles bare i tabellen, og `feiloppsummering.spec.ts` bruker `exact: true` for ferdigproduktet (bildeteksten nevner det også). Testene er fortsatt `fixme` til #48 er flettet. Prøvd sammen med #48 i en lokal gren med `fixme` fjernet: hele `test:e2e` 184/184 (Chromium og Firefox).
- F2: nøkkelen til markørene er nå `kode-indeks` (også ved delens felt). Regresjonstesten går gjennom elementtreet til `DelTbody`, siden React advarer om like nøkler først ved DOM-oppdatering og ikke i `renderToStaticMarkup`. Den feiler med de gamle nøklene og går grønt med de nye.
- Landemerket: regionen med rulling heter etter `<caption>` (id `resultattabell-bildetekst`) og ikke etter seksjonsoverskriften.
- 1299/1299 vitest, `tsc`, lint og build. Pushet, kommentar lagt på PR-en, og Carmen er bedt om ny gjennomgang.

### Åpne punkter
- #39 venter på ny gjennomgang av Carmen.
- Fjern `fixme` i `e2e/resultattabell.spec.ts` når #48 er flettet.
- #40–#44 har samme konflikt (gammel 2.6-historikk) og må behandles på samme måte, med funnene fra loggen 980 (Firefox-tabulatorstopp i #41, dobbel statusregion i #44, NFR-5) og `goto('/')` i `fixme`-testene.
- #39 har fortsatt `tabindex="0"` på tabellregionen. #41 endrer det til `-1` (Firefox).
