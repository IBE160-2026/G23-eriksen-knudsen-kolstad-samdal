# Felles arkitektur og UX-vedtakene 22.11

## 2026-11-22 kl. 22:06 — Carmen Kolstad

> Én lang økt i Claude Code med flere oppgaver etter hverandre. Loggen er skrevet samme kveld ut fra økten, Git og filene. Sitater fra Carmens forespørsler er ordrett. Resten er omskrevet. Sesjonslogg-skillen er ikke brukt, fordi den committer automatisk og Carmen ba om ingen commits.

### Oppgave
Carmen ba om en rekke oppgaver, hver med eksplisitte grenser («ikke endre filer», «ingen commit, push eller merge», «presenter først»):

1. Åpne Odas UX-prototype v3 fra origin/main i nettleseren uten å endre prosjektfiler.
2. Konsekvensanalyse av Carmens arkitektur (AD-1–AD-9) mot v3, etter at gruppen hadde valgt den: «Vi har nå bestemt oss for å bruke Odas UX-prototype v3 fra `origin/main` som felles UX-grunnlag».
3. Konkret endringsforslag til `ARCHITECTURE-SPINE.md`, uten å redigere.
4. Kartlegging av arkitekturene til alle fire, deretter en nøytral sammenligning av Carmens, Sebastians og Iduns forslag: «Vær nøytral og kritisk … Ikke favoriser noen».
5. Et beslutningsgrunnlag på høyst to sider til gruppen, og en sluttkontroll av det.
6. Skrivebeskyttet gjennomgang av Carmen/Branch mot main.
7. Plan for å hente origin/main inn i Carmen/Branch, og deretter selve mergen etter godkjenning.
8. Ny konsekvensanalyse mot vedtakene 22.11, og et endringsforslag til spinen og memloggen.
9. Revisjon av logging og dokumentasjon, og så denne loggen.

### Plan
- Lese før skriving: Git-historikk, brancher, PRD, addendum, ordbank, fasit og de tre arkitekturdokumentene.
- Presentere analyser og forslag i chatten, og bare endre filer når Carmen har godkjent det.
- Bruke uavhengige reviewer-agenter i arkitektursammenligningen, som Carmen tillot.
- Merge bare etter godkjent plan, med sikkerhetskopi og kontroll av at lokale filer og main er urørt.

### Resultat

**A. Analyser** (bare presentert i chatten, ingen filer)
- **Konsekvensanalyse AD-1–AD-9 mot v3:** hvilke AD-er som må justeres (særlig AD-3, AD-6 og AD-9), React mot Svelte (ingen stack-endring uten godkjenning), og avvik mellom prototypen og PRD-en.
- **Kartlegging av arkitekturene:**
  - Carmen: `cea615a`, AD-1–AD-9.
  - Sebastian: `d7df348`, AD-1–AD-16.
  - Idun: `29abf09`, AB-1–AB-18, pushet 22.11.
  - Oda har ingen arkitektur på noen branch.
- **Sammenligning av de tre forslagene**, kontrollert mot PRD, addendum, fasit og gruppebeslutninger. Sammenligningen ble kontrollert for skjevhet av en uavhengig reviewer-agent (en underagent i Claude Code), som Carmen hadde tillatt. Resultatet ble 17 forslag til felles arkitektur (F-1–F-17) og et skille mellom det som må avgjøres nå og det som kan vente.
- **Gjennomgang av Carmen/Branch mot main:**
  - main hadde fått PR #16 (`2abe679`, flettet `404004b` kl. 21:03), med UX-avklaringene i PRD, addendum og ordbank, godkjent av gruppen.
  - Carmens UX- og arkitekturdokumenter var ikke i main.
  - Sebastian har egne DESIGN.md og EXPERIENCE.md med status final.
  - Iduns felles utkast (`7f70a98`) sier «Valgt på forhånd: React og SheetJS CE». Claude fant det ikke dokumentert som gruppevedtak.
- **Konsekvensanalyse mot vedtakene 22.11:**
  - Gruppeavklaring 3 i spinen er avgjort, og nr. 4 er delvis avgjort.
  - Konsekvenser for navigasjon, datatyper, lagring og tester er delt i tre: bestemt av PRD-en, venter på felles UX-dokumenter, og krever gruppebeslutning om teknologi.
- **Revisjon av loggingen:** mangler logg for 16.11, 19.11 og 22.11. Carmens logger ligger ikke i main. 0 reviews i PR-ene, og ingen GitHub-issues.

**B. Forslag** (ikke vedtatt)
- **Endringsforslag A–K til spinen,** etter presiseringene fra Carmen. Ikke gjennomført.
- **Beslutningsgrunnlaget** `.docs/planning-artifacts/architecture/beslutningsgrunnlag-felles-arkitektur-2026-11-22.md`:
  - innhold: status «forslag til gruppemøte – ikke vedtatt», F-1–F-17, sju beslutninger for 23.–24.11 og en rekkefølge for gjennomføringen
  - kontrollert til to A4-sider i Claudes PDF-forhåndsvisning (9,6 pt brødtekst, 8,6 pt tabeller), uten dupliserte overskrifter, tabeller eller beslutninger
  - lokal fil, ikke lagt til i Git
