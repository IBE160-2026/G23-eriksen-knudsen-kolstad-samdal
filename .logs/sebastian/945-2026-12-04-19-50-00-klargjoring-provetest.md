# Klargjøring til prøvetesten 5. desember

## 2026-12-04 kl. 19:50 — Sebastian

### Oppgave
Sebastian skal gjennomføre prøvetesten (P0, en person utenfor gruppen) 5. desember etter planen i `brukertest-resultat.md`. Kontrollere om alt er klart og gi en stegliste for å klargjøre PC-en og seg selv.

### Plan
- Lese `brukertest-resultat.md` og `gruppens-avklaringer-2026-12-01.md` på `main`, og åpne PR-er (#58, #81, #82).
- Kontrollere testadressen, bygget og testfila selv.
- Kontrollere skjermoppløsning og skalering på Sebastians PC mot kravet i avsnitt 3.

### Resultat
Bare lest og kontrollert, ingenting endret i repoet.
- **Testbygget er klart:** https://cosi-mrp-brukertest.vercel.app svarer 200 uten innlogging, laster `index-BFPdMJ1r.js` / `index-Cg6MAElD.css` (= `37d2d7e`, `origin/brukertest`), CSP `'self'`. `testeksempel-01.xlsx` fra adressen har SHA-256 `1ac6e8db…ba6540a`, lik `testdata/` og `public/`.
- `brukertest` inneholder rettelsene fra NVDA-testen (#65). Ikke Epic 4 (#66, #78), som er riktig.
- #81: Idun godkjente, Sebastian sa ja i kommentar 18:43. Lappene og rubrikken er godkjent av hele gruppen, men PR-en er ikke flettet.
- #82 (avsnitt 2, kontroll 2b): ikke gjennomgått eller flettet. Punkt 3, 7 og 9 gjøres på testdagen.
- #58 (3.4): Oda ber gruppen avgjøre funn 3 (200 % zoom) og «Klar for prøvetesten» ja/nei.
- **Ikke gjort:** forhåndsprøven av forklaringspanelet (avsnitt 9, B11) er tom på alle brancher. B6 (testleder og notatfører) har ingen navn.
- **Svar på #58 lagt ut** (https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/58#issuecomment-7421258958): funn 3 kan vente til etter brukertesten, ansvarlig avgjøres da (Sebastian tar det ikke). Klar for prøvetesten: ja.
- **Sebastians PC:** 1920 × 1200 med 150 % skalering i Windows gir 1280 × 800 i nettleseren, under kravet 1366 × 768 i avsnitt 3. 125 % gir 1536 × 960. Standardnettleser er Edge. Ingen testfil på skrivebordet.

### Åpne punkter
- Sett Windows-skaleringen til 125 % (eller 100 %) før prøvetesten, så nettleservinduet er minst 1366 × 768.
- Forhåndsprøven av forklaringspanelet (avsnitt 9, B11) er ikke gjort. Gruppen avgjør om den gjøres før prøvetesten eller om prøvetesten får fungere som den, og det skrives inn.
- Funn 3 i 3.4 (200 % zoom med panelet åpent) har ingen ansvarlig. Avgjøres etter brukertesten (11.–14. desember).
- Fyll ut avsnitt 10 og punkt 3, 7 og 9 i avsnitt 2 etter prøvetesten, og før funnene i tabellen.
