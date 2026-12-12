# Tidsgrense for den trege testen i forklaringspanelet

## 2026-12-07 kl. 15:59 — Sebastian

### Oppgave
Sebastian ba om at `tests/ui/forklaringspanel.test.ts:195` rettes nå. Testen ga av og til tidsavbrudd i `npm test`, og sensor kjører `npm test`. Idun hadde tatt punktet 4.12.

### Plan
- Sjekke at ingen PR eller branch allerede retter testen.
- Måle tiden alene og i hele suiten, og se om andre tester ligger nær grensen.
- Gi testen en egen tidsgrense, slik det ble avtalt 4.12 ([kontroll-pr-68-endringer](944-2026-12-04-20-55-00-kontroll-pr-68-endringer.md)), uten å endre sjekken.

### Resultat
- Ingen rettelse fantes fra før.
- Testen (linje 196 på `main`) tegner panelet for hver del, rad og celle i testeksempel 01 og 04. Alene tar den 0,7 s. I hele suiten tok den 4,8 s og 4,1 s i dag, og tidligere 5,1–6,8 s. Ingen annen test bruker over 1 s.
- **PR [#100](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/100)** (`fix/forklaringspanel-test-tidsgrense`): `{ timeout: 30_000 }` og en kommentar om hvorfor. Sjekken er uendret.
- **Kontroll:** hele vitest-suiten 1620/1620 tre ganger på rad, fila alene 31/31, og lint og `tsc -b` grønne.
- Worktreen er fjernet.

### Åpne punkter
- PR #100 trenger gjennomgang og fletting før levering. Si fra til Idun at punktet er tatt.