- **Endringsforslag S1–S14 (spinen) og M1–M2 (memloggen)** etter vedtakene 22.11. Venter på Carmens svar på to spørsmål: når flagget for introduksjonssiden settes, og om `bareKritiskeDeler` skal ligge i `kjerne/`. Ikke gjennomført.

**C. Gruppevedtak og endringer i main** (ikke gjort i denne økten)
- **v3 som felles UX-grunnlag:** meldt av Carmen i økten. Claude fant ingen skriftlig beslutning om det i main.
- **UX-avklaringene U1–U14, V3-a og V3-b:** godkjent av gruppen 22.11 ifølge Odas README (`ux-avklaringer-2026-11-22/README.md` på Oda/Branch). **PR #16** (`2abe679`) førte inn de avklaringene som krevde endring i PRD, addendum og ordbank:
  - §4.4 og FR-16: kritiske deler først, kort melding uten kritiske deler, og filteret «Vis bare kritiske deler».
  - FR-27: introduksjonsside, og startsiden er «Ny kjøring».
  - Addendum, lukket spørsmål 5: ingen ukeplan.
  - Ni nye ord i ordbanken.
- **PR #17** (`bce2413`, 21:46): felles EXPERIENCE.md og DESIGN.md i `ux-designs/ux-COSI - MRP-2026-11-22/`, lagt i main av Oda. Ifølge `kilder.md` er grunnlaget Carmens UX-dokumenter fra 12.11 med Odas endringer 22.11, og de er lagt på main «etter Odas godkjenning». Avklaringene de bygger på, var godkjent av gruppen. Flettet inn etter mergen i punkt D og er derfor ikke i Carmen/Branch.

