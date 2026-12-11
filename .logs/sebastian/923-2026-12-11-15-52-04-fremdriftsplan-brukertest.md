# Fremdriftsplan: ny «Ferdig når» for Brukertest

## 2026-12-11 kl. 15:52 — Sebastian

### Oppgave
Sebastian ville ha ny tekst i «Ferdig når» for rad 11 (Brukertest) i `fremdriftsplan.xlsx`. Den gamle teksten var målet i SM-3, og det målet ble ikke nådd. Raden kunne derfor aldri bli «Ferdig». Se [rydding-issues-og-63](925-2026-12-11-15-55-00-rydding-issues-og-63.md).

### Plan
- Egen branch fra `main`, og bare celle I15 endres.
- Selve kriteriet sier at målet i SM-3 ikke er nådd, så det ikke ser ut som om målstreken er flyttet.
- Statusen blir stående på «Pågår» til avsnitt 11 er ført inn.

### Resultat
- **I15 før:** «Alle testpersonene løser de tre oppgavene i SM-3.»
- **I15 etter:** «Brukertesten er gjennomført, og avsnitt 11 i brukertest-resultat.md viser resultatet for SM-3 (målet er ikke nådd) og endringene testen førte til.»
- **Kontroll:** fila er lest med openpyxl før og etter endringen. Bare I15 er endret. Stilene, den betingede formateringen, nedtrekkslisten for Status og kolonnebreddene er de samme. Statusen er fortsatt «Pågår».
- **Branch og PR:** `docs/fremdriftsplan-brukertest` (`3ea8cfb`) er pushet, og PR #116 er laget mot `main`. Beskrivelsen ber gruppen bekrefte teksten med en godkjenning.
- **`issues.md`:** punktet fra i dag om valget for rad 11 er lukket.

### Åpne punkter
- PR #116 trenger at gruppen godkjenner den nye teksten, og så fletting.
- Rad 11 settes til «Ferdig» når avsnitt 11 i `brukertest-resultat.md` er ført inn. Det hører sammen med punktet fra 7.12 om rad 11 og rad 15–17.
