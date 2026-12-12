---
title: 'Story 4.1: Husk siste kjøring per ferdigprodukt'
type: 'feature'
created: '2026-12-03'
status: 'done'
baseline_commit: '21126c4'
route: 'dispatch'
review_loop_iteration: 0
context:
  - '{project-root}/.docs/planning-artifacts/epics.md'
  - '{project-root}/.docs/planning-artifacts/architecture/architecture-COSI - MRP-2026-11-22-vedtatt/arkitektur.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Appen glemmer alt når siden lukkes. Neste opplasting kan derfor ikke sammenlignes med forrige kjøring (FR-20, Story 4.2 og 4.3), og Kari ser ikke om en kjøring er tatt vare på. I dag setter `app/kjoring.ts` alltid lagringsstatusen til `IKKE_LAGRET_BLOKKERT` («Midlertidig til lagring av kjøringer er bygd (Story 4.1)»), og kjøringslinjen viser ingen lagringsstatus.

**Approach:** Lag et lite utdrag av hver vellykkede kjøring med bestillingsplan (`domene/utdrag.ts`), og lagre det i nettleseren under én nøkkel per ferdigprodukt (`lagring/lagrede-kjoringer.ts`). `app/kjoring.ts` leser forrige utdrag (steg 3 i AD-12) og lagrer det nye som siste steg før resultatet vises (steg 6). Kjøringslinjen viser lagringsstatusen som tekst. Er lagringen blokkert eller full, vises resultatet som vanlig, med en fast statusmelding i kjøringslinjen.

Sammenligningen (4.2), seksjonen Endringer (4.3), siden Lagrede kjøringer (4.4) og eksporten (4.5) er **ikke** med. `Kjoring.sammenligning` er fortsatt `null` etter 4.1.

## Åpne valg som gruppen må ta før koden skrives

