# Ytelse i Firefox, og fletting av Story 2.5 (PR #48)

## 2026-11-30 kl. 19:30 — Idun-Samdal

### Oppgave
Sjekke #48 (Story 2.5) på nytt etter Carmens gjennomgang kl. 16:50, føre inn ytelsesmålingen i Firefox i `issues.md` og flette #48 inn i `main`.

### Resultat
- Koden i #48 er gjennomgått på nytt (worker, kunngjøring, tekster) uten funn. Resultatet av en fletting med dagens `main` (med #39 og #40): 1313/1313 vitest, `tsc`, lint og bygg grønne. Full e2e: 174 passerte og 16 hoppet over. Med `fixme` fjernet i `resultattabell.spec.ts`: 14/14 i Chromium og Firefox.
- **Funn (utenfor #48):** `ytelse-1000.xlsx` fra Beregn til synlig tabell, målt på denne PC-en med `--workers=1`:
  - Chromium: 2623, 2213 og 2323 ms (under 3 s).
  - Firefox: 5186, 3457 og 3353 ms (over 3 s, NFR-5 nås ikke).
  - Odas målinger i Chrome på en bærbar PC (1639–2061 ms) stemmer med Chromium. Worker-delen er rask i begge nettlesere (220–310 ms), så tiden går til tegningen av tabellen.
- Carmen skrev «Godkjent fra min side!» kl. 16:50, men som kommentar og ikke som godkjenning. #48 er squash-flettet etter ønske fra Idun, se under.

### Åpne punkter
- NFR-5 i Firefox: tegningen av tabellen (46 872 celler) må gjøres lettere. Se UX-DR35 (virtualisering av forslagslisten og tabellen per del, færre noder per celle). `content-visibility` hjalp ikke (målt av SebbaMR i Chromium).
- Ytelsestesten har fortsatt `fixme`. Når den fjernes, må den kjøres alene og ha egen grense for Firefox, eller tiltakene må gjøre at begge nettlesere er under 3 s.
