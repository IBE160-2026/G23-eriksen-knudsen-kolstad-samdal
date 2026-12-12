# Forberedelse til kontrolltest av Epic 2

## 2026-12-01 kl. 19:35 — Odawol

### Oppgave
Oda spurte hva favicon er, om endringene Carmen ba om i #48 (Story 2.5) er gjort, og hva «Ledetid overskrider horisont» betyr (punkt 6 i Sebastians gjennomgang av #42).

### Plan
- Lese gjennomgangene og kommentarene på #48 og sjekke rettelsene på `origin/main`.
- Lese eksepsjonsteksten i `src/tekster/nb.ts` og punkt 6 i Sebastians gjennomgang av #42.

### Resultat
- #48: Carmen ba om to e2e-rettelser (`opplasting.spec.ts:102` og `:301`) og anbefalte tusenskille og entall. Alt er gjort (`218df07`, `f73064b`). På `main` brukes ikke `.informasjonsboks` lenger i `opplasting.spec.ts`, og kunngjøringen bruker `tall()` og «1 kritisk del». Carmen skrev «Godkjent fra min side!» 30.11 kl. 16:50, men som kommentar og ikke som APPROVE. Derfor stod PR-en fortsatt med «Changes requested».
- Favicon: `index.html` har ingen `rel="icon"`, og `public/` har ingen ikonfil. Det gjelder fortsatt på `main`.
- Ledetid overskrider horisont: forklart ut fra `nb.ts:644` og punkt 6 på #42 (300-022 i testeksempel 04 og 300-005 i 02).

### Åpne punkter
Ingen nye. Punktet om #48 er lukket i `issues.md`.

## 2026-12-01 kl. 19:47 — Odawol

### Oppgave
Starte kontrolltesten av Epic 2 med de automatiske testene på `main`, nå som #54 er flettet.

### Plan
- Midlertidig worktree av `origin/main` (`9b3ce78`) i scratchpad (`…/scratchpad/epic2-main`), `npm ci`, og så vitest, `tsc`, lint, bygg og hele `test:e2e`.
- Kjøre fasittestene for seg og hente målingene fra `e2e/ytelse.spec.ts`.

### Resultat
- vitest 1463/1463 (45 filer). Fasittestene for seg: 270/270 (`tests/fasit/bestillingsplan.test.ts`, `eksepsjoner`, `worker/kjor`, `fasit-leser`, `forklaring`, `arkitektur`).
- `tsc -b`, `oxlint --deny-warnings` og `npm run build` uten feil.
- `test:e2e` 234 bestått i Chromium og Firefox. De to ✘ er `oppstart.spec.ts:40`, som har `test.fail()` og skal feile.
- NFR-5 med `ytelse-1000.xlsx`: fra Beregn til synlig tabell 465–572 ms i Chromium og 789–848 ms i Firefox. Lesing, validering og beregning i worker-en tok 129–232 ms i Chromium og 254–311 ms i Firefox.
- Loggfila het først 978, samme nummer som en annen økt brukte i dag, og har fått nummer 977.

### Åpne punkter
- Manuell sjekk av Epic 2 i Chrome (testeksempel 01–05 og `ytelse-1000.xlsx`), og deretter retrospektiv for Epic 2.

## 2026-12-01 kl. 21:10 — Odawol

