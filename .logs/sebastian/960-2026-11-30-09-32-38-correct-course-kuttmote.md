# Correct course til kuttmøtet

## 2026-11-30 kl. 09:32 — Sebastian

### Oppgave
Sebastian kjørte `bmad-help` for å se hvor prosjektet står, og startet så `bmad-correct-course`. Prøvetesten rundt 27.11 og milepælen for kuttmøtet 30.11 holdt ikke, så det trengs en ny plan for trinn 1–3 og brukertesten å ta med til kuttmøtet i dag.

### Plan
- `bmad-help`: status fra `main`, åpne PR-er og `epics.md`. Epic 1 ferdig. 2.1–2.4 og 2.6 flettet. 2.5 (#48) og 2.7–2.11 (#39–#44) venter på ny gjennomgang fra Carmen etter Iduns svar 26.11. Epic 3 og 4 er ikke startet. Det finnes ingen `sprint-status.yaml`.
- `bmad-correct-course` i trinnvis modus: sjekklisten (§1–4), seks endringsforslag godkjent ett for ett, deretter forslaget samlet.
- Valg underveis: brukertesten flyttes cirka fem dager (7.–10.12). Reserverekkefølgen for Epic 4 holder 4.1 og 4.5 og kutter sammenligningen først. Endringene føres inn i dokumentene først etter at gruppen har godkjent dem.
- Forslaget: [sprint-change-proposal-2026-11-30.md](../../.docs/planning-artifacts/sprint-change-proposal-2026-11-30.md)

### Resultat
- `.docs/planning-artifacts/sprint-change-proposal-2026-11-30.md` med status «godkjent av Sebastian 30.11, venter på gruppen (kuttmøtet 30.11)».
- Vei: hybrid. Planen justeres direkte, kuttet av trinn 4 og 5 føres inn som besluttet etter PRD §7.1 (trinn 1–3 var ikke testet), og Epic 4 får en reserverekkefølge. Omfanget er moderat. Ingen endring i arkitekturen, koden eller testdataene.
- Ny tidslinje:
  - Epic 2 flettet 1.12.
  - Epic 3 bygges 2.–4.12, og Epic 4 samtidig 1.–8.12.
  - 3.4 og introduksjonen til brukertesten 4.12.
  - Prøvetest lørdag 5.12.
  - Brukertest 7.–10.12.
  - Sjekkpunkt for Epic 4 9.12.
  - Rettelser og rapport 11.–14.12. Innlevering 15.12.
- Reserverekkefølge for Epic 4: 4.1 → 4.5 (FR-22, arket Sammenligning bare hvis 4.2 er ferdig) → 4.2 → 4.3 → 4.4.
- Regel for gjennomgang: har en PR ventet mer enn ett døgn etter forfatterens svar, kan hvem som helst andre i gruppen gjennomgå og godkjenne den (AD-18).
- Seks godkjente endringsforslag. Ingen av dem er ført inn ennå:
  1. PRD §7.1 (kuttbeslutningen)
  2. PRD §8.1 (datoene)
  3. PRD §9 nr. 4 (frist 4.12)
  4. `epics.md`: ny plan etter kuttmøtet
  5. `epics.md`: datoene, og Epic 5 og 6 ikke startet i v1
  6. EXPERIENCE.md: datoene og fristene for spørsmål 1 og 2
- Ordbanken: Kuttmøte, Reserverekkefølge og Sprint change proposal, med `updated` 2026-11-30.
- Commit `7fe4c28` på `Sebastian/Branch` (forslaget og ordbanken). Pushet til `origin/Sebastian/Branch` sammen med loggcommiten (`84bf2e4`).
- Punktene om introduksjonen og prøvetesten rundt 27.11 i `issues.md` har fått de nye fristene som merknad, men er fortsatt åpne.

### Åpne punkter
- Ta forslaget til kuttmøtet i dag. Gruppen godkjenner det, fordeler Epic 3, Epic 4 og gjennomgangene, og avgjør hvem som gjør prøvetesten (EXPERIENCE.md, spørsmål 2).
- Etter at gruppen har godkjent: før forslag 1–6 inn i PRD, `epics.md` og EXPERIENCE.md, og lag PR til `main` (frist 1.12).
- Få 2.5 og 2.7–2.11 (#39–#44, #48) gjennomgått og flettet innen 1.12. Etter ett døgn kan en annen enn Carmen ta gjennomgangen.
- Valgfritt: kjør `bmad-sprint-planning` for å lage `sprint-status.yaml` når endringene er ført inn.
- Holder ikke Epic 3 til 4.12, flyttes prøvetesten til søndag 6.12, ikke brukertesten.
