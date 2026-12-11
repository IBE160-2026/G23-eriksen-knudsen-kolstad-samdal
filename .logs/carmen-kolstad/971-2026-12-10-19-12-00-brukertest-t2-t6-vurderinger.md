# Brukertest: T2–T7-vurderinger og T6

> Omnummerert fra 979 til 971 da loggene ble samlet 11.12, fordi nummeret 979 allerede var brukt. Originalen ligger på `Carmen/Branch` (`9189ea4`). Innholdet under er ikke endret.

## 2026-12-10 kl. 19:12 — Carmen Kolstad

### Oppgave
Kartlegge status for brukertesten (SM-3), gjennomføre en intern gjennomkjøring av testen selv,
gi blinde andrevurderinger av oppgave 2 (B5) og ferdigstille mine tildelte GitHub-oppgaver
(#103, #105, #108, #109) før Correct Course og refleksjonsrapporten.

### Plan
- Statuskartlegging uten endringer (CLAUDE.md, logger, git, GitHub).
- Intern gjennomkjøring på det frosne bygget (brukertest @ 98fa269), lappene én og én uten fasit.
- Vurdering mot fasit og rubrikk (avsnitt 5 og 6), deretter blinde vurderinger av T3, T4, T5, T7 og T2.
  Hver vurdering ble gjort før de tidligere vurderingene ble vist, og sammenlignet etterpå.
- Dokumentere gjennomkjøringen som T6 i egen worktree og branch (docs/brukertest-t6), utenfor SM-3.
- Alle endringer, commits, push og PR-oppdateringer bare etter eksplisitt godkjenning.

### Resultat
**Gjennomført**
- Intern gjennomkjøring ca. kl. 13:20–13:35: oppgave 1 løst på 0:05, oppgave 2 på ca. 0:30 og oppgave 3 på ca. 0:30.
  Testen er ikke blind, fordi jeg kjente fasiten og rubrikken.
- Blinde andrevurderinger av oppgave 2:
  - T3 og T4: A og B dekket, løst. Enig med førstevurderingen. #92 og #102 ble flettet 10.12 med
    Sebastian og Oda som vurderere, så mine vurderinger er en uformell tredje.
  - T5: A og B dekket, løst på 1:13. Postet som kommentar på #103 (17:35), med PS om at basen må endres til main.
  - T7: A og B ikke dekket. Ikke publisert, fordi oppgaven allerede var vurdert av Oda og Sebastian (#108).
  - T2: A og B dekket. Tidsregelen er uavklart, fordi tiden er notert som «3 min» og protokollen sier «Ved 3:00 er
    oppgaven feilet». Postet som kommentar på #105 (18:58) med tre spørsmål til Idun (tid, A eller B, F1).
- T6 dokumentert i avsnitt 11 i `.docs/brukertest/brukertest-resultat.md` på docs/brukertest-t6:
  - `e9f25d0` Brukertest: resultat for T6 (10.12)
  - `dbebfe9` (Oda) vurdering av oppgave 2: godkjent
  - `d410b68` Sebastians vurdering ført inn: «Godkjent (Oda og Sebastian)», og merknad om at B6 ikke er formelt endret
- PR #109 opprettet (base docs/brukertest-t5, reviewere Oda og Idun) og beskrivelsen oppdatert.
  Alle Vercel-sjekkene er grønne, status MERGEABLE CLEAN.
- T6 holdes utenfor SM-3. Svar, tider og avvik fra prosedyren er ikke endret etter innføringen.
- Claude Code og ChatGPT ble brukt som støtte gjennom hele dagens vurderingsarbeid, dokumentasjon og
  GitHub-arbeid. Alt er gjennomgått og bekreftet av meg.

**Ikke gjort (bevisst)**
- Ingen rebase, baseendring eller fletting av #109. Den venter på #103.
- Carmen/Branch, ordbanken, brukertest-branchen og Excel-filene er ikke rørt.

### Åpne punkter
- #109: når #103 er flettet til main, rebase docs/brukertest-t6 på main, løse konflikten i
  oversikten, endre basen til main og flette.
- #105 (T2): avventer Iduns svar om tid (før 3:00 eller ikke), A eller B, og F1. Gruppen avgjør uenigheten (avsnitt 6).
- #103 (T5): Oda må føre inn meg som andre vurderer, endre basen til main og løse konflikten.
- B5 og B6: gruppen avklarer formelt om Sebastian kan vurdere oppgave 2. B6 sier nei, men han har vurdert T2, T6 og T7.
- Gruppen avgjør om T6 skal telle i SM-3.
