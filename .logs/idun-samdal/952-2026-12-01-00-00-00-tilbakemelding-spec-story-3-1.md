# Tilbakemelding på spec for Story 3.1 (PR #53)

## 2026-12-01 kl. 00:00 — Idun-Samdal

### Oppgave
Se på Carmens kommentarer på utkast-PR #53 (spec for Story 3.1, forklaringstekster) og rette spec-en.

### Resultat
- Carmen godkjente kl. 18:43 og støtter V1–V3 og V5–V6. Hun skal bygge 3.2 og ba om tre avklaringer.
- **Eksporten:** spec-en har en egen seksjon med signaturene `forklarCelle(del, rad, uke): Forklaring` og `forklarRad(rad)`, og typene `Forklaring`, `Henvisning` og `Forklaringsrad`. Alt kommer fra `src/tekster/forklaring.ts` og re-eksporteres fra `nb.ts`. `Forklaringsrad` har samme seks verdier som `RadId`, så den kan sendes rett inn. `tekster/` importerer ikke fra `ui/`.
- **`null`-henvisninger:** er `henvisning` `null`, vises tallet som ren tekst uten lenke. Presisert i V3 og eksportseksjonen.
- **Ordlyd (V4):** mitt første forslag kunne lese som at et fremskyndet mottak kommer i uke t. Rettet: mottaket er *regnet med* fra uke t og kommer etter planen først i uke u, og det forutsetter at leverandøren kan levere tidligere. Forfalt frigivelse bruker «kommer tidligst» og «forutsetter at de kommer i tide». Ny test sjekker ordlyden mot `Utregning` og eksepsjonene i testeksempel 01–05.
- Endringene står i «Spec Change Log». Pushet, og svar lagt på PR-en (ingen ny gjennomgang bedt).
- **Feil som jeg gjorde underveis (ingen følger):** første forsøk på å endre spec-en med et skript feilet fordi teksten i filen ikke var helt lik det skriptet lette etter. Jeg brukte Edit-verktøyet i stedet. Ingenting ble committet halvferdig.

### Åpne punkter
- SebbaMR og Oda har ikke svart på V1–V6. Koden bygges først når alle har sett på spec-en.
- Når spec-en er godkjent, bygges `forklarCelle` og `forklarRad` med testene på `story/3.1-forklaringstekster`, og PR #53 gjøres om fra utkast.
