# Fletting, T5, T2 og ren klone

> Skrevet i ettertid 12.12, ut fra commits, PR-er, kommentarer på GitHub og de lokale Claude Code-samtalene. Loggen ble ikke ført samme dag.

## 2026-12-10 — Idun-Samdal

### Oppgave
Få tekstendringene, retroene og README-en inn på `main`, kontrollere en ren klone og ordne PR-ene for T2 og T5.

### Plan
- Se over #107, #95, #96 og #93, og kjøre testene på `main`.
- Følge README-en i en ny klone.
- Erstatte #103 og svare på spørsmålene i #105.

### Resultat
- #107: rettet `deferred-work.md` og ordbanken (`aabef17`), og flettet (`a3d85ba`) uten godkjenning, siden forfatteren ikke kan godkjenne egen PR. Sebastian bedt om å se over i etterkant.
- #95, #96 og #93 flettet.
- `main` (`b332a69`): typesjekk og lint grønne, `npm test` 1620/1620, e2e 430/430.
- Ren klone virket, men ga «Filename too long» ved lange mappestier. #110 laget for README (`8d20628`).
- #103 lukket og erstattet av #111 (T5, `e527a0e`), med Carmen som kontrollør.
- #105: svaret på oppgave 2 kom innen 2:59, men fra ordlyden i oppgaven. Idun førte F1 fordi hun ikke mener oppgaven ble løst. Carmen og Sebastian satt som kontrollører (`ddbba87`, `2b1f767`).

### Åpne punkter
Ingen som ikke er fulgt opp 11.12.
