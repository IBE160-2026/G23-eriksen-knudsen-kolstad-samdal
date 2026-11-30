# Review av PR #39–#44 (Story 2.7–2.11)

## 2026-11-30 kl. 12:01 — Sebastian

### Oppgave
Sebastian ba først (`bmad-help`) om en anbefaling for hva han kan gjøre nå for å nå de nye fristene, ut fra at gruppen godkjenner sprint change proposal 2026-11-30. Deretter ba han om at jeg startet gjennomgangen av Iduns PR #39 (Story 2.7 Resultattabell) og gikk videre til #40 (Story 2.8 Ytelse med 1000 rader). Gjennomgangen tas etter ettdøgnsregelen (forslag 4), og Sebastian har gitt Carmen beskjed.

### Plan
- Anbefalingen i prioritert rekkefølge:
  1. Gjennomgang av Epic 2-PR-ene (#39–#44 for Sebastian, #48 for Carmen).
  2. Forslag 1–6 på egen branch som PR-utkast (frist 1.12).
  3. Start Story 3.1 (eller 4.2) fra `main` nå, siden begge bare trenger det som alt er flettet.
  4. Brukertestpakken og rekruttering av testpersoner til 7.–10.12 nå.
  5. Valgfritt: `communication_language` i `_bmad/config.toml` og `bmad-sprint-planning`.
- #39: `bmad-review` med tre lenser parallelt (adversarial, edge-case, verifikasjonshull) på diffen mot `main` e40e466. #39 ble flettet med #48 i et midlertidig worktree. Funnene ble kontrollert med en midlertidig Playwright-probe.
- #40: kontrollert direkte, uten subagenter (4 filer, 146 linjer). #39 + #48 + e7ce688 i et midlertidig worktree, og Beregn-til-tabell målt.
- Lint og Firefox ble kjørt i Docker (`mcr.microsoft.com/playwright:v1.65.1-noble`) på grunn av Smart App Control.

### Resultat
**PR #39 (1a49e0b), lagt inn som review-kommentar (COMMENTED) 30.11 kl. 11:56:**
- Kontroller med #48: alt grønt.
  - #39 fletter rent med #48.
  - `vitest` 1313/1313, `tsc -b`, bygg og lint er grønne.
  - Med `fixme` fjernet består alle seks testene i `resultattabell.spec.ts` mot testeksempel 01, i Chromium og Firefox.
  - Felles del 300-022 i testeksempel 04 vises med to overordnede deler.
  - De faste kolonnene holder 260 og 190 px.
- Bekreftet i nettleseren, og må rettes før godkjenning (finnes også i #44):
  - Peking på en valgt celle med eksepsjon gir `accent-soft` i stedet for eksepsjonens bakgrunn (`sider.css:832`, spesifisitet).
  - Fokus havner på `BODY` etter «Vis alle deler» (`Resultattabell.tsx:73`).
- Avtale foreslått: den av #39 og #48 som flettes sist, fjerner `fixme` i `resultattabell.spec.ts`.
- Valgfritt:
  - Tallbokstesten `toContainText('4')` er svak.
  - Nøkkeltesten når ikke `Delfelt`.
  - De syntetiske eksempeldataene avviker fra testeksempel 01.
  - «Viser 4 av 9 deler» kunngjøres ikke for skjermleser.
- Forkastet etter kontroll:
  - Uenighet mellom `kritisk` og `kritiskeDeler` kan ikke skje (`eksepsjoner.ts:59–73`).
  - Filteret og valgt celle henger ikke igjen fra forrige kjøring, fordi siden lages på nytt.
  - Overlapp mellom de faste kolonnene ble motbevist av målingen.
  - Tilstand og tabulatorstopp hører til 2.9–2.11.
- En Firefox-test i `opplasting.spec.ts:158` feiler av og til (filvalg går ut på tid). Den feiler også med #48 alene (2 av 20) og aldri på `main` (0 av 50). Den hører altså til #48.

**PR #40 (e7ce688), lagt inn som review-kommentar (COMMENTED) 30.11 kl. 12:01:**
- `tsc -b` og lint er grønne. Worker-testen består i Chromium og Firefox.
- `--ytelse` gir samme innhold på alle arkene. Bytene skiller seg bare på grunn av openpyxl-versjonen.
- Første måling av hele veien med #48:
  - Beregn til synlig tabell: 2 068–2 726 ms, seks målinger i headless Chromium på Sebastians PC.
  - Worker-en (lesing, validering og beregning): 167–247 ms.
  - `content-visibility: auto` per `<tbody>` sparte lite (1 938–2 256 ms). Tiden går til å lage 46 872 celler, så det er virtualisering som hjelper.
- Må rettes: testen som er satt på vent, starter på `/` og finner ikke «Velg fil» (samme sak som Carmens F1). Med `/#/ny-kjoring` består den.
- Bør gjøres:
  - Måling i vanlig Chrome på den tregeste bærbare PC-en etter at #48 er flettet.
  - Ny base på `main` etter #39. Branchen står på den gamle 2.7 (ed822d7).
- Midlertidige worktrees og prober er slettet. Ingen kodeendringer i repoet.

**PR #41 (f440d20, Story 2.9 Tastatur), lagt inn som review-kommentar (COMMENTED) 30.11 kl. 12:12:**
- Fremgangsmåte:
  - Tre linser parallelt, som for #39.
  - Worktree med #39 + #48 + 2.8 + 2.9.
  - Cherry-pick ga konflikt i `Resultattabell.tsx` mot rettelsene i #39. Den ble løst lokalt: `BILDETEKST_ID` er beholdt, `overskriftId` fjernet, og `aktivR`/`aktivK` lagt til i `tegnDelSomTre`.
- Kontroller:
  - `vitest` 1335/1335, `tsc -b` og lint er grønne.
  - Med `fixme` fjernet og startadressen rettet består alle 11 e2e for tabellen og tastaturet i Chromium.
  - Beregn til tabell er uendret, 2,0–2,3 s.
  - Med 1000 rader tar pil ned 40–120 ms og Ctrl+End 220 ms.
- Bekreftet og må rettes:
  - Firefox gjør `.tabellomrade` til et eget tabulatorstopp, så fem tastaturtester feiler der. `tabIndex={-1}` på området ble prøvd: 24 av 24 består i Chromium og Firefox (Docker).
  - I vanlig Chrome på Windows har rulleområdet rullefelt på 15 og 14 px. I 1000 × 630 er cellen 11–12 px skjult ved End og Ctrl+End, fordi `rull.ts` bruker `getBoundingClientRect` i stedet for `clientWidth`/`clientHeight`.
  - `goto('/')` i `resultattabell-tastatur.spec.ts:16`.
  - Ny base på #39 uten å miste landemerkerettelsen.
- Bør rettes: fokusringen på en valgt celle får `outline-offset` −2px og ikke −4px (spesifisitet), og dekker rammen for valgt celle.
- Valgfritt:
  - Ctrl+Home går til første uke og ikke til delens felt. Valget bør skrives ned.
  - `aria-selected` og `aria-readonly`, og om NVDA leser to ganger. Begge kan tas i 3.4.
  - «Kritisk del» er hardkodet i `feltNavn`.
- Forkastet: mellomrom på radnavn rullet ikke siden i proben, og `data-r`/`data-k` endret ikke ytelsen.

**PR #42 (d26a724, Story 2.10 Kritiske deler), lagt inn som review-kommentar (COMMENTED) 30.11 kl. 12:20:**
- Fremgangsmåte:
  - Tre linser parallelt.
  - Worktree med #39 + #48 + 2.8 + 2.9 + 2.10.
  - Konflikt i `nb.ts`: 2.10 har sin egen `eksepsjoner.setning`, mens 2.4 på `main` allerede har `setning`, `melding().merke` og `typenavn`. Det er beholdt fra 2.4.
  - Konflikt i importene i `Resultattabell.tsx`. `tegnDelSomTre` trengte `markert: false`.
- Kontroller:
  - `vitest` 1356/1356, `tsc -b` og lint er grønne.
  - Med `fixme` fjernet og startadressen rettet består 20/20 e2e for Resultat i Chromium. Testene for kritiske deler og toppen av Resultat består også i Firefox (9/9).
- Probe med testeksempel 01, 02, 04 og 05:
  - Alle hopp lander riktig og er synlige.
  - `prefers-reduced-motion` gir `animation: none`.
  - Tekstene stemmer med fasit 01.
- Bekreftet og må rettes:
  - Ny base med tekstene fra 2.4.
  - Like React-nøkler `kode-uke` for 300-028 i testeksempel 04 (to «Mottak forsinket · uke 2»).
  - `goto('/')` i `kritiske-deler.spec.ts:16`.
- Bør rettes:
  - Nytt hopp til samme del innen 1,6 s starter ikke markeringen på nytt (bekreftet med probe).
  - Testdataene for «Første bestillingsforslag» avviker fra fasit 01. Appen viser riktig.
- Til avklaring: «tidligste eksepsjon» når delen også har Ledetid overskrider horisont. 300-022 i 04 og 300-005 i 02 hopper til delens felt og får lilla kant, ikke kant etter eksepsjonen med celle.
- Valgfritt:
  - Overskriften og tegnforklaringen havner over kjøringslinjen etter hoppet.
  - `fokusring` følger ikke ekte fokus.
  - `skalRulleTilDel` nullstilles ikke når effekten returnerer tidlig.
  - `aria-describedby` på linjen.
  - Varigheten (1600 ms og 1.6s) står to steder.
  - Seksjonene skrives for hånd, mens menyen bruker `SEKSJONER`.

**PR #44 (53e8945, Story 2.11 Bestillingsforslag), lagt inn som review-kommentar (COMMENTED) 30.11 kl. 12:30:**
- Fremgangsmåte:
  - Tre linser parallelt.
  - Worktree med hele rekka: #39 + #48 + 2.8–2.11. 2.11 legges oppå uten konflikt.
  - (#43 er Carmens Story 2.1, flettet 26.11, og hører ikke til rekka.)
- Kontroller:
  - `vitest` 1376/1376, `tsc -b` og lint er grønne.
  - E2e i Chromium med `fixme` fjernet og `goto` rettet: 105 av 109 består. Firefox: 9 av 10 for bestillingsforslag og kritiske deler.
- Probe med 01:
  - 59 rader.
  - Første Rygg er 25 i uke 2.
  - Ukeantall 5, 6, 6, 6, 8, 8, 8, 7, 4 og 1.
  - «! 50 forfalt» har riktig navn og hopper til 300-003 r3 k2.
- Bekreftet og må rettes:
  - En andre `role="status"` (`.filterstatus`) bryter regelen om én statusregion i EXPERIENCE.md og to e2e fra #48 (`beregning.spec.ts:58`, `opplasting.spec.ts:89`).
  - Fokus havner på `BODY` etter «Vis alle uker».
  - Like nøkler `kode-uke` for 300-028 i 04.
  - Testen for en tom uke kan ikke bestå med 01, der alle ukene 1–10 har forslag. Testeksempel 05 har en tom uke 8.
  - `goto('/')`.
- Bør rettes:
  - E2e sammenligner antallet med tallboksen, ikke med fasitens 59, og rekkefølgen sjekkes ikke.
  - `--antall-rader` går tapt etter en tom uke.
- Til avklaring: «! 80 forfalt» for 300-022 i 04 hopper til Ledetid (delens felt) og ikke til Bestilling forsinket. Det henger sammen med spørsmålet om «tidligste eksepsjon».
- Valgfritt:
  - Markører fra andre uker på hver rad.
  - `aria-pressed` mot `radiogroup`.
  - `scrollTop` nullstilles ikke ved ukebytte.
  - `indeks` i radnøkkelen.
  - Dupliserte tekster.
  - «Innkjøp» og «Produksjonsordre» mangler i ordbanken.
- Siste setning i kommentaren ble rettet etterpå via API, så den ikke påstår mer enn det som er kjørt.

### Åpne punkter
- Godkjenn #39 når Idun har rettet hover-bakgrunnen og fokuset etter «Vis alle deler».
- Godkjenn #40 når `goto('/')` er rettet til `/#/ny-kjoring` i `ytelse.spec.ts`.
- Etter at #48 er flettet:
  - Fjern `fixme` i `resultattabell.spec.ts` og `ytelse.spec.ts`, og senere i `resultattabell-tastatur`, `kritiske-deler` og `bestillingsforslag`.
  - Mål Beregn til tabell tre ganger i vanlig Chrome på den tregeste bærbare PC-en. Margin mot 3 s er ned mot 10 % på Sebastians PC.
- Godkjenn #41 når Firefox-tabulatorstoppet, rullefeltet i `rull.ts`, `goto('/')` og ny base på #39 er rettet.
- Godkjenn #42 når ny base med tekstene fra 2.4, nøklene i `KritiskeDeler.tsx` og `goto('/')` er rettet.
- Godkjenn #44 når statusregionen, fokuset etter «Vis alle uker», nøklene, testen for en tom uke og `goto('/')` er rettet.
- Carmen gjennomgår #48 innen 1.12. #40–#44 må få ny base på `main` etter hvert som rekka flettes.
- Firefox-testen `opplasting.spec.ts:158` feiler av og til med #48 (filvalg går ut på tid). Ta det opp i gjennomgangen av #48.
- Anbefalt fra `bmad-help`: start Story 3.1 (eller 4.2) fra `main`. Lag brukertestpakken i `.docs/brukertest/`, og avtal tider med 4–8 testpersoner til 7.–10.12 nå.

## 2026-11-30 kl. 18:02 — Sebastian

### Oppgave
Sebastian ba om en gjennomgang av #44 (Story 2.11 Bestillingsforslag). Dette var andre runde. Idun hadde rettet punkt 1–7 fra første runde (e6cddce), fjernet `refleksjonsrapport.docx` (a499563) og bedt om ny gjennomgang.

### Plan
- Lest Iduns svar og diffen mot basen `story/2.10-kritiske-deler` (2e9af45). Kontrollert uten subagenter.
- Laget et worktree med a499563 + #48 (f73064b), med `fixme` fjernet i alle e2e-filene. Lint og Firefox kjørte i Docker (`mcr.microsoft.com/playwright:v1.65.1-noble`).
- Målt Beregn til tabell for #42 + #48 og #44 + #48 i hvert sitt worktree, to runder, `--workers=1`. En probe telte rader og markører.
- Kjørt PR-en alene, uten #48, for å se om testene feiler.

### Resultat
**PR #44 (a499563), lagt inn som review-kommentar (COMMENTED) 30.11 kl. 18:02** ([lenke](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/44#pullrequestreview-6116707792)):
- Kontroller med #48:
  - `vitest` 1379/1379, `tsc -b`, bygg og lint er grønne.
  - E2e i Chromium: 112 av 113 består. Bare ytelsestesten feiler.
  - Firefox: 111/111, uten ytelsestesten.
- Punkt 1–7 er bekreftet rettet:
  - Én statusregion som kunngjør «Uke 1: viser 5 av 59 forslag».
  - Fokus går til «Alle uker» etter «Vis alle uker».
  - Markørene har nøkkelen `kode-indeks`.
  - Testen for en tom uke bruker testeksempel 05.
  - `--antall-rader` står på roten.
  - E2e sjekker `toHaveCount(59)` og rekkefølgen.
  - Ordbanken har de to nye begrepene.
- `refleksjonsrapport.docx` finnes ikke på `main`. Den ble lagt til og fjernet inne i rekka.
- Må rettes:
  1. `test.fixme` ble fjernet fra `e2e/bestillingsforslag.spec.ts` i e6cddce. Uten #48 feiler alle 6 testene (bekreftet). E2e blir rødt på `main` hvis #44 flettes før #48.
  2. NFR-5:
     - Beregn til synlig tabell er 2 207–3 028 ms med #42 + #48, men 2 745–3 424 ms med #44 + #48.
     - Med `ytelse-1000.xlsx` tegner listen 5406 forslag og 7088 markører på én gang, altså 56 670 av 224 293 elementer på siden.
     - Foreslått løsning: tegn bare synlige rader (fast radhøyde). Ellers må gruppen skrive ned avviket.
- Valgfritt:
  - Vis bare markørene for radens uke.
  - Tøm statusregionen før meldingen, som `kunngjor` i `NyKjoring.tsx` gjør.
  - Testen med 05 står i `describe` for 01.
  - Grenen har ikke 2e9af45 fra 2.10.
- Punkt 8 («! N forfalt» og tidligste eksepsjon) venter på gruppen.
- De midlertidige worktreene er slettet. Ingen kodeendringer i repoet.

### Åpne punkter
- Godkjenn #44 når `test.fixme` er satt tilbake og listen er virtualisert, eller når gruppen har skrevet ned avviket mot NFR-5.
