# Retro Epic 2: rettelser etter Iduns svar

## 2026-12-04 kl. 21:16 — Odawol

### Oppgave
Sjekke om kommentarene på #67 og #70 krevde noe av Oda, og så gjøre Iduns tre små rettelser i retroen for Epic 2 (#61).

### Plan
- Les kommentarene på #67, #70 og PR-ene der Oda er nevnt (#68, #58, #61).
- Rett `epic-2-retro-2026-12-01.md` på `docs/epic-2-retro` etter Iduns kommentar 3.12 og svarene hennes på T1–T8.

### Resultat
- #67 er flettet, og #70 venter på Carmen. Ingenting av det var til Oda. I #68 har Oda svart på E5, og i #58 står Sebastians svar allerede i konklusjonen.
- Retroen er rettet i `1b837ae` (pushet til `docs/epic-2-retro`):
  - T3 og F7 står som ferdige (#57, 3.3-specen), og Sebastians svar trengs ikke;
  - Iduns logger er pushet til `Idun/Branch`;
  - T1 er ferdig (#62 flettet 3.12);
  - en ny statuskolonne viser Iduns svar på T1–T8, og svarene på de åpne spørsmålene (T5, `sprint-status.yaml`) står der.
- Kommentar på #61 med oppsummering av rettelsene.
- Vercel har nådd dagens grense for gratis deploys (100/dag), så forhåndsvisningene feiler fram til i morgen. Prøvetesten bruker `37d2d7e` og er ikke rammet.

### Åpne punkter
- Flett #61 (retroen er godkjent av Idun).

## 2026-12-06 kl. 13:20 — Odawol

### Oppgave
Oda ba om å sjekke om hun hadde fått tilbakemeldinger på PR-ene sine, og deretter flette #61.

### Plan
- Gå gjennom åpne og nylig flettede PR-er, nevnelser og tildelte issues.
- Flette #61 med squash, slik gruppen har gjort i det siste.

### Resultat
- Ingen tilbakemeldinger krevde handling. #61 var godkjent av Idun, og alle punktene hennes var rettet i `1b837ae`. Etter at #79–#85 ble flettet, har det bare kommet kvitteringer. Sebastian løste Vercel-forespørselen i #63 5. desember.
- #61 er flettet til `main` med squash som `e2543ae`. Vercel-sjekkene feilet bare på grunn av byggegrensen på gratisplanen, og PR-en inneholder ikke kode. Branchen `docs/epic-2-retro` er ikke slettet.
- Lukket punktet «flett #61» i `issues.md`.

### Åpne punkter
Ingen.
