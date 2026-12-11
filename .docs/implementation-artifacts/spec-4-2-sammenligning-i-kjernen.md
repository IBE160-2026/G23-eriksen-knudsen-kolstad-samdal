---
title: 'Story 4.2: Sammenligning i kjernen'
type: 'feature'
created: '2026-12-03'
status: 'done'
baseline_commit: '21126c4'
route: 'dispatch'
review_loop_iteration: 0
context:
  - '{project-root}/.docs/planning-artifacts/epics.md'
  - '{project-root}/.docs/planning-artifacts/architecture/architecture-COSI - MRP-2026-11-22-vedtatt/arkitektur.md'
  - '{project-root}/.docs/implementation-artifacts/spec-4-1-husk-siste-kjoring.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Kari laster opp en ny fil om morgenen etter en ny kundeordre, og vil se nøyaktig hva som er endret siden forrige kjøring: hvilke bestillingsforslag som er nye, endret eller borte, hvilke eksepsjoner som er nye eller borte, og om deler er lagt til eller fjernet (FR-20, UJ-3). Appen har ingen kode som sammenligner to kjøringer.

**Approach:** En ren funksjon `sammenlign(forrige, ny)` i `domene/sammenlign.ts` som tar to utdrag (`LagretKjoring`, AD-10) og gir en `Sammenligning` (typen finnes i `typer.ts`) med linjer i gruppene Bestillingsforslag, Eksepsjoner og Deler, i den rekkefølgen (AD-11). Den sjekkes mot arket Sammenligning i `testeksempel-03-fasit.xlsx`, begge veier.

Ingen skjerm og ingen tekst. Kjøringen bruker ikke funksjonen før 4.3 (Endringer på Resultat), og eksporten bruker den i 4.5.

## Åpne valg som gruppen må ta før koden skrives

| # | Valg | Forslag |
|---|---|---|
| S1 | **Rekkefølgen i hver gruppe.** Fasit 03 sorterer ikke etter uke først, men etter delenes plass i stykklisten og så uke: 300-002 uke 1 og 2, så 200-002 uke 3, så 300-003 uke 1. AD-11 sier bare «samme rekkefølge som arket» | Delenes rekkefølge i den **nye** kjøringens stykkliste, så uke («hele delen» før uke 1), og for eksepsjoner typen i rekkefølgen i `EKSEPSJONSKODER`. Det gir fasiten nøyaktig |
| S2 | Hvor står linjene for en del som bare fantes i den **forrige** kjøringen (fjernet fra stykklisten)? Fasiten har ikke et slikt tilfelle | Etter delene i den nye stykklisten, i den gamle rekkefølgen. Da står de sist i hver gruppe, og «Fjernet»-linjen for delen står i gruppen Deler |
| S3 | Står samme varenummer og uke to ganger i ett utdrag (skal ikke skje, FR-17) | Den siste gjelder. Ingen feil |
| S4 | Rekkefølgen i gruppen Deler | Samme regel som S1 og S2: nye deler der de står i den nye stykklisten, fjernede deler sist |
| S5 | **Tidspunktet for forrige kjøring.** Endringer (4.3) skal si «13.11 kl. 07:31 → 08:04», men `Sammenligning` har bare linjene | **Typeendring:** `Sammenligning` får `forrigeTidspunkt: string`, og `sammenlign` fyller det ut fra det forrige utdraget. Det er en endring i `typer.ts` (AD-3), så koordinatoren (Idun) og en som bruker typen (Carmen) må godkjenne den. Den hører hjemme her, ikke i 4.3, siden det er `sammenlign` som lager typen |

## Boundaries & Constraints

**Always:**
- `sammenlign` er en ren funksjon i `domene/` og bruker bare typer og konstanter fra `domene/typer.ts` (AD-2, AD-11).
- Et bestillingsforslag kjennes igjen på varenummer og frigivelsesuke. Samme varenummer og uke med ny mengde er `ENDRET_MENGDE`. Et forslag som har flyttet uke, gir `FJERNET` i den gamle uken og `NY` i den nye. Med rekkefølgen i S1 står de rett under hverandre når delen ikke har andre endringer mellom de to ukene.
- En eksepsjon kjennes igjen på varenummer, uke og type. Utdraget har ingen melding, så en endret melding alene gir aldri en linje.
- En del som er lagt til i eller fjernet fra stykklisten, gir en linje i gruppen Deler.
- Endringskodene er `NY`, `ENDRET_MENGDE`, `FJERNET` og `BORTE`, uten tekst (AD-9). Teksten («Nytt», «Ny», «Endret mengde», «Fjernet», «Borte») lages i 4.3.
- Like utdrag gir ingen linjer, også når tidspunktet er ulikt.

