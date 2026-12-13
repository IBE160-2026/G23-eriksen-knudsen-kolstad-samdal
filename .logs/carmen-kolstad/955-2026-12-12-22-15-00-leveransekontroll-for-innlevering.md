# Leveransekontroll før innleveringen

## 2026-12-12 kl. 22:15 — Carmen Kolstad

### Oppgave
En helhetlig statuskontroll før fristen 15.12 kl. 15:00. Carmen ba om:
- egne oppgaver og status for #124
- gruppens åpne PR-er, ansvarlige og oppgaver uten ansvarlig
- status for #125, #126 og F11
- testing, README og innlevering
- epics og krav
- alle `issues.md`
- en prioritert plan med sjekkliste for 12.–15.12

Skillet skulle gå mellom fakta, vurderinger og det som ikke kan kontrolleres på GitHub. Ingen endringer uten godkjenning.

### Plan
- Les `main` (`43a9add`), åpne og nylig flettede PR-er, kommentarer etter 18:00, `README.md`, `epics.md`, forslagene fra 30.11 og 11.12, retroene og alle fire `issues.md` (Odas på `docs/logg-oda-samling`).
- Kontroller at `logg/fletting-11-12` fortsatt kan flettes mot `main`.

### Resultat
- **#126** er flettet av Idun 12.12 kl. 20:52, og issue #80 er lukket.
- **Åpne PR-er:** #122 (godkjent av Idun, ikke flettet), #124 (ingen review) og #125 (Request changes, uendret på det tidspunktet).
- **Ansvarlige:**
  - Sebastian tar den fulle testen 14.12.
  - Oda tar README-testen (T4 i retroen og Odas `issues.md` i #122).
  - Idun tar README-oppdateringene etter #129 (issuecomment-7658753658).
  - Ingen ansvarlig for selve innleveringen eller rapporten.
- **Krav:**
  - Epic 1–4 er bygd, og specene for 3.1–3.3 og 4.1–4.5 har `status: done`.
  - Epic 5 og 6 er avgrenset (PRD §7.1).
  - SM-3-målet er ikke nådd, og effekten av endringene er ikke verifisert.
  - F11 avventer.
  - Retroene for Epic 1, 2 og 4 er flettet. Epic 3 venter på #125.
- **`issues.md`:** Carmens har mange utdaterte punkter. Sebastians har 43 åpne, Iduns 8 og Odas 4 (i #122).
- **Det som ikke kunne kontrolleres:** Teams, refleksjonsrapporten og selve innleveringen.
- **`logg/fletting-11-12`** kan flettes uten konflikt mot `43a9add`.
- **Endret:** ingen filer.

### Åpne punkter
- Ansvarlig for innleveringen og for rapporten er ikke satt. Ført i `issues.md`.

## 2026-12-12 kl. 22:32 — Carmen Kolstad

### Oppgave
En overordnet kontroll av konsistens og sporbarhet. Carmen ba om:
- sensorveiledning og oppgavekrav mot leveransen
- alle FR, NFR og SM i PRD-en med epic, story, AK, implementasjon, test, vedtak og status
- sammenhengen mellom de styrende dokumentene
- spesiell kontroll av SM-3 og F11
- BMAD og endringsstyring
- en sporbarhetsmatrise, en kontrollmatrise og lister over avvik

Bare kontroll, ingen endringer.

### Plan
- Les sensorveiledningen fra `main` (`.docs/kurs/…Del 1…pdf`) og søk etter oppgavebeskrivelse, proposal og overordnet veiledning i repoet og i lokale mapper.
- Les PRD §4–§8 og dekningskartet i `epics.md`, tell henvisninger til krav i `src/`, `tests/` og `e2e/`, og les statuslinjene i de styrende dokumentene.
- Kontroller WCAG-påstander, SM-3-ordlyd, 900/1200 px, ordbanken, fremdriftsplanen (lest som XML), README og repohygiene.

### Resultat
- **Dokumenter som mangler:**
  - Bare sensorveiledningen for del 1 finnes.
  - Oppgavebeskrivelsen, emnebeskrivelsen, den overordnede sensorveiledningen, veiledningen for del 2 og et dokument som heter «proposal» finnes ikke i repoet eller i de lokale mappene.
- **Krav som er oppfylt, med tester:**
  - FR-1–FR-23 og FR-27–FR-29.
  - NFR-1, NFR-4 og NFR-6–NFR-11.
  - SM-1, SM-2, SM-4 og SM-5. SM-1 og SM-2 gjelder fasit 01–04, som er kontrollert for hånd. Fasit 05 er bare beregnet med skriptet.
- **Krav som ikke er fullt verifisert:**
  - NFR-2 og NFR-3 er delvis verifisert: delen om «en person utenfor gruppen» er ikke verifisert.
  - NFR-5 er oppfylt i e2e, men ikke målt på den tregeste PC-en.
  - SM-6 er ikke verifisert.
- **Krav med avvik eller avgrensning:**
  - SM-3: testmålet er ikke nådd.
  - UX-DR34 «ingenting skjules» i Story 3.4: ikke oppfylt når panelet er et ark (F11, avventer).
  - FR-24–FR-26, FR-30–FR-34 og SM-7 er formelt avgrenset.
- **Testgrunnlaget:** Koden på `main` er den samme som i testkjøringen på `5ca91eb`: `tsc`, lint 0, 1626/1626 og 434/434.
- **Dokumenter som ikke samsvarer:**
  1. `epics.md:208` (UX-DR34) og `DESIGN.md:350` sier 900 px. Koden, ordbanken og spec 3.2 sier 1200 px. Rettes i #125 (T1).
  2. `tilgjengelighetstest.md` sier «OK ved 150 %» i konklusjonen, og har «ikke et WCAG-brudd» (rad 3 i funnloggen) og «oppfyller WCAG 2.4.11 AA» (kjent punkt 4).
  3. Retroen i #125 sa «3.4 oppfylt med to forbehold».
  4. README sier «Epic 3 kommer etter brukertesten», lenker ikke til forslaget fra 11.12 og har ikke «Kjente begrensninger».
  5. Fremdriftsplanen står som «Pågår» på rad 11, og rad 15–17 er ikke oppdatert.
  6. Åpne designbeslutninger 4–6 i EXPERIENCE.md er ikke lukket.
  7. Briefen har `status: draft`, mens README kaller den «frosset». Det er en mindre ting.
- **Det som stemmer:**
  - SM-3 står som ikke nådd i avsnitt 11, i forslaget fra 11.12 og i README.
  - Kravet om endring er oppfylt (#120).
  - Effekten står ikke som verifisert.
  - Ingen påstand om fullt WCAG-samsvar ble funnet.
- **Endringsstyring:** Kuttet (forslaget fra 30.11 og PRD §7.1), SM-3 (forslaget fra 11.12, Story 2.7, DESIGN og EXPERIENCE) og D1/D5 (1.12, spec 3.2 og #125) kan spores. Ingen styrende dokumenter er skrevet om i ettertid.
- **Repoet:** ryddig rot, god `.gitignore`, ingen `.env` eller byggeartefakter, og søket fant ingen hemmeligheter.
- **Endret:** ingen filer.

### Åpne punkter
- SM-6 er ikke verifisert. Ført i `issues.md`, med prosedyren i økten under.
- Konsistensavvik 1–3 rettes gjennom #125. Avvik 4 og 5 sies fra til Idun og Sebastian. Begge er ført i `issues.md`.

## 2026-12-12 kl. 22:47 — Carmen Kolstad

### Oppgave
Leveransekontroll. Carmen ba om å:
- gå gjennom alle sine åpne punkter i `issues.md` mot PRD-en, sensorveiledningen, AK-ene og gruppevedtakene
- kontrollere at sesjonsloggene er komplette
- klargjøre #124
- lage en testprosedyre for ekstern verifisering av SM-6, NFR-2 og NFR-3

Kl. 22:52 godkjente Carmen hovedforslaget med presiseringer:
- historikken skal bevares, med tydelige kategorier og kilde på hvert lukket punkt
- egne regler for linje 66, 70, 90, 116, 125, 142 og 152
- overført skal bare brukes der arbeidet faktisk er dokumentert som videre arbeid
- SM-6, NFR-2 og NFR-3 skal vurderes hver for seg
- ingen tekniske instrukser utover README

Deretter: lokal commit, push til #124, ny tittel og beskrivelse, og review fra et annet gruppemedlem. Ikke merge, ikke endre andres filer eller styrende dokumenter.

### Plan
- Kontroller hvert åpne punkt mot `main` (`43a9add`) og GitHub.
- Klassifiser punktene som løst, erstattet, overført til videre arbeid, ikke lenger aktuelt eller overtatt av en annen, med kilde. Behold den opprinnelige teksten og legg vurderingen i parentes.
- Legg den tekniske undersøkelsen av F11 inn i logg 958 (kl. 22:20), og rett tidspunktet for seksjonen om Odas kontroll fra 21:15 til 21:29, som er det faktiske tidspunktet.

### Resultat
- **Gjennomgangen av `issues.md`:**
  - Før: 73 åpne punkter.
  - Lukket nå: 48, med kategori, dato, kilde og begrunnelse.
    - løst: 12
    - erstattet: 15
    - overført til videre arbeid: 6
    - ikke lenger aktuelt: 15
  - Fortsatt åpne med ny merknad: 22 og 23 (gjelder Epic 5, ikke ført i `deferred-work.md`), 70 (implementert, ikke vedtatt), 90 (fortsatt delvis), 130 (ansvarlige) og 152 (overtatt av Idun, oppgaven gjenstår).
  - Seks nye punkter: SM-6, ansvarlig for innleveringen, forslag til Idun (README), beskjed til Sebastian (fremdriftsplanen), konsistensen i `tilgjengelighetstest.md` og videre arbeid for F11.
  - Etterpå: 31 åpne og 121 lukkede punkter i alt.
- **Presiseringene til Carmen er fulgt:**
  - Linje 66 lukker bare etableringen av testfilen, ikke NFR-5.
  - Linje 116 og 125 antar ikke at Oda har godkjent eller er informert. De er lukket som erstattet og ikke lenger aktuelt, med begrunnelse.
  - Linje 142 er lukket som ikke lenger aktuell, ikke som godkjent.
  - Linje 37 står bare i én kategori.
  - Punkter uten en sporbar plassering (22, 23, 90 og 126) er ikke lukket som overført.
- **Sesjonsloggene:** 955–967 dekker 11.–12.12. Logg 958 har seksjonene 19:45, 21:29, 22:20 og 22:44.
- **Prosedyren for ekstern README-test** står under. PRD og README er ikke endret.
- **#124:** Fem lokale commits (`35dc260`, `62c6bb2`, `8d3edec`, `8a8d6f4` og `6f35b8e`) og commiten med denne loggen pushes til #124 etter Carmens godkjenning. Den kan flettes uten konflikt mot `43a9add`, og bare `.logs/carmen-kolstad/` endres.
- **Det som ikke er gjort:** Ingen andres filer eller styrende dokumenter er endret, og #124 flettes ikke.

#### Prosedyre for ekstern verifisering av SM-6, NFR-2 og NFR-3

**Ordlyden i PRD-en:**
- **SM-6:** «En person utenfor gruppen kan starte appen etter README og kjøre testeksempel 01 uten hjelp. Gjelder NFR-3.»
- **NFR-3:** «Appen kan startes lokalt etter README, uten API-nøkler, betalte kontoer eller tjenester som gruppen driver. Excel-malen og testeksemplene ligger i repoet. I tillegg er appen publisert på nettet, så den kan åpnes fra en lenke uten installasjon (NFR-4).»
- **NFR-2** (den delen som kan prøves eksternt): «Testene kjøres med én kommando som er beskrevet i README, uten nøkler, betalte kontoer eller eksterne tjenester, og en person utenfor gruppen kan kjøre dem uten hjelp.»

  Resten av NFR-2 (testene mot fasit, at fasitene er kontrollert for hånd, at ett avvik får en test til å feile) prøves ikke her.

**Forutsetninger:**
- Testpersonen er ikke med i gruppen, og maskinen har ingen tidligere klone av repoet.
- Testen gjøres på endelig `main`, etter den fulle testen 14.12. Commit-hashen noteres.
- Testpersonen får bare lenken til repoet og denne oppgaven: «Følg README. Start appen, kjør testeksempel 01, og kjør testene.» Ingen andre tekniske instrukser. Det følger steg 2 i sensorveiledningen («kun etter oppskriften i README.md»).
- Gruppemedlemmet som er til stede, hjelper ikke, bare noterer. Blir det gitt hjelp, noteres den, og kravet den gjelder, er ikke oppfylt.

**Obligatoriske steg (følger av PRD-en):**

| Steg | Testpersonen | Noteres | Krav |
|---|---|---|---|
| 1 | Følger README for å installere | Hvert steg som mangler, er uklart eller feiler, med ordrett melding. Om noe krevde nøkler, kontoer eller tjenester som gruppen driver | NFR-3 |
| 2 | Starter appen lokalt etter README | Om appen starter uten hjelp | NFR-3, SM-6 |
| 3 | Kjører testeksempel 01 i appen | Om et resultat vises uten hjelp | SM-6 |
| 4 | Kjører testene etter README | Om de kjøres med én kommando uten hjelp, og resultatet | NFR-2 |
| 5 | Åpner den publiserte adressen fra README | Om appen åpnes fra lenken uten installasjon | NFR-3 |

**Tilleggskontroller** (ikke krav i PRD-en, rapporteres for seg):
- tid per steg (sensorveiledningen sier inntil 15–20 minutter)
- `npm test` uten nett, som kontrollerer «uten eksterne tjenester» i NFR-2 nærmere
- ett tall fra testeksempel 01 mot `testeksempel-01-fasit.xlsx`
- `npm run test:e2e`
- OS og Node-versjon

**Vurdering, hvert krav for seg:**
- **SM-6:** oppfylt hvis steg 2 og 3 er gjort uten hjelp, ellers ikke oppfylt.
- **NFR-3:** oppfylt hvis steg 1, 2 og 5 er gjort uten nøkler, kontoer eller tjenester som gruppen driver, og uten hjelp. Delvis hvis bare enten den lokale starten eller lenken virker.
- **NFR-2** (den eksterne delen): oppfylt hvis steg 4 er gjort med én kommando uten hjelp.
- En testperson kan oppfylle ett krav uten de andre. Hvert resultat føres slik det er.
- Blir testen ikke gjort, står SM-6 og den eksterne delen av NFR-2 og NFR-3 som **ikke verifisert**.
- README-testen innad i gruppen (Oda, T4 i retroen for Epic 3) er en kontroll i gruppen og verifiserer ikke disse kravene.

### Åpne punkter
- SM-6 og den eksterne delen av NFR-2 og NFR-3: ekstern test etter prosedyren over, eller dokumentert som ikke verifisert. Ingen ansvarlig (ført i `issues.md`).
- Ansvarlig for innleveringen (ført i `issues.md`).
- Beskjed til Idun om README og til Sebastian om fremdriftsplanen (ført i `issues.md`).
- #124 gjennomgås av et annet gruppemedlem og flettes (det eksisterende punktet).
