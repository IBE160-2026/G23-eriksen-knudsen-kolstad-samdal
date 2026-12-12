# Gjennomgang av #118 og Sebastians merknader til #114

## 2026-12-11 kl. 21:03 — Carmen Kolstad

### Oppgave
Lese Sebastians nye kommentar i #114 og vurdere om grunnlaget er godt nok til å starte implementeringen. Deretter gå grundig gjennom #118 (spec-filen for Story 1.8, flettet av Idun) mot Story 1.8, dokumentasjonen og implementeringen, og godkjenne den i etterkant.

### Plan
- Lese #114: nye gjennomganger og kommentarer fra Oda, Sebastian og Idun, og om noen av de sju gruppebeslutningene er besvart.
- Sammenligne spec-en i #118 med originalen på `story/1.8-kontroll-stykkliste` (`d6d2b9c`), med Story 1.8 i `epics.md`, med AD-15 og med koden og testene fra #33 og #36.
- Godkjenne og publisere kommentaren først når Carmen har godkjent teksten.

### Resultat
- **#114, Sebastians kommentar (20:50):** Han godkjente i etterkant. Alle de 12 punktene hans er håndtert, og han har regnet tallene i forslag 3 på nytt uten å finne feil. Han har tre nye merknader:
  1. Hjelpeteksten: «Planlagte ordremottak viser når varene fra forslagene kommer.»
  2. Akseptansekriteriet skal kreve koblingen med `aria-describedby` uten å love når skjermleseren leser teksten, og en manuell kontroll med NVDA.
  3. Beslutning 2: kravet om endring for oppgave 3 står, men en ny vurdering av oppgave 2 kan gi et tilsvarende krav der.

  **Carmen støtter alle tre** og vil ta dem i samme PR som implementeringen, hvis gruppen er enig.
- **#114, ellers:** Ingen av de sju gruppebeslutningene er besvart. Oda har ikke skrevet noe siden «ba om endringer» kl. 16:19.
- **Vurdering:** Implementeringen bør ikke starte før det er satt ansvarlige (beslutning 1) og arbeidet lørdag 12.12 er avklart (beslutning 6).
- **#118, gjennomgangen:**
  - Spec-en er identisk med originalen, bortsett fra `status: 'done'`.
  - Den dekker alle akseptansekriteriene i Story 1.8.
  - Alle filene i kodekartet finnes på `main`.
  - Testene dekker V-S01–V-S29, V-S03 på rad 1002 og V-G04.
  - De tre åpne spørsmålene er løst med alternativ A (AD-15, `heltall.ts` og underdelene).
- **Avvik i #118 (hindrer ikke godkjenning):**
  - De seks oppgavene står som `[ ]`, mens de andre spec-ene for Epic 1 har `[x]`.
  - De åpne spørsmålene er ikke merket som avgjort.
  - Kodekartet er utdatert: linjenumrene i `typer.ts` stemmer ikke, `heltall.ts` står som «ny» selv om den kom fra Story 1.6, og `celler.ts` og `valider.ts` mangler.
  - Testene er ikke kjørt. PR-en endrer bare et dokument.
- **#118 er godkjent i etterkant** kl. 21:03, med Carmens kommentar. Anbefalingen der er å krysse av oppgavene og merke spørsmålene som avgjort. Gjennomgått med støtte fra Claude Code og bekreftet av Carmen.
- Spec-filen er ikke endret, og implementeringen av correct course er ikke startet.

### Åpne punkter
- Sebastians tre merknader til #114 tas i PR-en for implementeringen, hvis gruppen er enig.
- Spec-en for Story 1.8: oppgavene bør krysses av og de åpne spørsmålene merkes som avgjort (anbefalt til Idun i #118).
