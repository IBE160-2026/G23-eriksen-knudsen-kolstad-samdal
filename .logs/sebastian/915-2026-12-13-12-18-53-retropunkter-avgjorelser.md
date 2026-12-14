# Retropunktene T3, T4 og T5

## 2026-12-13 kl. 12:18 — Sebastian

### Oppgave
Sebastian spurte hva som kan gjøres med de tre punktene fra retroene som gruppen må avgjøre (T3 i Epic 4, T4 og T5 i Epic 1), og ba så om en PR som utkast med forslag til svar.

### Plan
- Lese punktene i retroene og koden de gjelder, og foreslå svar uten endringer i appen.
- Skrive svarene inn i retroene, `deferred-work.md` og spec-en for 4.3, og lage testen som mangler for T3.

### Resultat
- Utkast: PR #137 (`docs/retro-avgjorelser`, `6621e40`).
- **T3:** Endringer vises fortsatt når lagringen er full og det finnes en forrige kjøring. E6 er oppdatert, og testen er lagt til. Den feiler hvis Endringer skjules.
- **T4:** «Den lagrede kjøringen er ikke endret.» står i v1. Ny ordlyd er videre arbeid.
- **T5:** manglene i feilmeldingene er godtatt for v1, og reglene for sløyfer og like underdeler godkjennes slik appen har dem.
- Uken som mangler i MPS, sto ikke i `deferred-work.md`, selv om retroen sa det. Den er lagt til.
- `npm test` 1627 av 1627, lint og bygg grønne. E2e er ikke kjørt, fordi ingen kode i `src/` er endret.

### Åpne punkter
- Alle fire svarer ja på #137. Da tas den ut av utkast, godkjennes og flettes, før den fulle testen 14.12.
