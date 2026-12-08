# Rettelser i testskjemaet for Story 3.4 etter Carmens gjennomgang (PR #58)

## 2026-12-01 kl. 06:00 — Idun-Samdal

### Oppgave
Se på Carmens kommentarer på testskjemaet for 3.4 (#58) og rette det.

### Resultat
- Carmen sa at skjemaet dekker akseptkriteriene godt og holder automatiske målinger og manuelle tester adskilt, og at B6, B7, B8, B13 og B18 stemmer med koden. Hun ba om tre rettelser, kom med fem forslag og stilte tre spørsmål til gruppen.
- **Kolonnebredder:** kjent punkt 2 sier nå at det er rettet i #54 (`357fb89`, bekreftet at commiten finnes), og at testeren skal verifisere det.
- **Bygg:** `17182fb`, som forhåndsmålingene var gjort på, er en lokal commit og finnes ikke på GitHub. Kontrast og reflow er målt på nytt på `2a6af55` (#56 pushet, oppå `main` `9b3ce78`), med panelet åpnet ved klikk. Samme resultat: 0 brudd mot WCAG 1.4.3 i lys og mørk (985, 974, 963, 749 og 635 elementer), laveste 3,54:1 på stor tekst og 4,89:1 (lys) og 5,50:1 (mørk) på normal tekst. Ingen side ruller sideveis ved 1366 × 630 og 200 % zoom. «Bygg»-raden krever nå en pushet commit eller Vercel-adresse.
- **Nye tastatursteg:** A20 nullstilling, A21 Shift+Tab, A22 mellomrom, A23 `ytelse-1000.xlsx`, A24 redusert bevegelse (Windows).
- **Forslagene:** obligatoriske NVDA-punkter merket (AK): B1, B3, B4, B6, B9, B10, B13, B14 og B18. B17 er samordnet med V4 i #57 (setningen er med i navnet). B18 viser til NVDA-punktet fra Story 1.12 i `.logs/carmen-kolstad/issues.md`. Steg som krever 3.3 er merket «Krever 3.3», med Carmens plan hvis 3.3 ikke er klar 4.12 (teste 3.2, føre dem som «ikke testet», ta dem før 5.12). Kjent punkt 5 (Esc) er oppdatert for V7.
- **Spørsmålene til gruppen** står i en egen seksjon: hvem som tester med NVDA (Windows og nettleser), hvem som tester med tastatur, hva vi gjør hvis 3.3 ikke er klar, og hvem som fører funnloggen. Ingen svar ennå.
- Pushet (`cfb2694`), svar lagt på #58, og Carmen er bedt om ny gjennomgang. Arbeidskopien er fjernet, og målescriptene ligger i scratchpad-mappen.
- Fremdeles ingen testresultat er fylt inn. De to manuelle testene er ikke gjort.

### Åpne punkter
- #58 venter på Carmens svar, og på at gruppen svarer på spørsmålene og gjør testene (fredag 4.12).
- Skjemaet må brukes på et bygg med 3.2, og med 3.3 når det er flettet. #56 venter på D1, D5 og G1.
- Vurder å gjøre målescriptene til faste tester.
