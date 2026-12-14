# G23 — COSI - MRP

Gruppeprosjekt i **IBE160 Programmering med KI** ved Høgskolen i Molde, høsten 2026 (15 studiepoeng).

COSI - MRP er en nettbasert app for materialbehovsplanlegging (MRP) i små produksjonsbedrifter. I mange slike bedrifter ligger planleggingen i et regneark som bare én person forstår. Appen legger hele MRP-prosessen inn i verktøyet, så en ny planlegger kan forstå planen uten å kunne formlene.

> **Status 14. desember 2026.** Epic 1–4 er ferdige og ligger på `main`. Full test av `main` (`74cdd6d`) 14. desember er grønn: lint, bygg, 1627 enhetstester og 217 tester i nettleser, kjørt i både Chromium og Firefox. Én test i Firefox feilet i den første kjøringen, men alle 434 kjøringene besto da hele settet ble kjørt på nytt. En person utenfor gruppen prøvde README-en samme dag, og SM-6 er oppfylt med merknad (se [Kjente begrensninger](#kjente-begrensninger)). Brukertesten (SM-3) ble gjennomført 7.–10. desember på et eget, frosset bygg. Målet om at alle testpersonene løser alle oppgavene, ble ikke nådd, og appen er endret etter testen, blant annet resultattabellen ([resultatet, avsnitt 11](.docs/brukertest/brukertest-resultat.md)). Endringene er ikke testet på nye testpersoner. Epic 5 og 6 er ikke med i denne versjonen (se [Ikke med i denne versjonen](#ikke-med-i-denne-versjonen)). Fristen er 15. desember 2026 kl. 15:00.

![Resultat for testeksempel 02: sammendraget øverst og de kritiske delene med eksepsjonene](.docs/bilder/resultat-testeksempel-02.png)

## Hva appen gjør

Brukeren er en planlegger i en liten produksjonsbedrift, som fyller ut en fast Excel-mal med stykkliste, prognostiserte behov (MPS), lagerbeholdning, sikkerhetslager, ledetid og planlagte mottak, og laster den opp. Appen

- kontrollerer filen og viser alle feilene samlet før noe beregnes (Epic 1)
- beregner bruttobehov, nettobehov og bestillingsforslag per uke og del, for en stykkliste med inntil tre nivåer (Epic 2)
- viser fem typer eksepsjoner der planen ikke går opp, og markerer de kritiske delene (Epic 2)
- forklarer hvordan hvert tall og hver eksepsjon er regnet ut (Epic 3)
- husker siste kjøring per ferdigprodukt i nettleseren og viser hva som er endret siden sist (Epic 4)
- eksporterer resultatet til Excel (Epic 4)

Alt skjer i brukerens nettleser. Appen publiseres på Vercel, men ingen data sendes til en server. Hele kravspesifikasjonen står i [PRD-en](.docs/planning-artifacts/prds/prd-COSI%20-%20MRP-2026-10-19/prd.md).

**Appen:** <https://g23-eriksen-knudsen-kolstad-samdal.vercel.app>. Den viser `main`, og hver branch som pushes, får en egen forhåndsvisning på Vercel.

### Ikke med i denne versjonen

PRD-en har fem trinn (PRD §7.1). Trinn 1–3 er bygd. På kuttmøtet 30. november var trinn 1–3 ikke testet ennå, og da sier PRD-en at trinn 4 og 5 ikke startes. Gruppen vedtok derfor å bruke tiden på testing og brukertest. Begrunnelsen og den nye planen står i [sprint change proposal 30.11](.docs/planning-artifacts/sprint-change-proposal-2026-11-30.md).

| Ikke med | Krav | Epic |
|---|---|---|
| Produksjonskapasitet: hvor mange ferdigprodukter lageret og de planlagte mottakene rekker til, og hvilken del som begrenser | FR-30–FR-34 | Epic 5 |
| Fast partistørrelse som valgbar bestillingsregel | FR-24–FR-26 | Epic 6 |

Storyene til Epic 5 og 6 står i [epics.md](.docs/planning-artifacts/epics.md) som grunnlag for en senere versjon, og testeksempel 05 er laget for Epic 5.

### Kjente begrensninger

- **Høy zoom med forklaringspanelet åpent:** I smale vinduer, også når zoomen gjør vinduet smalt (for eksempel 1366 × 630 ved 150 % eller 200 %), vises forklaringspanelet som et ark nederst. Da er det lite plass både til tabellen og til forklaringen. Cellen med fokus synes, men feltet med delens navn kan komme ute av syne, så du må rulle opp for å se hvilken del du er på. Esc lukker panelet. Vi har ikke observert problemet ved 100 % zoom i 1366 × 630, og har ikke vurdert om det er et WCAG-brudd. Gruppen har godtatt det (funn 3 i [tilgjengelighetstesten](.docs/brukertest/tilgjengelighetstest.md#funnlogg), F11 i [retrospektiven for Epic 3](.docs/implementation-artifacts/epic-3-retro-2026-12-12.md)).
- **Oppstart uten hjelp (SM-6):** Oppfylt med merknad. En person utenfor gruppen startet appen etter README-en 14. desember og kjørte testeksempel 01, som testpersonen lastet ned med knappen i appen (Windows, Node 26, `main` på `9b3df97`). Resultatet stemte med fasiten. Den eneste hjelpen testpersonen trengte, var å finne mappa `testdata`, der fasiten ligger. README-en er presisert etter testen. Presiseringene er ikke prøvd av en ny person. Se [totalvurderingen av README-testen](.docs/brukertest/totalvurdering-readme-testen.docx).
- **`npm run test:e2e` kan bli rød av og til:** Enkelte tester i Firefox har feilet når hele settet kjøres, og bestått da de ble kjørt på nytt. Årsaken er ikke funnet for alle. En test som feiler, kjøres ikke automatisk på nytt, så én slik feil gjør hele kjøringen rød. Kjør da testfilen som feilet, alene, for eksempel `npm run test:e2e -- e2e/resultat-toppen.spec.ts`. ✘ på testen «vakten feiler en test når siden bryter CSP-en» er forventet i begge nettlesere.

Mindre ting vi valgte å vente med, står i [utsatt arbeid](.docs/implementation-artifacts/deferred-work.md).

## Kom i gang

**Forutsetninger:** [Node.js](https://nodejs.org/) 24 eller 26 (LTS), eller 22.12 eller nyere i 22-serien, og [Git](https://git-scm.com/downloads). Prosjektet bygges og testes på Node 24 og 26, og Vercel bruker 26. Node 23 og 25 støttes ikke av Vitest, og `npm ci` stopper på dem. Sjekk at begge er installert med `node -v` og `git --version`. Har du nettopp installert dem, må du lukke terminalen og åpne den på nytt først. Appen trenger ingen API-nøkler, betalte kontoer eller tjenester som gruppen driver (PRD NFR-3).

**På Windows**, les dette før du begynner:

- **Lange filstier:** De lengste filstiene i repoet er 121 tegn, og Windows stopper ved 260 tegn i hele stien. Klon derfor til en kort mappe, for eksempel `C:\prosjekter`. Får du «Filename too long», klon på nytt med `git clone -c core.longpaths=true …` (eller kjør `git config --global core.longpaths true` først).
- **«running scripts is disabled on this system»:** På noen PC-er får ikke PowerShell kjøre skript, og da stopper `npm` og `npx`. Kjør kommandoene i Ledetekst (cmd) i stedet, eller skriv `npm.cmd` og `npx.cmd`.
- **Smart App Control i Windows 11:** Innstillingen kan blokkere `npm run lint` («Cannot find native binding») og Firefox i `npm run test:e2e` («spawn UNKNOWN»). Det skyldes Windows, ikke koden. `npm test`, `npm run build` og testene i Chromium (`npm run test:e2e -- --project=chromium`) virker likevel.

**Installasjon:**

```sh
git clone https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal.git
cd G23-eriksen-knudsen-kolstad-samdal
npm ci
npx playwright install chromium firefox
```

`npm ci` installerer de låste versjonene fra `package-lock.json`. `npx playwright install` henter nettleserne til `npm run test:e2e` og trengs bare én gang. Du trenger den ikke for å prøve appen.

På Linux kan Playwright også trenge systempakker til nettleserne. Bruk da `npx playwright install --with-deps chromium firefox`.

**Prøv appen:**

1. Kjør `npm run dev`, og åpne adressen som vises i terminalen (vanligvis http://localhost:5173). Hold Ctrl og klikk på adressen, eller kopier den inn i nettleseren.
2. Velg «Ny kjøring», og last opp `testeksempel-01.xlsx` fra mappa `testdata` i repoet du klonet, på Windows for eksempel `C:\prosjekter\G23-eriksen-knudsen-kolstad-samdal\testdata`. Fasiten ligger i samme mappe. Knappen «Last ned testeksempel 01» i appen gir den samme filen, men ikke fasiten.
3. Trykk «Beregn», og sammenlign resultatet med `testeksempel-01-fasit.xlsx` i samme mappe.
4. Stopp appen med Ctrl+C når du er ferdig. Da kommer du tilbake til mappa og kan kjøre kommandoene under. På Windows kan terminalen spørre «Terminate batch job (Y/N)?» eller det samme på norsk. Skriv da Y (eller J), og trykk Enter.

**Kommandoer:**

| Kommando | Hva den gjør |
|---|---|
| `npm run dev` | Starter appen lokalt på http://localhost:5173 |
| `npm test` | Kjører alle testene i Vitest, også arkitekturtesten. Trenger ikke nett, nøkler eller kontoer (PRD NFR-2) |
| `npm run lint` | Kontrollerer koden med oxlint. Advarsler gir også feil |
| `npm run build` | Kontrollerer typene og lager de statiske filene i `dist/` |
| `npm run preview` | Viser bygget fra `dist/` lokalt, med den samme Content Security Policy og de samme sikkerhetshodene som `vercel.json` setter |
| `npm run test:e2e` | Bygger appen og kjører testene i nettleser (Playwright) i Chromium og Firefox. Er ikke med i `npm test` |

`npm test`, `npm run lint` og `npm run build` må være grønne før en pull request flettes. Endrer storyen `src/ui/`, `src/worker/` eller `src/excel/`, må også `npm run test:e2e` være grønn (arkitektur AD-18). `npm run dev` har ingen CSP, fordi utviklingsserveren trenger inline-skript, så brudd på CSP-en viser seg først i `npm run test:e2e`, der alle testene feiler ved brudd.

**Avhengigheter** har eksakte versjoner, uten `^` og `~`, og `package-lock.json` ligger i repoet. Bruk `npm ci`, ikke `npm install`, når du bare skal kjøre prosjektet. SheetJS installeres fra `cdn.sheetjs.com`, ikke fra npm (arkitektur AD-15).

## Testdata

[`testdata/`](testdata/README.md) har Excel-malen, fem testeksempler med fasit (01–04 er kontrollert for hånd, mens 05 er laget for Epic 5 og ikke kontrollert) og valideringsfiler for feil i opplastede filer. Prøv appen med `testdata/testeksempel-01.xlsx`, og sammenlign med `testdata/testeksempel-01-fasit.xlsx`.

| Testeksempel | Tester |
|---|---|
| 01 | Grunnleggende beregning og eksepsjonene på ett nivå |
| 02 | Tre nivåer, felles del, eksepsjoner på alle nivåer |
| 03 | Før/etter-sammenligning (02 med endrede prognostiserte behov) |
| 04 | Grensetilfeller, 12 uker |
| 05 | Produksjonskapasitet fra lager (Epic 5, ikke med i denne versjonen) |

Filene ligger ferdig i repoet, så du trenger ikke lage dem for å prøve eller teste appen. De lages av `testdata/lag_testdata.py`, og du trenger bare å lage dem på nytt hvis du endrer skriptet. Da trengs [uv](https://docs.astral.sh/uv/):

```sh
uv run --with openpyxl python testdata/lag_testdata.py testdata --alle
```

Skriptet kontrollerer først at hvert testeksempel gir de eksepsjonene og den kapasiteten det skal teste, og stopper ellers. Uten `--alle` lages bare den tomme malen.

## Mappestruktur

```text
.
├── README.md                   denne filen
├── CLAUDE.md                   instrukser til KI-agenten (sesjonslogg og ordbank)
├── .docs/
│   ├── ordbank.md              felles begreper for dokumenter, mal, kode og app
│   ├── kurs/                   sensorveiledningen for del 1
│   ├── prosjektstyring/        fremdriftsplanen
│   ├── bilder/                 skjermbilder til README
│   ├── brukertest/             prosedyre, oppgaver og resultat for brukertesten (SM-3)
│   ├── implementation-artifacts/  spec per story, retrospektiv og utsatt arbeid
│   └── planning-artifacts/
│       ├── briefs/             product brief, addendum og faglærers tilbakemelding
│       ├── prds/               PRD, addendum, beslutninger og kvalitetssikring
│       ├── research/           research om MRP-reglene, med kilder
│       ├── ux-designs/         UX (DESIGN.md og EXPERIENCE.md) og prototypen gruppen valgte
│       ├── architecture/       den vedtatte arkitekturen
│       ├── epics.md            epics og stories med akseptkriterier
│       └── …                   sprint change proposal og gruppens avklaringer
├── src/                        koden til appen (arkitektur kap. 2)
│   ├── domene/                 kjernen: typer, validering, beregning, eksepsjoner, sammenligning
│   ├── tekster/                all norsk tekst (nb.ts)
│   ├── excel/                  lesing og eksport med SheetJS
│   ├── lagring/                lagrede kjøringer i nettleseren
│   ├── worker/                 kjøringen i en Web Worker
│   ├── app/                    styring av kjøringen og felles tilstand
│   └── ui/                     React-komponentene
├── public/                     Excel-malen og testeksempel 01, like filene i testdata/
├── tests/                      Vitest, med samme mapper som src/, og arkitekturtesten
├── e2e/                        Playwright-testene
├── vercel.json                 Content Security Policy for Vercel
├── testdata/                   Excel-mal, testeksempler, fasiter og valideringsfiler
├── .logs/<bruker>/             sesjonslogger fra arbeidet med KI, og åpne punkter (issues.md)
├── .claude/skills/             BMAD-ferdighetene og sesjonslogg-ferdigheten
└── _bmad/                      oppsett og skript for BMAD
```

Hvilke mapper som kan importere fra hvilke, står i arkitekturen (`.docs/planning-artifacts/architecture/architecture-COSI - MRP-2026-11-22-vedtatt/arkitektur.md`, kapittel 2). Arkitekturtesten i `tests/arkitektur.test.ts` feiler hvis en fil bryter reglene.

## Planlegging og prosess

Vi planlegger med [BMAD](https://github.com/bmad-code-org/BMAD-METHOD): product brief → PRD → UX og arkitektur → epics og stories → spec per story → kode → gjennomgang i pull request → brukertest. Dokumentene er oppdatert underveis, og beslutningene er begrunnet.

| Dokument | Innhold |
|---|---|
| [Product brief](.docs/planning-artifacts/briefs/brief-COSI%20-%20MRP-2026-09-13/brief.md) | Problemet, brukerne, løsningen og omfanget. Frosset: ved avvik gjelder PRD-en. |
| [Faglærers tilbakemelding](.docs/planning-artifacts/briefs/brief-COSI%20-%20MRP-2026-09-13/tilbakemelding-product-brief.md) | Tilbakemeldingen på briefen, som PRD-en bygger på |
| [PRD](.docs/planning-artifacts/prds/prd-COSI%20-%20MRP-2026-10-19/prd.md) | Krav (FR-1–FR-34, NFR-1–NFR-11), brukerreiser, omfang og suksessmål |
| [Addendum til PRD](.docs/planning-artifacts/prds/prd-COSI%20-%20MRP-2026-10-19/addendum.md) | Begrunnelser, innspill til arkitektur og UX, endringshistorikk |
| [Beslutninger 05.11](.docs/planning-artifacts/prds/prd-COSI%20-%20MRP-2026-10-19/beslutninger-2026-11-05.md) og [09.11](.docs/planning-artifacts/prds/prd-COSI%20-%20MRP-2026-10-19/beslutninger-2026-11-09.md) | Åpne spørsmål og gruppemøtets beslutninger |
| [Kvalitetssikring av PRD-en](.docs/planning-artifacts/prds/prd-COSI%20-%20MRP-2026-10-19/kvalitetssikring-2026-11-05/README.md) | Avstemming mot kildene og gjennomgang mot sjekklisten |
| [Faglærers tilbakemelding på PRD-en](.docs/planning-artifacts/prds/prd-COSI%20-%20MRP-2026-10-19/tilbakemelding-prd.md) og [beslutningene 13.11](.docs/planning-artifacts/prds/prd-COSI%20-%20MRP-2026-10-19/beslutninger-2026-11-13.md) | Hva vi endret i PRD-en etter tilbakemeldingen, og hvorfor |
| [Research om MRP-reglene](.docs/planning-artifacts/research/academic-lit-mrp-regler-forfalte-ordrer-eksepsjoner-h-2026-11-02/research.md) | Reglene sjekket mot lærebøker og ERP-systemer |
| [UX: utseende (DESIGN.md)](.docs/planning-artifacts/ux-designs/ux-COSI%20-%20MRP-2026-11-22/DESIGN.md) og [oppførsel (EXPERIENCE.md)](.docs/planning-artifacts/ux-designs/ux-COSI%20-%20MRP-2026-11-22/EXPERIENCE.md) | Farger, typografi, komponenter, flyt, tilbakemeldinger og tilgjengelighet |
| [UX-prototypen gruppen valgte](.docs/planning-artifacts/ux-designs/ux-prototype-2026-11-17-v3/index.html) | Prototypen (v3) som UX-en bygger på, og [avvikene mot PRD-en](.docs/planning-artifacts/ux-designs/ux-prototype-2026-11-17-v3/avvik-mot-prd.md) |
| [Arkitektur](.docs/planning-artifacts/architecture/architecture-COSI%20-%20MRP-2026-11-22-vedtatt/arkitektur.md) | Teknologivalg og beslutningene AD-1–AD-18, vedtatt av gruppen 22.11 |
| [Epics og stories](.docs/planning-artifacts/epics.md) | 6 epics og 41 stories med akseptkriterier, sporet til kravene i PRD-en |
| [Spec per story](.docs/implementation-artifacts/) | Hva hver story skulle gjøre, og hvordan den ble testet. I Epic 1 har ni av 13 stories ingen egen spec. Der står planen og akseptkriteriene i pull requesten, og [tabellen i retrospektiven for Epic 1](.docs/implementation-artifacts/epic-1-retro-2026-12-07.md#oppsummering-av-epicen) viser hvor for hver story. [Utsatt arbeid](.docs/implementation-artifacts/deferred-work.md) samler det vi valgte å vente med, med status for hvert punkt |
| [Sprint change proposal 30.11](.docs/planning-artifacts/sprint-change-proposal-2026-11-30.md) | Kuttmøtet: hvorfor Epic 5 og 6 ikke er med, og den nye planen |
| [Sprint change proposal 11.12](.docs/planning-artifacts/sprint-change-proposal-2026-12-11.md) | Tiltakene etter brukertesten, fordi målet for SM-3 ikke ble nådd |
| [Gruppens avklaringer 01.12](.docs/planning-artifacts/gruppens-avklaringer-2026-12-01.md) | Spørsmål fra Epic 3 som gruppen avgjorde |
| Retrospektiver for [Epic 1](.docs/implementation-artifacts/epic-1-retro-2026-12-07.md), [Epic 2](.docs/implementation-artifacts/epic-2-retro-2026-12-01.md), [Epic 3](.docs/implementation-artifacts/epic-3-retro-2026-12-12.md) og [Epic 4](.docs/implementation-artifacts/epic-4-retro-2026-12-07.md) | Hva hver epic leverte, funnene fra gjennomgangene med kilder, kontroll av oppførsel, tiltak og vurdering |
| [Brukertest](.docs/brukertest/brukertest-resultat.md) | Prosedyre, oppgaver, prøvetest og resultat for brukertesten (SM-3) |
| [Ordbank](.docs/ordbank.md) | Begrepene vi bruker, og synonymene vi ikke bruker |
| [Fremdriftsplan](.docs/prosjektstyring/fremdriftsplan.xlsx) | Plan for prosjektet |

## Bruk av KI

Vi bruker Claude Code med BMAD-ferdighetene i `.claude/skills/`. Sporene etter arbeidet ligger i repoet:

- **Sesjonslogger** i `.logs/<bruker>/`: hva vi ba om, planen, resultatet og åpne punkter for hver økt, med lenke til commits. `issues.md` samler det som gjenstår.
- **Prompter** i [prompter.md](.docs/prompter.md): et utvalg av prompter fra utviklingen, ordrett, med hva KI svarte, hvordan vi styrte forslagene og hva det førte til.
- **Beslutningslogger** (`.memlog.md`) i hver BMAD-mappe: hver beslutning og endring i PRD-en og researchen, med begrunnelse.
- **Kvalitetssikring:** fasitene kontrolleres for hånd, referanseberegningen i `lag_testdata.py` stopper hvis den avviker fra dem, og PRD-en er avstemt mot kildene.
- **Gjennomgang av KI-generert kode:** fra Story 1.5 er hver story flettet via en pull request etter at en annen i gruppen har gått gjennom den. Funnene og rettelsene står i kommentarene på pull requestene og i sesjonsloggene.
- **Testing:** enhetstestene sjekker beregningen mot fasitene, og testene i nettleser går gjennom hele flyten i Chromium og Firefox. Tastatur og skjermleser (NVDA) er testet for hånd (Story 3.4), og brukertesten med testpersoner står i [brukertest-resultat.md](.docs/brukertest/brukertest-resultat.md).

## Medlemmer

- Sebastian M Eriksen
- Oda Wølstad-Knudsen
- Carmen Kolstad
- Idun Samdal
