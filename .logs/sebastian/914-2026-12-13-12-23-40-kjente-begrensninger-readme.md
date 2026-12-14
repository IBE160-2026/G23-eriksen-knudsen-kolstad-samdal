# Kjente begrensninger i README og zoomfunnet

## 2026-12-13 kl. 12:23 — Sebastian

### Oppgave
Sebastian vil ta README («Kjente begrensninger» og retroen for Epic 3) og rettelsen av zoomfunnet i `tilgjengelighetstest.md`, så Oda og Idun slipper. PR-en skal lages som utkast.

### Plan
- Bruke teksten gruppen godtok i #125 (T3 og F11 i retroen for Epic 3) og Carmens merknader.
- Ikke endre testresultatene fra 4.12, bare legge til daterte merknader.

### Resultat
- Utkast: PR #138 (`docs/kjente-begrensninger`, `246415f`). Oda og Idun er spurt der om de allerede har begynt.
- README: «Kjente begrensninger» (høy zoom og SM-6), retroen for Epic 3 og sprint change proposal 11.12.
- `tilgjengelighetstest.md`: funn 3 er godtatt 13.12, og WCAG-påstandene og «OK ved 150 %» er rettet eller har fått merknad.
- `epics.md` (UX-DR34 og 3.4), `deferred-work.md` og T3 i retroen for Epic 3 er oppdatert.
- PR-en er prøvd mot #135, #136 og #137 uten konflikt. Ingen tester er kjørt, fordi ingen kode er endret.

### Åpne punkter
- Oda og Idun svarer på om de har begynt, og Oda eller Carmen ser over #138. Så flettes den, før den fulle testen 14.12.
- Teksten om SM-6 i README må oppdateres etter README-testen 14.12, sammen med siste status (Idun).

## 2026-12-13 kl. 13:59 — Sebastian

### Oppgave
Kontrollere #138 etter Iduns kommentar, og rette det kommentaren gjaldt.

### Plan
- Sjekke innvendingen mot SM-6 i PRD-en, T4 i retroen for Epic 3 og Carmens logg 955.
- Rette README på PR-branchen, oppdatere beskrivelsen, svare Idun og sette PR-en som klar.

### Resultat
- Idun har ikke begynt på oppgaven, så #138 brukes. Innvendingen stemte: SM-6 krever en person utenfor gruppen, men README-testen 14.12 gjøres i gruppen (Oda).
- README (`7200043`, pushet): «ennå» og «Det prøves 14. desember» er tatt ut av punktet om SM-6. Ellers er ingenting endret.
- PR-beskrivelsen er rettet, PR-en er satt fra utkast til klar, og Idun har fått svar (issuecomment-7672643328).
- Ingen tester er kjørt lokalt, fordi bare README er endret.
- Idun godkjente `7200043` kl. 14:25, og #138 ble flettet til `main` kl. 14:28 (`2fa6b56`, squash). Oda og Carmen har ikke svart på om de ser over merknadene i `tilgjengelighetstest.md`.

### Åpne punkter
- Oda eller Carmen ser gjerne over merknadene i `tilgjengelighetstest.md` (nå på `main`) før levering.
- Valgfritt: få en person utenfor gruppen til å prøve README-en (prosedyren står i [Carmens logg 955](../carmen-kolstad/955-2026-12-12-22-15-00-leveransekontroll-for-innlevering.md) på `main`). Går det bra, oppdateres SM-6 i README.
