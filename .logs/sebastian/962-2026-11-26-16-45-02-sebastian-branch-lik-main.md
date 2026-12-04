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
- PR #23 («Sebastians logger 13.–23.11 og Impeccable 4.9.0», `Sebastian/logger-og-impeccable`) er lukket uten fletting, etter ønske fra Sebastian: loggene og Impeccable-oppdateringen trengs ikke på `main`. Branchen er ikke slettet.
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


## 2026-12-04 kl. 07:15 — Sebastian

### Oppgave
Bytte til `Sebastian/Branch`, hente det nyeste fra GitHub og flette `main` inn, fordi branchen manglet 18 commits fra `main`.

### Plan
- `git switch Sebastian/Branch` og `git pull`.
- `git merge origin/main`. Konflikter løses etter Sebastians valg.

### Resultat
- `git pull`: `Sebastian/Branch` var allerede lik `origin/Sebastian/Branch`. `main` gikk fra `67d1c42` til `5391826`, og mange nye brancher kom inn (Story 3.2–3.5 og 4.1–4.5, `brukertest`, `logo` og flere).
- Fletting av `origin/main` (`41f8223`): konflikter i `.docs/ordbank.md`, `EXPERIENCE.md` og `.docs/brukertest/brukertest-resultat.md`, alle om brukertesten. Sebastian valgte mains versjon, som gruppen har vedtatt (Story 3.5 #59, prøvetest utenfor gruppen og introduksjonen godkjent 3.12 i #64, ingen opptak B7 i #73). Endringene på branchen i disse filene gjaldt bare brukertestpakken.
- Brukertestpakken fra 30.11 (`5e1ca90`, se [brukertestpakken](956-2026-11-30-18-09-47-brukertestpakken.md)) er fjernet fordi `brukertest-resultat.md` på `main` erstatter den: `README.md`, `forberedelser.md`, `introduksjon.md`, `oppgavelapper.md` og `vurderingsskjema.md` i `.docs/brukertest/`. Filene ligger fortsatt i git-historikken.
- Nå er `.docs/` lik `main`. Det eneste som skiller branchen fra `main`, er `.logs/`. Flettingen er ikke pushet.
- PR #54 (GitHub #51) ble flettet av Oda 1.12 som squash `9b3ce78`. Den tok med Odas siste commit `357fb89` («faste ukekolonner i den virtualiserte resultattabellen»). Det at `story/gh-51-ytelse-nfr5` flyttet seg ved pull, var bare den gamle branchen, og det er ingenting å følge opp.
- PR #23 («Sebastians logger 13.–23.11 og Impeccable 4.9.0», `Sebastian/logger-og-impeccable`) er lukket uten fletting, etter ønske fra Sebastian: loggene og Impeccable-oppdateringen trengs ikke på `main`. Branchen er ikke slettet.
- Lukket i `issues.md`: godkjenning og PR for brukertestpakken (erstattet av Story 3.5), introduksjonen til brukertesten (godkjent 3.12 på `main`) og PR #54 (flettet 1.12).

### Åpne punkter
Ingen nye.