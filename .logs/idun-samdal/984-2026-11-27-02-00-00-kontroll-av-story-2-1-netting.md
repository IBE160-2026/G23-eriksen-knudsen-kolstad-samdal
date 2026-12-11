# Kontroll av Story 2.1: Netting for én del (PR #43)

## 2026-11-27 kl. 02:00 — Idun-Samdal

### Oppgave
Kontrollere Carmens PR #43 (Story 2.1, nettingen for én del), godkjenne den og be Carmen flette.

### Plan
- Lese `src/domene/netting.ts` og testene mot ACene i Story 2.1 og AD-3 og AD-7.
- Kjøre PR-hodet (`d5fd25e`) og kontrollere reglene uavhengig mot alle fem fasitene.

### Resultat
- Kjørt: `npm test` 1040/1040, `tsc -b` og lint uten feil.
- Eget engangsskript (slettet etterpå) leste testeksempel 01–05 og fasitene med SheetJS og matet `beregnNetting` med lager, SS, ledetid, mottak og bruttobehov for alle 46 delene. Alle fem beregnede rader ble sammenlignet mot Fasittabell: 0 avvik.
- Svar på Carmens spørsmål: typene i `netting.ts` beholdes (AD-3 tillater typer som bare brukes inne i én del, og `domene/` er én del).
- Godkjenning postet på PR #43 med to små forslag (eget navn på `Nettingsvar.planlagteMottak`, og at 2.3 ikke bør anta noe annet om mottak utenfor uke 1..H). Carmen er bedt om å flette. PR-en har `main` som base.

### Åpne punkter
- PR #43 venter på at Carmen fletter den.
- Forslagene til Carmen (navnet på `Nettingsvar.planlagteMottak`) bør tas før Story 2.2 begynner å bruke feltet.