**V1–V7 er godkjent som de står av Sebastian og Idun (4. desember, D3 i gjennomgangen av #66).** Ordlyden er Iduns forslag, bortsett fra statusmeldingen, som står i EXPERIENCE.md og epics.md.

| # | Valg | Forslag |
|---|---|---|
| V1 | Hva står som lagringsstatus i kjøringslinjen? epics.md sier bare «som tekst, ikke bare som ikon» (UX-DR13) | «Lagret i nettleseren» når utdraget er lagret, og «Ikke lagret» ellers. Ingen ikon |
| V2 | Full lagring (`IKKE_LAGRET_FULL`): egen melding, eller samme som blokkert? EXPERIENCE.md har bare meldingen for blokkert | **Samme melding** som for blokkert: «Kjøringen blir ikke lagret, fordi nettleseren ikke tillater lagring. …» Det er sant for Kari i begge tilfeller, og det er én tekst mindre å godkjenne. Typen skiller fortsatt mellom dem, så teksten kan endres senere |
| V3 | Hvordan kunngjøres meldingen om at kjøringen ikke lagres, når statusregionen samtidig sier «Kjøringen er ferdig: 59 bestillingsforslag, 4 kritiske deler.»? Begge kan ikke stå der, og den siste vil erstatte den første | **Én kunngjøring:** meldingen legges etter ferdig-meldingen i samme tekst: «Kjøringen er ferdig: 59 bestillingsforslag, 4 kritiske deler. Kjøringen blir ikke lagret, …». Den kunngjøres én gang (UX-DR29) |
| V4 | Statusmeldingen sier «Eksporter til Excel for å ta vare på den», men eksporten (4.5) finnes ikke før 4.5 er flettet | Bruk den godkjente teksten som den er. 4.5 er planlagt før sjekkpunktet 9. desember. Blir 4.5 kuttet, rettes setningen i samme PR som kuttet. Brukertestbygget (`brukertest`) har ikke 4.1, så testpersonene ser aldri meldingen |
| V5 | Når er lagringen «blokkert», og når er den «full»? | **Full:** `setItem` kaster `QuotaExceededError` (navnet på feilen, også i Firefox). **Blokkert:** `localStorage` kan ikke leses, eller `setItem` kaster en annen feil. Alt annet regnes som blokkert |
| V6 | Hva gjør appen med et lagret utdrag den ikke forstår (ukjent `schemaVersjon`, ødelagt JSON eller feil form)? | Regnes som om det ikke finnes (AD-10), og blir erstattet av det nye utdraget ved neste vellykkede kjøring. Ingen melding til Kari |
| V7 | Leses forrige utdrag allerede i 4.1, når ingen bruker det før 4.3? | Ja, slik epics.md sier (steg 3). Funksjonen `lesLagretKjoring` lages og testes i 4.1, og `app/kjoring.ts` kaller den, men resultatet brukes først i 4.3. Da trenger ikke 4.3 å endre rekkefølgen i AD-12 |

## Boundaries & Constraints

**Always:**
- **Utdraget (`domene/utdrag.ts`, AD-10):** en ren funksjon `lagUtdrag({ ferdigprodukt, tidspunkt, resultat })` som gir en `LagretKjoring` (typen finnes i `typer.ts`): `schemaVersjon: 1`, ferdigproduktet (varenummer og beskrivelse), tidspunktet, delene (varenummer og beskrivelse, i rekkefølgen fra `Resultat`), bestillingsforslagene (varenummer, frigivelsesuke, mengde) og eksepsjonene (varenummer, uke, kode). Ingen tekst, ingen meldinger, ingen tall fra resultattabellen og ikke filnavnet (NFR-10).
- **Lagringen (`lagring/lagrede-kjoringer.ts`):** fortsatt den eneste fila som bruker `localStorage`. To nye funksjoner med samme mønster som `lesIntroSett` og `lagreVisning` (lager som parameter, `try/catch` rundt hver lesing og skriving):
  - `lagreKjoring(utdrag, lager?)` skriver JSON under `cosi-mrp:kjoring:<varenummer på nivå 0>` og gir `'LAGRET'`, `'IKKE_LAGRET_FULL'` eller `'IKKE_LAGRET_BLOKKERT'` (V5). Et nytt utdrag erstatter det gamle for samme ferdigprodukt, og nøklene for andre ferdigprodukter røres ikke (FR-19).
  - `lesLagretKjoring(varenummer, lager?)` gir `LagretKjoring | null`. Ukjent `schemaVersjon`, ødelagt JSON og feil form gir `null` (V6).
  - Prefikset `cosi-mrp:kjoring:` er en eksportert konstant, så 4.4 kan gå gjennom nøklene (AD-10).
- **Hvis noe feiler etter lagringen (D1):** kaster `send` eller `gaTil` etter at det nye utdraget er lagret, settes lagringen tilbake: forrige utdrag skrives tilbake, eller nøkkelen slettes hvis det ikke fantes et (`angreLagring`). Da stemmer «Ingenting er vist eller lagret».
- **En feil når Resultat tegnes (avgjort av Idun 4. desember, punkt 2 i Carmens kontroll):** akseptkriteriet «uventede feil endrer ingen lagret kjøring» gjelder feil i selve kjøringen, altså stegene i `app/kjoring.ts` (AD-12). En feil når Resultat tegnes etterpå, fanges av feilgrensen («Noe gikk galt») og ruller ikke lagringen tilbake. Resultatet er beregnet og riktig, så utdraget er riktige data, og neste sammenligning blir korrekt. En tegnefeil kan også komme lenge etter, for eksempel ved klikk på en celle.
- **Hvis skrivingen feiler (D2):** `lagreKjoring` sletter det forrige utdraget for ferdigproduktet, så neste opplasting ikke sammenlignes med en eldre kjøring enn den Kari så.
- **Kjøringen (`app/kjoring.ts`, AD-12):** `KjoringAvhengigheter` får `lesForrige(varenummer)` og `lagre(utdrag)`, så testene kan gi en falsk lagring. Ved `GYLDIG` og bestillingsplan valgt (`BESTILLINGSPLAN` eller `BEGGE`): les forrige utdrag (steg 3), lag utdraget, lagre det som **siste steg før** `VIS_KJORING` (steg 6), og sett `Kjoring.lagring` til svaret fra `lagre`. Med bare produksjonskapasitet lagres ingenting (`IKKE_LAGRET_BARE_KAPASITET`, FR-30). Valideringsfeil, filfeil, uventet feil, tidsgrense og en feil mens utdraget lages, gir ingen lagring (FR-4, NFR-9).
- **Kjøringslinjen (UX-DR13):** lagringsstatusen står som tekst sammen med horisont, fil og tidspunkt (V1). Er `lagring` `IKKE_LAGRET_BLOKKERT` eller `IKKE_LAGRET_FULL`, står statusmeldingen fast i kjøringslinjen så lenge resultatet vises, uten lukkeknapp, popup eller toast (UX-DR29, V2).
- **Kunngjøringen:** meldingen om at kjøringen ikke lagres, kunngjøres én gang gjennom statusregionen, sammen med ferdig-meldingen (V3).
- **Tekstene** står i `tekster/nb.ts` (AD-9).

**Ask First:**
- Endringer i `LagretKjoring`, `Lagringsstatus` eller `Kjoring` i `typer.ts` (koordinatoren eier typene, AD-3). Planen trenger ingen.
- Andre lagringsnøkler enn `cosi-mrp:kjoring:<varenummer>`.

**Never:**
- Excel-filen, filnavnet, resultattabellen eller meldingstekstene i lagringen (NFR-10).
- `localStorage` utenfor `lagring/lagrede-kjoringer.ts` (unntaket `public/visning.js` gjelder bare visningen).
- Sammenligningen, seksjonen Endringer, siden Lagrede kjøringer eller eksporten (4.2–4.5).
- Endringer på `brukertest`-branchen. 4.1 går bare til `main`.

## Rekkefølge og avhengigheter

4.1 bygger på `main` `21126c4` og trenger ingen annen story. 4.2 (sammenligningen) kan bygges samtidig, siden den bare bruker `LagretKjoring` fra `typer.ts`. 4.3 og 4.4 trenger 4.1. Reserverekkefølgen i epics.md setter 4.1 først.

## Tester (AD-16, AD-18: `test:e2e` kjøres, siden `ui/` og `app/` endres)

**Enhet** (`tests/domene/`, `tests/lagring/`, `tests/app/`):
- `lagUtdrag` for testeksempel 01 gjennom den ekte kjeden: `schemaVersjon` 1, ferdigprodukt 100-002, alle delene i rekkefølge, 59 bestillingsforslag med varenummer, frigivelsesuke og mengde, og eksepsjonene med varenummer, uke og kode. JSON-en har ikke filnavnet, ingen meldingstekst og ingen tall fra resultattabellen.
- `lagreKjoring` og `lesLagretKjoring` med en falsk lager: lagret utdrag leses tilbake likt, et nytt utdrag erstatter det gamle for samme ferdigprodukt, et annet ferdigprodukt er urørt, ukjent `schemaVersjon`, ødelagt JSON og feil form gir `null`, `QuotaExceededError` gir `IKKE_LAGRET_FULL`, en annen feil og `null`-lager gir `IKKE_LAGRET_BLOKKERT`.
- `app/kjoring.ts` med falsk worker og falsk lagring: ved gyldig svar med bestillingsplan leses forrige, og `lagre` kalles én gang før `VIS_KJORING`, og `Kjoring.lagring` er svaret fra `lagre`. Ved valideringsfeil, filfeil, uventet feil og tidsgrense kalles `lagre` aldri. Ved bare produksjonskapasitet kalles `lagre` aldri, og statusen er `IKKE_LAGRET_BARE_KAPASITET`.
- Tekstene: lagringsstatus (V1), statusmeldingen og kunngjøringen med ferdig-meldingen (V3).

**Playwright:**
- Testeksempel 01 lastet opp to ganger, så siden lastet på nytt i samme nettleserkontekst: `localStorage` har én nøkkel `cosi-mrp:kjoring:100-002` (i tillegg til intro og visning), med `schemaVersjon` 1 og siste tidspunkt, og den inneholder ikke filnavnet eller tall fra resultattabellen (NFR-10).
- Kjøringslinjen viser «Lagret i nettleseren» etter en vellykket kjøring.
- **Blokkert lagring** (samme oppsett som «blokkert lagring» i `appskall.spec.ts`): testeksempel 01 gir riktig resultat (59 forslag, 4 kritiske deler), statusmeldingen står i kjøringslinjen, og statusregionen sier ferdig-meldingen og meldingen om lagring i samme tekst.
- **Full lagring:** `setItem` kaster `QuotaExceededError`: samme melding som blokkert (V2).
- Valideringsfeil (`validering/V-F05.xlsx`) etter en vellykket kjøring endrer ikke det lagrede utdraget.

## Spec Change Log

| Dato | Endring | Av |
|---|---|---|
| 2026-12-03 | Første utkast | Claude (for Idun) |
| 2026-12-04 | Sebastians gjennomgang av #66: D1 og D2 (alternativ A) er inn under Always, V1–V7 godkjent av Sebastian og Idun (D3). Statusmeldingen er tekst med «ⓘ» (DESIGN.md). Den samlede kunngjøringen står i `nb.ts` (`ferdigIkkeLagret`), og vilkåret «blokkert eller full» i `ui/felles/lagringsstatus.ts`. Formsjekken kontrollerer eksepsjonskoden | Claude (for Idun) |
| 2026-12-04 | Carmens kontroll av #66: tilbakerullingen er funksjonen `gjenopprettForrige` i `lagring/`, med tester for å skrive tilbake forrige utdrag og slette nøkkelen. En feil når Resultat tegnes, ruller ikke tilbake (punkt 2, avgjort av Idun). Status `ready-for-dev`. AD-10 og AD-12 er oppdatert med D1, D2 og rekkefølgen (punkt 3, godkjent av Idun som koordinator) | Claude (for Idun) |
| 2026-12-07 | Status `done`: storyen er flettet til `main` (#66, 4.12). Tiltak T1 i retroen for Epic 4 (`epic-4-retro-2026-12-07.md`) | Claude (for Sebastian) |
| 2026-12-12 | Oppfølging (#80): `angre` settes når `lagre` er kalt, uansett svar. Feiler lagringen (D2 sletter forrige utdrag) og det deretter kommer en uventet feil (D1), skrives forrige utdrag tilbake. Koblingen til lagringen ligger i `lagringsavhengigheter` i `app/kjoring.ts` og er testet | Claude (for Idun) |

</frozen-after-approval>
