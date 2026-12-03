# Prøvetest-beslutningen i en PR, og duplikatet av brukertest-resultat.md

## 2026-12-03 kl. 20:05 — Odawol

### Oppgave
Oda ba om en PR fra main med det som bare fantes lokalt på 3.4-grenen, og om å slette den lokale, ucommittede `brukertest-resultat.md`. Den var laget ved en feil, fordi grenen var eldre enn #59.

### Plan
- Ny gren `docs/provetest-utenfor-gruppen` fra `origin/main` i et eget worktree.
- Føre B4 (prøvetest med en person utenfor gruppen, avgjort 3.12) inn i main-versjonene, i stedet for å kopiere de lokale filene.
- Se [998-provetest-utenfor-gruppen](998-2026-12-03-19-00-30-provetest-utenfor-gruppen.md) og [996-status-mot-provetesten](996-2026-12-03-19-45-00-status-mot-provetesten.md).

### Resultat
- PR #64: PRD §8.1, EXPERIENCE.md (punkt 2 og spørsmål 2 lukket), ordbanken (Prøvetest, og nye Oppgavelapp, Rubrikk, Notatskjema), B4 i `gruppens-avklaringer-2026-12-01.md`, og `brukertest-resultat.md` (avsnitt 10 og notatskjemaet bruker P0). Ingen reviewer er satt.
- Den lokale `.docs/brukertest/brukertest-resultat.md` er slettet. Det er tatt en kopi i scratchpad (`brukertest-resultat-lokal-kopi.md`).
- Introduksjonen og nullstillingen er ikke tatt med, fordi de ikke er avgjort.

### Åpne punkter
- Ingen. De ucommittede endringene i `prd.md`, EXPERIENCE.md og `ordbank.md` på 3.4-grenen er forkastet etter ønske fra Oda (dekket av #64, patch tatt vare på i scratchpad som `forkastet-3.4.patch`).

## 2026-12-03 kl. 20:30 — Odawol

### Oppgave
Oda meldte at Sebastian har godkjent introduksjonsteksten, og at grensen på 3 minutter ikke skal nevnes.

### Plan
- Føre den godkjente teksten (fra doc-en https://claude.ai/artifact/Rzz4SC7WKa7ryMFsZLU2tX) inn i #64, som allerede endret de samme filene.

### Resultat
- Commit `333cb98` på `docs/provetest-utenfor-gruppen` (#64, pushet): ny introduksjon i EXPERIENCE.md › Brukertest og `brukertest-resultat.md` avsnitt 4, `[ASSUMPTION]` fjernet, spørsmål 1 lukket, PRD §9 nr. 4 og statuslinjen satt som avgjort, B1 i avklaringslista oppdatert. Ny tittel på #64 og en kommentar om endringen.
- Claude-minnet om introduksjonen er slettet, siden spørsmålet er avgjort.

### Åpne punkter
- Avgjørelsen er registrert som godkjent av Sebastian og Oda. Carmen sa ja til Sebastians eldre tekst 1.12, og Idun har ikke svart på den strammede teksten.
