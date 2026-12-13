# Opprydding i åpne punkter og sjekk av #80

## 2026-12-12 kl. 19:24 — Idun-Samdal

### Oppgave
Sjekke om #80 kan lukkes, og rydde utdaterte punkter i egen `issues.md`.

### Plan
- Sammenligne punktene i #80 og i `issues.md` med kode, spec-er, tester og PR-status på `main`.
- Lukke bare punkter med et grunnlag, uten å slette linjer.

### Resultat
- **#80 kan ikke lukkes ennå.** Punkt 3 (D2 i spec-en for 4.4) og tidsgrensen i `forklaringspanel.test.ts` er gjort. Punkt 1 (test av koblingen til `gjenopprettForrige` i `lagStandardKjorer`) og punkt 2 (`angre` settes fortsatt bare når lagringen gir `LAGRET`, `src/app/kjoring.ts`) gjenstår. Issuen er ikke endret.
- **`issues.md`:** 132 punkter er merket løst og 4 utdatert, og 23 står igjen. Ingen linjer er slettet. Mange av de løste gjaldt PR-er som ventet på gjennomgang eller fletting.
- Ingen kode er endret, og ingen tester er kjørt.

### Åpne punkter
- Statusavsnittet i `README.md` er datert 7.12 og sier at brukertesten pågår.

## 2026-12-12 kl. 19:31 — Idun-Samdal

### Oppgave
Rette punkt 1 og 2 i #80, lage en PR, og legge loggene og `issues.md` inn på `main`.

### Plan
- Rette på en egen branch fra `main`, med tester, og kjøre hele testsuiten.
- Legge loggmappen inn på `main` i en egen PR.

### Resultat
- #126 er åpnet (`fix/80-angre-lagring`): `angre` settes uansett svar fra `lagre`, og koblingen til lagringen er skilt ut i `lagringsavhengigheter` og testet. `Closes #80`.
- `tsc -b` og lint uten feil, `npm test` 1626 av 1626, e2e 434 av 434. De tre nye testene for feilet lagring feiler uten rettelsen.
- Loggmappen legges inn på `main` i en egen PR.

### Åpne punkter
- #126 venter på gjennomgang og fletting. #80 lukkes da.

## 2026-12-12 kl. 19:37 — Idun-Samdal

### Oppgave
Be Oda se på #126.

### Plan
- Sette Oda som gjennomgåer og skrive en kommentar.

### Resultat
- Oda er satt som gjennomgåer på #126 og bedt om å se på den (issuecomment-7657570824), helst slik at den kan flettes søndag 13.12.
- #127 (loggene) er flettet til `main`.

### Åpne punkter
Ingen nye.

## 2026-12-12 kl. 19:40 — Idun-Samdal

### Oppgave
Få alle egne logger inn på `main`.

### Plan
- Legge `.logs/idun-samdal/` inn på `main` i en egen PR, med denne oppføringen.

### Resultat
- Loggmappen legges inn på `main` i en egen PR, som flettes med en gang.

### Åpne punkter
Ingen nye.

## 2026-12-12 kl. 19:48 — Idun-Samdal

### Oppgave
Rette statusen i `README.md`, lage en PR, og lukke de åpne punktene som kan lukkes.

### Plan
- Oppdatere README og samle småpunktene i `deferred-work.md` i en PR.
- Lukke småpunktene i `issues.md` som videre arbeid.

### Resultat
- #129 er åpnet: status 12.12 i `README.md`, og listen «Videre arbeid» i `deferred-work.md`. Ikke flettet.
- 18 punkter er lukket som videre arbeid (ikke gjort). 7 står åpne.
- Den lokale branch-ryddingen er ikke gjort: `tmp/alt` og `base/2.5-lokal` har commits som ikke finnes på GitHub.

### Åpne punkter
- #129 venter på fletting.

## 2026-12-12 kl. 19:50 — Idun-Samdal

### Oppgave
Flette #129 og legge loggene inn på `main`.

### Plan
- Flette #129 og oppdatere `issues.md`, og så legge loggmappen inn på `main` i en egen PR.

### Resultat
- #129 er flettet. Punktene om statusen i README og om #129 er lukket.
- Loggmappen legges inn på `main` i en egen PR, som flettes med en gang.

### Åpne punkter
Ingen nye.

## 2026-12-12 kl. 20:52 — Idun-Samdal

### Oppgave
Sjekke #125 og #126, og flette #126.

### Plan
- Lese gjennomgangene og sjekke status før eventuell fletting.

### Resultat
- #125: ikke klar. Carmen har bedt om endringer på `3cbe57f`, og Oda har ikke pushet noe etterpå. Idun er bedt om «F11: ja/nei».
- #126 var godkjent av Carmen og er flettet. #80 er lukket, og de to punktene om #80 og #126 er lukket i `issues.md`.
- Carmens mindre forslag er ikke tatt: kommentaren over `gjenopprettForrige`, og D1 i spec-en for 4.1 og AD-10, nevner ikke at lagringen settes tilbake når skrivingen feiler.

### Åpne punkter
- Svare «F11: ja» eller «F11: nei» på #125, eventuelt etter en zoomkontroll i Edge.

## 2026-12-12 kl. 20:54 — Idun-Samdal

### Oppgave
Sjekke #129, svare Carmen og føre forslagene inn i `issues.md`.

### Plan
- Lese etterkontrollen, svare på PR-en og legge inn punktene.

### Resultat
- Carmen fant ingen feil i #129, men mente at den burde vært gjennomgått før fletting. Svart på #129.
- Tre forslag er ført inn i `issues.md`.

### Åpne punkter
- Retroen for Epic 3 og kjente begrensninger i README etter #125.
- Siste statusoppdatering i README etter 14.12.
- Kilder i «Videre arbeid» i `deferred-work.md`.

## 2026-12-12 kl. 20:55 — Idun-Samdal

### Oppgave
Få loggen og `issues.md` inn på `main`.

### Plan
- Legge `.logs/idun-samdal/` inn på `main` i en egen PR.

### Resultat
- Loggmappen legges inn på `main` i en egen PR, som flettes med en gang.

### Åpne punkter
Ingen nye.
