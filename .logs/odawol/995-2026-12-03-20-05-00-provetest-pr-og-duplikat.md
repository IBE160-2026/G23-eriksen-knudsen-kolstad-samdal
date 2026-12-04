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

## 2026-12-04 kl. 11:37 — Odawol

### Oppgave
Oda meldte at Sebastian og Idun godkjenner introduksjonsteksten, uten setningen om grensen på 3 minutter. Gruppen er uenig om hvordan prøvetesten skal gjøres, og inntil videre gjør en person utenfor gruppen både prøvetesten og brukertesten. Det kan endres fordi gruppen er presset på tid og hvem som er tilgjengelig. Dokumentene skulle oppdateres, og forslaget vises til Oda.

### Plan
- #64 var flettet, så ny gren `docs/provetest-og-introduksjon-4-12` fra `origin/main` i worktree i scratchpad.
- Oppdatere B1 og B4 i `gruppens-avklaringer-2026-12-01.md`, `brukertest-resultat.md` (status, avsnitt 1, 4, 10 og 11), EXPERIENCE.md › Brukertest og Åpne designbeslutninger 1, og PRD §8.1 og §9 nr. 4.

### Resultat
- Commit `fb09966` på `docs/provetest-og-introduksjon-4-12` (pushet, PR #77, reviewere Idun og Sebastian): introduksjonen står som godkjent av Sebastian, Idun og Oda (3.–4.12). B4 har et tillegg «Inntil videre (Oda, 4. desember)»: det er åpnet for at samme person som gjør prøvetesten, også kan gjøre brukertesten. Det betyr ikke at det blir slik, bare at det er mulig (Oda presiserte dette). Iduns forslag 4.12 om at P0 ikke er med i brukertesten, er derfor ikke en fast regel.
- `brukertest-resultat.md` avsnitt 10 nevner ulempen (P0 har sett oppgavene) og har et forslag om at testlederen ikke sier til P0 om svarene var riktige. Avsnitt 11 sier at P0 merkes «gjorde prøvetesten 5.12» i merknaden, så resultatet kan leses med og uten P0.
- Tolkningen «samme person som testperson i begge» er Claudes lesning av meldingen, ikke bekreftet av Oda.

### Åpne punkter
- Gruppen er uenig om hvordan prøvetesten gjøres. Muligheten for at samme person gjør prøvetest og brukertest er midlertidig og kan bli endret.
- Forslaget om at testlederen ikke sier til P0 om svarene var riktige, og merkingen av P0 i resultatet, er ikke godkjent av gruppen.
- Carmen har bare sagt ja til Sebastians eldre tekst (1.12), ikke den strammede introduksjonen.
