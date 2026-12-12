# deferred-work: Veiledning løst etter #98

## 2026-12-11 kl. 15:47 — Sebastian

### Oppgave
Sette statusen for punktet om tekstene på Ny kjøring og Veiledning (Story 1.11) i `deferred-work.md` til «Løst», nå som #98 er flettet.

### Plan
- Kontrollere i `src/tekster/nb.ts` på `main` at del 3–6 er skrevet om.
- Lage en egen branch fra `main`, endre to linjer og opprette en PR.

### Resultat
- **Kontroll:** «Kommer i en senere versjon» og «fire tallbokser» finnes ikke lenger i `nb.ts` på `main` (`a2ef31d`). #98 ble flettet 10.12 (`e321e21`).
- **Endring:** `.docs/implementation-artifacts/deferred-work.md`, to linjer.
  - `status:` er endret til «Løst (11.12)», med henvisning til #98. Det som gjenstår for Epic 5 (produksjonskapasitet i kort 3 og del 3), står med.
  - `summary:` er endret slik at den passer med den nye statusen.
- **Branch og PR:** `docs/deferred-work-veiledning` (commit `8eae64c`) er pushet, og PR #115 er opprettet mot `main`. Ingen gjennomgåer er satt ennå. Testene er ikke kjørt, fordi bare dokumentet er endret.
- **Merk:** det første forsøket på redigeringen ødela en linje, fordi indeksene ble regnet ut før en annen erstatning. Fila ble tilbakestilt, og endringen ble gjort på nytt før commit.
- **`issues.md`:** punktet fra 2026-12-07 om #98 og statusen i `deferred-work.md` er lukket.

### Åpne punkter
- PR #115 trenger en gjennomgåer og fletting.
