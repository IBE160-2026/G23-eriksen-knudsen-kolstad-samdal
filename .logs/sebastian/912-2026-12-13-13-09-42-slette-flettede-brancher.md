# Slette flettede brancher

## 2026-12-13 kl. 13:09 — Sebastian

### Oppgave
Finne ut hvilke gamle brancher på GitHub som er Sebastians, og så slette de flettede. I tillegg ta vare på ni sesjonslogger som bare lå på `Sebastian/logger-og-impeccable`.

### Plan
- Sammenligne alle branchene på `origin` med PR-ene (forfatter, status og siste commit).
- Hente de ni loggene inn på `Sebastian/Branch` og kontrollere dem før noe slettes.
- Slette bare brancher der PR-en er flettet og spissen er den som ble flettet, på GitHub og lokalt.
- Tidligere punkt om sletting av brancher: [slette-grener-for-levering](981-2026-11-09-09-55-06-slette-grener-for-levering.md).

### Resultat
- Loggene 967, 968 og 970–976 (13.–23.11) er lagt på `Sebastian/Branch` (`35422c8`). De er like dem på branchen og i taggen `arkiv/sebastian-branch-2026-11-26`. PR #23 med de samme loggene ble lukket 30.11 fordi de ikke trengtes på `main`. Nå skal de med, siden alle logger samles på `main` før levering. Gamle åpne punkter fra disse loggene er ikke ført inn i `issues.md`.
- 24 brancher er slettet på GitHub, og 23 av dem fantes også lokalt og er slettet der. Antallet på `origin` gikk fra 112 til 88 (med `main`).
- `story/1.9-kontroll-mps-mottak` hadde én logglinje som ikke er på `main`: at #28 ble godkjent og flettet (`b635db8`).
- Impeccable 4.9.0 fra `Sebastian/logger-og-impeccable` er ikke tatt med. Den ligger i taggen over.
- Beholdt: `Sebastian/Branch`, `brukertest` (gruppens, Vercel bygger testadressen fra den) og branchene til de åpne PR-ene #135–#138. De lokale `docs/node-24-eller-26-og-readme` (#50) og `docs/sprint-change-2026-11-30` (#49) er heller ikke slettet.
- Slettede brancher kan hentes tilbake med «Restore branch» på PR-siden, eller fra siste commit:

| Branch | Siste commit |
|---|---|
| `story/1.5-les-excel` | `d8237fd82b` |
| `story/1.6-kontroll-struktur` | `e0c2f1bae6` |
| `story/1.9-kontroll-mps-mottak` | `209fb43647` |
| `story/gh-51-ytelse-nfr5` | `357fb890cc` |
| `story/sm3-resultattabell` | `c063a1ee76` |
| `fix/gh-87-panel-hjul` | `1bed20a747` |
| `fix/provetest-funn-1` | `f7e403d188` |
| `fix/veiledning-etter-epic-3-4` | `04b064abd1` |
| `fix/regresjon-70-panel-hjul` | `0a3239d128` |
| `fix/forklaringspanel-test-tidsgrense` | `7bbab50350` |
| `fix/e2e-expect-10s` | `f0f041b3b5` |
| `testdata/nfr-11-excel-windows` | `8b43071c76` |
| `docs/brukertest-t3` | `f1db9b1ffe` |
| `docs/readme-for-levering` | `d21516e434` |
| `docs/fremdriftsplan-7-12` | `71269fa8c3` |
| `docs/epic-4-retro` | `2195638e70` |
| `docs/epic-1-retro` | `c3b86304b7` |
| `docs/sporbarhet-status` | `c8afc1918e` |
| `docs/brukertest-t4` | `d2c56f828f` |
| `docs/deferred-work-veiledning` | `8eae64cfe3` |
| `docs/fremdriftsplan-brukertest` | `3ea8cfbf8c` |
| `docs/logg-sebastian-samling` | `f215fc9659` |
| `Sebastian/fremdriftsplan-30-11` | `c8b889f1b8` |
| `Sebastian/logger-og-impeccable` | `c644d99b0a` |

### Åpne punkter
- De ni loggene fra november må med når loggene flettes til `main` i siste runde 14.12.
- Slett `docs/readme-windows`, `docs/mal-veien-videre`, `docs/retro-avgjorelser` og `docs/kjente-begrensninger` når #135–#138 er flettet.

## 2026-12-13 kl. 22:01 — Sebastian

### Oppgave
Slette grenene for #135–#138 hvis alt er i `main` og det ikke ødelegger noe.

### Plan
- Kontrollerte at alle fire PR-ene er flettet, at endringene i grenen er like flettecommiten i `main`, og at ingen åpne PR-er eller dokumenter bruker grenene.

### Resultat
Slettet på `origin` og lokalt. Commitene kan hentes fra PR-ene («Restore branch»):

| Branch | PR | Siste commit |
|---|---|---|
| `docs/readme-windows` | #135 | `6975a77` |
| `docs/mal-veien-videre` | #136 | `5d89e81` |
| `docs/retro-avgjorelser` | #137 | `6621e40` |
| `docs/kjente-begrensninger` | #138 | `7200043` |

### Åpne punkter
- De ni loggene fra november (over) gjenstår fortsatt.
