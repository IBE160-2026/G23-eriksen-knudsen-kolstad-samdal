# Henting av `main` inn i `Idun/Branch`, og ordbanken

## 2026-11-30 kl. 22:30 — Idun-Samdal

### Oppgave
Hente `origin/main` inn i `Idun/Branch` etter at Epic 2 var flettet, og rydde i ordbanken.

### Resultat
- `origin/main` er merget inn i `Idun/Branch` (`d63185c`, ikke pushet). Det kom inn Story 2.5, 2.9, 2.10 og 2.11, planen fra kuttmøtet (`sprint-change-proposal-2026-11-30.md`, endringer i PRD, arkitektur, EXPERIENCE.md og `epics.md`) og README.
- Én konflikt, i `.docs/ordbank.md` (linjene «Brukertest» og «Prøvetest»). Løst med `main`s versjon, som har de nye datoene fra kuttmøtet (7.–10.12).
- **Feil som jeg gjorde og rettet:** første gang løste jeg konflikten med `git checkout --theirs`, som tok hele ordbanken fra `main`. Da forsvant innhold som bare finnes på grenen (blant annet seksjonen «Brukergrensesnitt» og flere begreper). Det ble oppdaget ved å sammenligne mot grenen før pushing. Den ikke-pushede merge-commiten ble angret (`git reset --hard` til forrige commit, uten tap, siden alt var committet), og flettingen er gjort på nytt med bare de to konfliktlinjene fra `main`.
- Etter flettingen sto «Forfalt mengde» to ganger i ordbanken: min definisjon fra Story 2.11 (via `main`) og en eldre på grenen. Etter ønske fra Idun er den eldste beholdt, og min er fjernet (`d2a90d9`).
- Ikke-sporede filer (`.docs/refleksjon/refleksjonsrapport.docx` og `.convert-research-docx.mjs`) er urørt. Ingen tester er kjørt etter flettingen. Grenen skilte seg før flettingen bare i dokumenter og logger fra `main`.

### Åpne punkter
- `main` har min definisjon av «Forfalt mengde» (fra #44), mens grenen har den eldste. De må samsvare. Det krever en egen PR mot `main` eller at grenen flettes dit.
- `Idun/Branch` er ikke pushet (merge-commit, ordbank-commit og loggene).
- Lokale rester som kan ryddes: `story/…`-grenene, `work/2.5-merge`, `base/2.5-lokal`, `tmp/alt`, `tmp/2.7-ren` og `tmp/2.7-med-2.5`.