### Oppgave
Manuell kontrolltest av Epic 2 i Chrome mot sjekklisten (https://claude.ai/artifact/8uU3GqeuRfP1BTJpbtG6w1), med appen fra `main` (`9b3ce78`) på http://localhost:4174. Oda ba om at avvikene noteres, så de kan rettes.

### Plan
- Del A med testeksempel 01. Punktene som ikke kan sjekkes med 01 (uke uten forslag, negative tall), sjekkes med 02 i del B.
- Del B (02–05), C (`ytelse-1000.xlsx`) og D (smalt vindu).

### Resultat
Del A og B er gjennomgått. Avvik så langt:
1. **Kolonnene i bestillingsforslag flytter seg sidelengs** (ca. 0,5 cm) når ukefilteret byttes mellom «Alle uker»/«Uke 1» og de andre ukene. Årsak: listen har auto-tabelloppsett uten faste kolonnebredder, og bare uke 1 har knappene «! 50 forfalt» og markører ved beskrivelsen. Samme type feil som Carmens funn i resultattabellen (#54). Bryter ikke akseptkriteriene i 2.11, men ser ustøtt ut. Retting: faste kolonnebredder i `.forslagtabell` (`src/ui/resultat/Bestillingsforslag.tsx`, `src/ui/felles/sider.css`).
2. **Tallboksen for kritiske deler bøyes ikke i entall.** Med testeksempel 05 (én kritisk del) står det «● 1 / Kritiske deler / Deler der planen ikke går opp.» (skjermbilde `C:\IBE160\Kritisk eller kritiske deler.png`). Bør være «Kritisk del» og «Delen der planen ikke går opp.» når tallet er 1. Retting: `tallbokser.kritiskeDeler.tittel` og `forklaring` i `src/tekster/nb.ts` (linje 724–725) velges etter tallet, i `Tallbokser.tsx`. Statusmeldingen etter Beregn bøyes allerede riktig (`nb.ts:101`). Seksjonsmenyen og overskriftene beholder «Kritiske deler» (navn på seksjonen).

Ikke avvik, men avklart underveis:
- Hoppet fra kritiske deler for 300-022 i testeksempel 04 lander på delens felt med lilla markering, slik det er bygd (`hoppPlass`). Den valgte cellen i uke 7 på skjermbildet kom fra et tidligere klikk. Valget om hvor hoppet skal lande, er fortsatt punkt 6 for gruppen.
- Testeksempel 01 har ingen uke uten forslag og ingen negative tall. Uke 10 i 02 og −20 i Forventet lagerbeholdning uke 3 for 200-002 Rygg i 02 brukes i stedet.
- Home/End mangler på Odas PC. Fn+piltast eller skjermtastaturet kan brukes, og tastene er dekket i `e2e/resultattabell-tastatur.spec.ts`.

### Åpne punkter
- Rett avvik 1 (faste kolonnebredder i bestillingsforslag) og 2 (entall i tallboksen) i én PR etter kontrolltesten.
- Fullfør del C og D, og ta med eventuelle flere avvik.

#### Innspill til Story 3.3 (K2/V1 og V2), fra kontrolltesten 1.12

Spørsmålet ligger allerede i spec-utkastet for 3.3 (#57, V1/V2) og i gruppens avklaringer (#60, K2/V2), men er ikke avgjort. Innspill fra Oda, basert på det hun så i testen:

1. **Observasjon:** Med testeksempel 04 lander et klikk på 300-022 Skruesett M8 i kritiske deler på delens felt med lilla markering (Ledetid overskrider horisont), slik det er bygd (`hoppPlass`, hele delen først). Bestilling forsinket i Nettobehov uke 7, som er det Kari faktisk må gjøre noe med, får verken fokus eller markering.
2. **Forvirring i testen:** Uke 7 var valgt fra et tidligere klikk. Etter hoppet sto lilla delens felt og den valgte cellen i uke 7 synlig samtidig, og det så ut som hoppet hadde valgt uke 7. Spec-utkastet sier at et hopp til delens felt ikke endrer `valgt` (O1), så det samme kan skje for Kari i brukertesten.
3. **Ønske til 3.3:** Gruppen avgjør K2/V1 og V2 før 3.3 bygges, og avgjørelsen skrives inn i spec-en med begrunnelse. Avgjøres det å beholde delens felt, bør 3.3 også bestemme hva som skjer med en gammel valgt celle i samme del ved hopp til delens felt, slik at to markeringer ikke står samtidig.
4. **Test i 3.3:** Begge delene med to eksepsjoner (300-005 i 02 og 300-022 i 04) testes i e2e for hopp fra kritiske deler og fra «! forfalt», med en valgt celle i delen fra før.

#### Resultat av kontrolltesten
Kontrolltest av Epic 2 på `main` (`9b3ce78`), del A–D: **41 av 43 OK, 2 avvik, 0 ikke sjekket.** Avvikene er A17 (kolonnene i bestillingsforslag flytter seg ca. 0,5 cm sidelengs mellom Alle uker/Uke 1 og de andre ukene) og B4 (tallboksen viser «1 / Kritiske deler / Deler der planen ikke går opp.» med én kritisk del). Ingen av dem bryter akseptkriteriene. Begge står som åpne punkter i `issues.md` og rettes i én liten PR.

#### Retrospektiv for Epic 2
Kjørt med `bmad-retrospective` (interaktiv, uten teamdiskusjon). Dokument: `.docs/implementation-artifacts/epic-2-retro-2026-12-01.md` (ikke committet, venter på at gruppen ser det). Konklusjon: **accepted-with-open-items**. Ni funn (F1–F9) og åtte foreslåtte tiltak (T1–T8). Viktigst: NFR-5 ble godkjent i 2.8 på en syntetisk måling (F1), #48 ble flettet uten APPROVED-review (F2), og kolonnebredder har feilet to ganger (F5). Ingen `sprint-status.yaml`, så sprint-status er ikke oppdatert. Dokumentet er skrevet på norsk, selv om `document_output_language` i config er English, fordi alle prosjektdokumentene er på norsk.

#### PR-er etter retrospektiven
- **#61** Retrospektiv for Epic 2 (bare dokumentet, branch `docs/epic-2-retro`). Gruppen svarer på tiltakene T1–T8 der.
- **#62** T1: A17, B4 og favicon (branch `fix/epic-2-t1-avvik-kontrolltest`, `4e30e24`, bygd med `bmad-build` oneshot). A17 er løst med usynlige målerader (`maalerader()`, `<tfoot>`) i stedet for faste bredder. Faste bredder gjorde tabellen for bred ved 800 og 1024 px, og `visibility: collapse` virket ikke i Firefox. vitest 1469/1469, e2e 252 bestått. Uten rettelsen feiler 14 tester. Worktrees: `scratchpad/retro2` og `scratchpad/t1`.
