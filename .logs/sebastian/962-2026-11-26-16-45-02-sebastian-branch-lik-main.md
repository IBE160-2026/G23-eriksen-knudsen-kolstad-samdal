# Sebastian/Branch lik main

## 2026-11-26 kl. 16:45 — Sebastian

### Oppgave
Hente siste versjon fra GitHub, bytte til `main` og oppdatere den, og så gjøre `Sebastian/Branch` lik `main` igjen, fordi den hang langt etter.

### Plan
- `git pull` på `story/1.9-kontroll-mps-mottak`, bytte til `main` og pulle.
- Rydde lokal `main` hvis pullen lager en unødvendig merge.
- Arkivere `Sebastian/Branch` i en tagg, sette den til `origin/main` og force-pushe med `--force-with-lease`, slik som 2026-11-23 (taggen `arkiv/sebastian-branch-2026-11-23`).

### Resultat
- `story/1.9-kontroll-mps-mottak` var allerede oppdatert. Story 1.9 er på main via PR #28 (`b635db8`). Nytt på main siden sist: PR #31 (1.4), #32 (1.13) og #34 (1.10).
- Lokal `main` hadde tre gamle merge-commits (PR #3, #8 og #9, blant annet `ebc62a7`) som ikke finnes i historikken til `origin/main`. Derfor laget `git pull` en merge (`33f9f3e`). Treet etter mergen var identisk med `origin/main`, så jeg kjørte `git reset --hard origin/main`. Lokal `main` er nå lik `origin/main` på `eeb021a`.
- `Sebastian/Branch` var 38 commits bak og 47 foran main. Det som lå foran var bare gammel historikk og logger fra 23.11. Jeg arkiverte den som taggen `arkiv/sebastian-branch-2026-11-26` (`9208582`, pushet), satte den til `origin/main` (`eeb021a`) og force-pushet med `--force-with-lease`.

### Åpne punkter
Ingen.

## 2026-11-30 kl. 08:46 — Sebastian

### Oppgave
Hente siste versjon fra GitHub og flette `main` inn i `Sebastian/Branch`, så grenen er oppdatert igjen.

### Plan
- `git pull` på `Sebastian/Branch`.
- Flette `origin/main` inn med en vanlig merge-commit (ikke reset/force-push denne gangen, fordi grenen bare lå foran med loggcommits).

### Resultat
- `git pull`: `Sebastian/Branch` var allerede lik sin remote. Fetchen hentet ny `main` (`e40e466`) og nye story-grener (1.12, 2.1–2.11).
- `Sebastian/Branch` var 14 commits bak og 7 foran `main`. De 7 var loggcommits fra reviewen av PR #33.
- Nytt på `main`: PR #33 og #36 (Story 1.8 med småtingene fra godkjenningen), Story 1.11 (#35), 1.12 (#37), 2.1 (#43), 2.2 (#47), 2.3 (#45), 2.4 (#46) og 2.6 (#38).
- `git merge origin/main` gikk uten konflikter (merge-commit `ecc237d`, 58 filer, +8739/−140). Pushet til `origin/Sebastian/Branch` sammen med loggcommiten (`3de02df..c49666b`).
- Lukket i `issues.md`: Story 1.8 er nå flettet før 1.11 (PR #33), og PR #25 ble flettet tidligere (24.11).

### Åpne punkter
Ingen.

## 2026-11-30 kl. 17:50 — Sebastian

### Oppgave
Gjøre `Sebastian/Branch` lik `main` igjen etter at PR #49 og #50 ble squash-flettet.

### Plan
- Flette `origin/main` inn med en vanlig merge-commit, som i morges. Reset og force-push ville tatt loggene, som bare finnes på branchen, ut av den.
- Ved konflikt: ta `main` sin versjon av alt utenfor `.logs/`, og kontrollere at diffen mot `main` utenom `.logs/` er tom.

### Resultat
- Før: 4 commits bak (2.7 #39, 2.8 #40, #49, #50) og 30 foran (logger, og forslaget, README og Node-endringene som nå er squashet på `main`).
- Konflikt i `arkitektur.md`, `epics.md` og `sprint-change-proposal-2026-11-30.md`, fordi de samme endringene ble squashet. Løst med `main` sin versjon. Ingen konflikter i `.logs/`.
- Merge-commit ef99714, pushet. `git diff origin/main HEAD -- . ':(exclude).logs'` er tom, så branchen er lik `main` (23b3f87) utenom loggene. De eneste linjene på `main` som ikke er på branchen, er gamle åpne punkter i `issues.md` som branchen har lukket.
- Lokal `main` står på 23b3f87, som `origin/main`.

### Åpne punkter
Ingen.
