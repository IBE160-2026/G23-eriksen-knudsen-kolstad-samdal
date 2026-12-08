# Ustabil e2e-test: «Velg fil» kan brukes med tastaturet

## 2026-11-30 kl. 19:00 — Idun-Samdal

### Oppgave
Etter at `main` var hentet inn i `Idun/Branch`, feilet én e2e-test i en full kjøring. Finne ut om feilen kom fra grenen.

### Resultat
- Testen er `e2e/opplasting.spec.ts:359`, «Beregn og «Velg fil» (UX-DR8, UX-DR10) › «Velg fil» kan brukes med tastaturet». Den feiler med `page.waitForEvent: Test timeout of 30000ms exceeded`, altså at testen venter på fildialogen (`filechooser`) etter fokus og Enter.
- Den er ustabil på `main` også. Med `--repeat-each=25` i Chromium og Firefox (50 kjøringer) feilet den 3 ganger på en ren arbeidskopi av `main` og 3 ganger på `Idun/Branch`. Forskjeller mellom grenene er bare dokumenter og logger, ingen i `src`, `e2e`, `tests` eller konfigurasjonen.
- Frekvensen er ca. 6 %. Det er trolig den samme typen ustabilitet som Carmen og SebbaMR har sett i `opplasting.spec.ts` (linje 157/158, V-F04/V-F07–V-F09), men det er en annen test.
- Årsaken er ikke undersøkt. Ikke endret noe i koden.

### Åpne punkter
- Undersøk årsaken senere. Mulige spor: rekkefølgen mellom `waitForEvent('filechooser')` og tastetrykket, at fokus ikke er på knappen når Enter trykkes, eller last fra parallelle workere.
- Se også den ustabile testen på linje 157/158 (Firefox) i loggen 969.
