# Virtualisert liste i Story 2.11 (PR #44)

## 2026-11-30 kl. 21:30 — Idun-Samdal

### Oppgave
SebbaMRs andre gjennomgang av #44 (17:02) ba om to ting før godkjenning: sette tilbake `fixme` (punkt 1) og løse at listen bryter ytelsestesten (NFR-5, punkt 2). Idun valgte å virtualisere listen (alternativ A) i stedet for å skrive det ned som kjent avvik.

### Resultat
- Punkt 1 gjelder ikke lenger: #48 er flettet, og grenen er `main` pluss 2.11 alene uten `fixme` i `bestillingsforslag.spec.ts`.
- Virtualisering: over 200 forslag tegnes bare radene i området pluss 10 rader buffer, med to tomme rader som holder høyden. Radhøyden måles i nettleseren. `synligeRader` er en ren funksjon i `forslag-modell.ts` med enhetstester. `aria-rowcount` og `aria-rowindex` er satt, og et ukebytte nullstiller rulleposisjonen.
- Nye e2e-tester med `ytelse-1000.xlsx`: bare et utvalg rader i DOM-en (under 100 av over 5000), siste rad vises ved rulling, og et ukebytte starter øverst. Under last feilet de først på tidsavbrudd, så ventetidene er økt til 15–20 s.
- Måling med `ytelse-1000.xlsx` alene: Chromium 2494, 1974 og 2258 ms (før listen var virtualisert: 3402, 3272 og 2745), altså tilbake på nivå med #42. Firefox: 6271, 3207 og 3058 ms. Firefox var over 3 s også før 2.11, så listen er ikke flaskehalsen der. Det er tegningen av tabellen (46 872 celler).
- 1385/1385 vitest, `tsc`, lint og full e2e 228 passert. De to som feilet var ytelsestesten (har `fixme` i PR-en, fjernet bare lokalt) og den forventede `oppstart`-testen.
- Pushet (`590470a`), kommentar på PR-en, og SebbaMR er bedt om ny gjennomgang. Oda og Carmen står også som reviewere.

### Åpne punkter
- #44 venter på ny gjennomgang. K2 og punkt 8 er fortsatt uavgjort i gruppen.
- NFR-5 i Firefox: tabellen må gjøres lettere (UX-DR35: virtualisering per del, færre noder per celle). Ytelsestesten beholder `fixme` til da, og må kjøres alene.
- Radene i den virtualiserte listen har ingen egen tastaturnavigasjon (bare rulling i området og «forfalt»-knappen). Eventuell rad-for-rad-navigasjon hører til 3.4.
