# Rydding før testbygget: #48, favicon og småpunktene fra #53 (#74)

## 2026-12-04 — Idun-Samdal

### Oppgave
Sjekke om ryddingen før testbygget var gjort (endringene etterspurt i #48, favicon som gir 404, småpunktene fra #53), og rette det som manglet.

### Resultat
- **#48 (Story 2.5):** gjort. Carmen ba 26. november om å rette to e2e-tester i `opplasting.spec.ts`, og godkjente 30. november etter rettelsene. Den ustabile Firefox-testen ved filvalg står i issue #52 (åpen).
- **Favicon som gir 404:** gjort i #62, og nå logoen fra #71 (`/favicon.png` svarer 200 på begge nettsidene).
- **Småpunktene fra #53 (Odas funn i Story 3.1):** var ikke gjort. Rettet i #74 (`45ce2c1`, flettet):
  - «Tabellen viser 30 i uke 1, høyere enn −20, …» er nå «Tabellen viser 30 i uke 1, fordi den regner med at de 50 kommer i tide. Uten dem blir lageret −20 i uke 1.» Med et fremskyndet mottak som ikke er kommet: «Uten disse to justeringene blir lageret … i uke …». «Lavere enn» er uendret (`tekster/nb.ts`).
  - Delnavnet midt i setningen får liten forbokstav: «50 hjul», «100 kontorstol Basic». Et navn som starter med en forkortelse står uendret (`iSetning` i `tekster/forklaring.ts`).
  - Testene som forventet de gamle tekstene, er oppdatert, og det er nye tester for `iSetning` og den nye teksten. Avsnitt 10 i `brukertest-resultat.md` sier at punktene er rettet.
  - vitest 1506/1506 (den trege testen i `forklaringspanel.test.ts` besto alene), e2e for forklaringspanelet og hoppene 111 bestått (én ustabil i Firefox besto 3 av 3 alene). Hele e2e-pakken er ikke kjørt.
- **`brukertest`** spolt fram fra `9662c54` til `45ce2c1` (lik `main`). Oda har fått beskjed i #63 om at det er `45ce2c1` som skal vises og føres i avsnitt 2.

### Åpne punkter
- Oda setter `brukertest` som produksjonsbranch (#63) før prøvetesten lørdag 5. desember. Deretter kontroll 2b.
- B6 og B11 mangler navn. Forhåndsprøven av panelet må gjøres før prøvetesten.
- Issue #52 (ustabil Firefox-test) er åpen.