**Ask First:**
- Endringer i `Sammenligning`, `Sammenligningslinje` eller `LagretKjoring` i `typer.ts` (AD-3). Planen trenger én: `forrigeTidspunkt` i `Sammenligning` (S5).

**Never:**
- Tekst eller meldinger i linjene.
- Kall fra `app/` eller `ui/` i denne storyen. `app/kjoring.ts` kaller `sammenlign` i 4.3 (steg 4 i AD-12).

## Rekkefølge og avhengigheter

4.2 bygger på `main` `21126c4` og trenger ikke 4.1. Fasittesten lager utdragene selv med samme innhold som `lagUtdrag` i 4.1, så 4.2 kan bygges og flettes uavhengig. Når begge er flettet, kan testen bruke `lagUtdrag`. 4.3 trenger både 4.1 og 4.2.

## Tester (AD-16: bare `domene/` og `tests/` endres, så `test:e2e` trengs ikke)

**Fasittest** (`tests/fasit/sammenligning.test.ts`):
- Testeksempel 02 og 03 kjøres samme vei som appen og gjøres om til utdrag. `sammenlign(02, 03)` og `sammenlign(03, 02)` gir nøyaktig linjene og rekkefølgen i arket Sammenligning i fasit 03 (FR-20, SM-5).
- Samme fil sammenlignet med seg selv gir ingen linjer.
- Arket leses av en ny, streng leser i `tests/hjelpere/fasit-leser.ts` (`lesFasitSammenligning`). Den kaster ved ukjent linje, ukjent eksepsjonstype eller feil overskrift, og er sjekket mot eksemplene `SAMMENLIGNING_02_TIL_03` og `SAMMENLIGNING_03_TIL_02` i `typer-eksempler.ts`.

**Enhet** (`tests/domene/sammenlign.test.ts`): endret mengde, flyttet uke (FJERNET og NY rett etter hverandre), ny og borte eksepsjon i samme uke, «hele delen» før uke 1, ny del (eksemplet `SAMMENLIGNING_NY_DEL`), fjernet del med forslag (S2), og gruppenes rekkefølge.

## Spec Change Log

| Dato | Endring | Av |
|---|---|---|
| 2026-12-03 | Første utkast, med koden | Claude (for Idun) |
| 2026-12-04 | Sebastians gjennomgang av #67: S1–S5 godkjent av Sebastian og Idun (4. desember). Typeendringen (S5) er skilt ut i en egen PR (#78), slik AD-3 sier (D1). Forbeholdet om flyttede forslag står i AC-en for 4.3 i `epics.md` (D2). Testene for `forrigeTidspunkt`, rekkefølgen med fjernede og flyttede deler, og «hele delen» før uke 1 er lagt inn, og fasittesten bruker `lagBestillingsplan` fra worker-en | Claude (for Idun) |
| 2026-12-04 | Carmens kontroll av #67: status `ready-for-dev`, siden S1–S5 er godkjent. Egen regresjonstest for S3 (samme nøkkel to ganger: den siste gjelder) i `tests/domene/sammenlign.test.ts`. Forbeholdet i AC-en for 4.3 i `epics.md` er godkjent av Idun (koordinator) 4. desember. Sebastian, som foreslo det (D2), er bedt om å bekrefte i #67. #78 flettes før #67 (AD-3) | Claude (for Idun) |
| 2026-12-04 | Carmen godkjente #67 og forbeholdet i AC-en for 4.3. Forbeholdet ble lagt til i `epics.md` 4.12.2026 etter D2 i Sebastians gjennomgang av #67, og er godkjent av Idun som koordinator og av Carmen. Opplysningen om dato og godkjenning er flyttet fra selve AC-en hit, etter Carmens forslag. #78 er flettet (`0bf7061`), og `main` med 4.1 er hentet inn: ordbanken har både «Utdrag» og den nye «Før/etter-sammenligning» | Claude (for Idun) |
| 2026-12-03 | S5: `forrigeTidspunkt` i `Sammenligning` (flyttet hit fra 4.3, der overskriften trenger det). Eksemplene i `typer-eksempler.ts` har fått tidspunktet | Claude (for Idun) |
| 2026-12-07 | Status `done`: storyen er flettet til `main` (#67, 4.12). Tiltak T1 i retroen for Epic 4 (`epic-4-retro-2026-12-07.md`) | Claude (for Sebastian) |

</frozen-after-approval>
