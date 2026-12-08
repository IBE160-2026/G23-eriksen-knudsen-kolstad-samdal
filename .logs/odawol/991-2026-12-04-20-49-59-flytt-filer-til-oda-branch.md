# Flytt filer til Oda/Branch

## 2026-12-04 kl. 20:49 — Odawol

### Oppgave
Flytte skjermbilder og Word-filer fra arbeidskopien til Oda/Branch, så de ikke ligger løst i `C:\IBE160`. Mappene på grenen skulle ikke ryddes.

### Plan
- Sjekke ut Oda/Branch i en midlertidig worktree, så `story/3.4-tilgjengelighetstest` ikke ble rørt.
- Kopiere filene inn med de samme stiene, committe og pushe.
- Kontrollere at filene ligger på `origin/Oda/Branch`, og deretter slette originalene.

### Resultat
- Commit `be4601b` på Oda/Branch, pushet sammen med 6 loggcommits som lå lokalt fra før. Den inneholder:
  - `Kritisk eller kritiske deler.png`
  - `Skjermbilde 2026-12-01 205845.png`
  - `Tilbakemelding_Product_Brief_COSI_MRP.docx`
  - `Tilbakemeldinger på øvingseksempelet til Carmen.docx`
  - `.docs/prosjektstyring/plan-mot-provetesten-5-12.docx`
- Originalene er slettet fra arbeidskopien, etter at hver fil var sjekket mot grenen.
- Ikke flyttet: gamle utkast i `.docs` (brainstorming, PRD 1.11, arkitektur 22.11), den lokale kopien av retroen for Epic 2 (ligger i #61) og Word-låsefila `~$lbakemeldinger…docx`.

### Åpne punkter
Ingen.
