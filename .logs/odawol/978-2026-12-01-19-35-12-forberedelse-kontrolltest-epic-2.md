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
