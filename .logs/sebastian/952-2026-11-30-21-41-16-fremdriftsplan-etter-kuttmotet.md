# Fremdriftsplan etter kuttmøtet

## 2026-11-30 kl. 21:41 — Sebastian

### Oppgave
Sebastian ville vite hvordan vi ligger an etter den nye planen fra kuttmøtet. Etterpå ba han om å få de nye fristene ført inn i fremdriftsplanen på `main` (`.docs/prosjektstyring/fremdriftsplan.xlsx`).

### Plan
- Status sammenlignet med `sprint-change-proposal-2026-11-30.md` › Ny plan etter kuttmøtet: åpne og flettede PR-er, brancher og issues.
- Fremdriftsplanen endret med openpyxl i en egen worktree fra `origin/main`, slik at `story/gh-51-ytelse-nfr5` ikke ble rørt. Stilene og formlene i arket er beholdt.
- Kontrollert i Excel at fila åpner uten feil, og at varighet og datoer blir riktige.

### Resultat
- **Status 30.11 kl. 21:** 1.12-målet er nådd en dag før fristen, med hele Epic 2 på `main` (#48, #39–#44). Epic 3: bare spec for 3.1 (#53, utkast, godkjent). Epic 4: ikke startet, ingen branch. Brukertestpakken ligger på `Sebastian/Branch`, ikke på `main`. #54 (NFR-5) venter på gjennomgang, og #52 (ustabil Firefox-test) er åpen.
- **Fremdriftsplanen** (commit c8b889f på `Sebastian/fremdriftsplan-30-11`, PR #55 til `main`, ikke flettet. Innholdet er godkjent: gruppen godkjente planen på kuttmøtet, og PR-en gjør den bare synlig i fremdriftsplanen):
  - Trinn 1c og 2 til 4.12, og trinn 3 (Epic 4) 1.–8.12.
  - Nye milepæler: Prøvetest 5.12 og Sjekkpunkt Epic 4 9.12.
  - Brukertest 7.–10.12, og testing, rettinger, README, rapport og sporbarhet 11.–14.12. Levering 15.12 er uendret.
  - Ny status «Kuttet» (grå i Gantt og i forklaringen), brukt på trinn 4 og 5. Status Ferdig på arkitektur, epics, trinn 1a, trinn 1b og kuttbeslutningen.
  - Revisjonsteksten og merknaden er oppdatert. Tabellen har nå 17 rader (5–21), og formatering og statusliste er utvidet til det nye området.
- Datoene for ferdige aktiviteter er ikke endret til faktiske datoer. Det står i PR-en.
- Ordbanken er ikke endret: prøvetest, kuttmøte og reserverekkefølge sto der fra før.

### Åpne punkter
- Flett PR #55 (fremdriftsplanen) til `main`. Innholdet er allerede godkjent av gruppen på kuttmøtet.
- Epic 4 er ikke startet og skal bygges fra 1.12. Avklar hvem som har den (se punktet om fordelingen fra [ny-plan-i-dokumentene](957-2026-11-30-13-02-26-ny-plan-i-dokumentene.md)).
- Fyll inn kolonnen Ansvarlig i fremdriftsplanen når fordelingen av Epic 3, Epic 4 og prøvetesten er kjent.