**D. Endringer som faktisk er gjort**
- **Merge `379992e`** (21:28), «Merge origin/main inn i Carmen/Branch (PR #16: UX-avklaringene 22.11)»:
  - tok inn de 8 filene fra main, og ingen konflikter
  - før mergen ble det laget en sikkerhetskopi av 13 lokale filer i scratchpad, og en lokal sikkerhetsbranch `sikkerhet/carmen-for-main-2026-11-22` (peker på `cea615a`)
  - etter mergen var `git status` og fingeravtrykkene til de lokale filene uendret, og `origin/main` var uendret (`404004b`)
  - ikke pushet
- **Ny fil:** beslutningsgrunnlaget (se B).
- **Utenfor repoet:** midlertidig kopi av v3 og PDF-forhåndsvisning av beslutningsgrunnlaget i scratchpad. Claude-minnet oppdatert med at v3 er felles UX-grunnlag.
- **Ikke redigert i økten:** spinen, memloggen, UX-dokumentene, `issues.md` og main. PRD, addendum og ordbank i Carmen/Branch ble bare oppdatert gjennom mergen fra main. Ingen push.

**E. Carmens styring og kontroll av Claude Code**

Elleve eksempler fra denne økten, med Carmens egne ord der de er tilgjengelige. Typene er:
- **[Ramme]:** Carmen satte grensene før Claude laget noe.
- **[Presisering]:** Carmen justerte retningen etter Claudes analyse.
- **[Kontroll]:** Carmen krevde kilde eller sjekk.

Ingen av disse elleve eksemplene er en ren avvisning av et ferdig KI-forslag. Det gjelder bare denne økten.

1. **[Ramme + Presisering] Teknologi låses ikke uten gruppen.** Carmen satte på forhånd at teknologistakken ikke skal endres uten godkjenning, og ba om en vurdering av React mot Svelte. Etter analysen presiserte hun at React beholdes foreløpig og ikke er godkjent av gruppen. Til beslutningsgrunnlaget ba hun om at rammeverk og andre teknologivalg skulle stå som alternativer for gruppen (beslutning 1 og 2).
2. **[Presisering] PRD-en går foran prototypen.** Etter Claudes første konsekvensanalyse presiserte Carmen at v3 er UX-grunnlaget, men at PRD og addendum vinner ved konflikt. Introduksjonsside, ukeplan og andre valg i prototypen skulle derfor stå som åpne gruppebeslutninger, ikke tas inn i arkitekturen.
3. **[Presisering] Avgrenset endring.** Etter den samme analysen presiserte Carmen: bare nødvendige endringer i AD-3 og AD-9, ingen valgfri UX i Story 1. Sebastians AD-9 og AD-15 skulle vurderes for den felles arkitekturen, men ikke innføres i Carmens.
4. **[Ramme] Ikke behandlet som avgjort.** Da Carmen bestilte beslutningsgrunnlaget, krevde hun at valget mellom lagret ferdig tekst og strukturerte parametere ikke skulle framstå som avgjort. Det står som beslutning 7 med alternativ A og B, selv om Carmens egen arkitektur bruker parametere. Det samme gjaldt synkront eller asynkront lagringsgrensesnitt (F-11).
5. **[Ramme] Ytelse testes tidlig.** I samme bestilling: Web Worker kan vente, men ytelsen må testes tidlig. I dokumentet ble det til en måling med 1000 rader innen 26.11 (F-13).
6. **[Ramme] Nøytral sammenligning.** Carmen krevde nøytralitet, at Iduns forslag skulle vurderes likt med de andre, og tillot uavhengige reviewere. Skjevhetene ble funnet av reviewer-agenten (KI som kontrollerte KI), og Claude rettet dem:
   - at mottak i samme uke legges sammen, er et PRD-krav (FR-6), ikke Carmens tolkning
   - alle tre forslagene gjør bibliotekfeil om til feilkoder
   - slutten av stykklisten løses ved å kombinere addendumets regel med valideringsfilen V-S01
   - en urettferdig kritikk av Sebastian (U11) ble fjernet
   - kilden til shadcn og Source Sans er UX-dokumentene fra 11.–13.11
   - Iduns styrker og Carmens multimengde ble lagt til
7. **[Ramme] Krav til sluttproduktet.** Carmen satte grensen på to sider. Første utkast var omtrent 1900 ord, og etter omskrivingen ga forhåndsvisningen fortsatt tre sider. Claude kortet det ned til to. I sluttkontrollen krevde Carmen en setning om at gruppen tidlig må prioritere om og kutte valgfrie funksjoner hvis arbeidet går for sakte før 30.11. Den er lagt inn.
8. **[Ramme] Kontrollert Git-operasjon.** Carmen krevde plan før merge: «Ikke utfør merge eller pull ennå» og «Jeg vil først godkjenne planen før du gjennomfører Git-operasjonen.» Sikkerhetskopien og sikkerhetsbranchen var Claudes forslag, som Carmen godkjente. Ved godkjenningen: «Det er helt avgjørende at alle endringer kun skjer i `Carmen/Branch`.» Det ble kontrollert i etterkant (se D).
9. **[Kontroll] Kilde før regel.** Claude foreslo å låse hvilken rad eksepsjonsmarkøren står i. Carmen: «Kontroller at plasseringen av eksepsjonsmarkørene i punkt 1f faktisk er vedtatt, og vis den konkrete kilden. Ikke lås dette som en regel hvis beslutningen ikke er dokumentert.» Kilden ble funnet i `.docs/ordbank.md` linje 103 («Godkjent av gruppen 22.11»). Kilden bekreftet forslaget.
10. **[Presisering] Ingen duplisering.** Claude la fram to muligheter for tallboksene: nye felt i Kjoring eller en funksjon. Carmen valgte: «Tallboksene bør beregnes fra eksisterende kjøringsdata gjennom en ren funksjon, fremfor at vi dupliserer informasjon i Kjoring.»
11. **[Ramme] Bare dokumenterte vedtak.** Endringsforslaget skulle bare ta med det PRD, addendum og ordbank dokumenterer. Det som avhenger av Odas kommende felles UX-dokumenter, merkes som avventende, uten nye teknologivalg eller funksjoner.

**F. Funn som gjør eget arbeid utdatert** (ikke rettet)
- Beslutningsgrunnlaget ble skrevet før PR #16 var kjent i økten.
  - Beslutning 6 (UX-valg) er avgjort.
  - F-10 bruker «Statuslinje», mens ordbanken nå har «Tallboks».
  - F-15 følger nå FR-27.
- Logg 988 og spinen bruker `8b3fba0` som grunnlag. Det er erstattet av `404004b` og senere `bce2413`.

### Åpne punkter
- Carmen svarer på de to spørsmålene i endringsforslaget S1–S14 (introduksjonsflagget og `bareKritiskeDeler`) før spinen og memloggen endres.
- Hente PR #17 (`bce2413`) inn i Carmen/Branch og kontrollere endringsforslaget mot de felles EXPERIENCE.md og DESIGN.md.
- Oppdatere beslutningsgrunnlaget etter vedtakene 22.11 (beslutning 6, F-10 og F-15) før gruppemøtet 23.–24.11.
- Gruppen avgjør hvilken felles arkitektur som gjelder. Iduns felles utkast (`7f70a98`) og Carmens beslutningsgrunnlag er begge forslag.
- Lukke punkter i `issues.md` som er løst av vedtakene 22.11, og speile disse åpne punktene der. Ikke gjort, etter Carmens instruks.
- Få loggene til Carmen (og gjerne Oda og Idun) inn i main med en PR som bare inneholder loggene. Gruppen avgjør.
- Utkastet til epics (`epics/epics-COSI - MRP-2026-11-21-carmen/`, filtid 21.11 kl. 15:57) ligger lokalt, er ikke lagt til i Git og er ikke logget.
