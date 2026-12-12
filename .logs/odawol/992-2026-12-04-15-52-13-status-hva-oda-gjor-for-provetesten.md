# Status: hva Oda gjør før prøvetesten

## 2026-12-04 kl. 15:52 — Odawol

### Oppgave
Oda ba om en ny, konkret oppdatering på hva hen selv skal gjøre, og om å bli flyttet til `Oda/Branch`.

### Plan
- Bytte fra `story/3.4-tilgjengelighetstest` til `Oda/Branch`.
- Lage en prioritert liste fra `issues.md` (versjonen på story/3.4, den nyeste) og de åpne PR-ene på GitHub.

### Resultat
- Byttet til `Oda/Branch`. Den er 3 lokale commits foran `origin/Oda/Branch`. De ucommittede endringene i `_bmad/*/config.yaml` ble med over.
- Dagens logger (993 nvda-ny-test-b11-b20 m.fl.) og den nyeste `issues.md` ligger på `story/3.4-tilgjengelighetstest`, ikke på denne grenen. Derfor har denne loggfila nummer 992, så den ikke kolliderer med dem.
- Åpne PR-er: #79 (main → brukertest, Oda, MERGEABLE), #61 (retro Epic 2, Oda), #58 (Story 3.4, Idun), og PR-ene #66–#70, #76 og #78 fra Idun og Sebastian.
- Oppfølging: Idun har svart på #63. `brukertest` er nå på `37d2d7e`, som er lik `main`. #79 er allerede flettet, så det punktet er løst. Idun venter på at Oda setter Production Branch til `brukertest` i Vercel-prosjektet `cosi-mrp-brukertest` og bygger på nytt. Adressen svarer 200. Hvilken branch produksjonen følger, kan ikke sjekkes herfra, for Vercel CLI finnes ikke.
- Vercel: Oda satte Branch Tracking til `brukertest` under Settings › Environments › Production. Bygget av `37d2d7e` står nå som Production og Current på cosi-mrp-brukertest.vercel.app. Verifisert herfra: adressen svarer 200 uten omdirigering, og JS-bunten inneholder «Forklaringen er lukket» fra #65. Svaret er postet på #63 (issuecomment-7416873331).
- `plan-mot-provetesten-5-12.docx` er fra 1.12 og utdatert. Lista er laget fra issues.md i stedet.

### Åpne punkter
- Merk punktet om #79 som løst i `issues.md` på story/3.4-grenen.
