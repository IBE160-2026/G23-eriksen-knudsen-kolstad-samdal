# Forberedelse til kontrolltest av Epic 2

## 2026-12-01 kl. 19:35 — Odawol

### Oppgave
Oda spurte hva favicon er, om endringene Carmen ba om i #48 (Story 2.5) er gjort, og hva «Ledetid overskrider horisont» betyr (punkt 6 i Sebastians gjennomgang av #42).

### Plan
- Lese gjennomgangene og kommentarene på #48 og sjekke rettelsene på `origin/main`.
- Lese eksepsjonsteksten i `src/tekster/nb.ts` og punkt 6 i Sebastians gjennomgang av #42.

### Resultat
- #48: Carmen ba om to e2e-rettelser (`opplasting.spec.ts:102` og `:301`) og anbefalte tusenskille og entall. Alt er gjort (`218df07`, `f73064b`). På `main` brukes ikke `.informasjonsboks` lenger i `opplasting.spec.ts`, og kunngjøringen bruker `tall()` og «1 kritisk del». Carmen skrev «Godkjent fra min side!» 30.11 kl. 16:50, men som kommentar og ikke som APPROVE. Derfor stod PR-en fortsatt med «Changes requested».
- Favicon: `index.html` har ingen `rel="icon"`, og `public/` har ingen ikonfil. Det gjelder fortsatt på `main`.
- Ledetid overskrider horisont: forklart ut fra `nb.ts:644` og punkt 6 på #42 (300-022 i testeksempel 04 og 300-005 i 02).

### Åpne punkter
Ingen nye. Punktet om #48 er lukket i `issues.md`.

## 2026-12-01 kl. 19:47 — Odawol

### Oppgave
Starte kontrolltesten av Epic 2 med de automatiske testene på `main`, nå som #54 er flettet.

### Plan
- Midlertidig worktree av `origin/main` (`9b3ce78`) i scratchpad (`…/scratchpad/epic2-main`), `npm ci`, og så vitest, `tsc`, lint, bygg og hele `test:e2e`.
- Kjøre fasittestene for seg og hente målingene fra `e2e/ytelse.spec.ts`.

### Resultat
- vitest 1463/1463 (45 filer). Fasittestene for seg: 270/270 (`tests/fasit/bestillingsplan.test.ts`, `eksepsjoner`, `worker/kjor`, `fasit-leser`, `forklaring`, `arkitektur`).
- `tsc -b`, `oxlint --deny-warnings` og `npm run build` uten feil.
- `test:e2e` 234 bestått i Chromium og Firefox. De to ✘ er `oppstart.spec.ts:40`, som har `test.fail()` og skal feile.
- NFR-5 med `ytelse-1000.xlsx`: fra Beregn til synlig tabell 465–572 ms i Chromium og 789–848 ms i Firefox. Lesing, validering og beregning i worker-en tok 129–232 ms i Chromium og 254–311 ms i Firefox.
- Loggfila het først 978, samme nummer som en annen økt brukte i dag, og har fått nummer 977.

### Åpne punkter
- Manuell sjekk av Epic 2 i Chrome (testeksempel 01–05 og `ytelse-1000.xlsx`), og deretter retrospektiv for Epic 2.
