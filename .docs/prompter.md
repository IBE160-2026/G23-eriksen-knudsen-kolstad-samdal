# Prompter og KI-styring

Et utvalg av prompter fra utviklingen av COSI - MRP, med hva de førte til. Sensorveiledningen ber om lagrede prompter og eksempler på at gruppen har presisert, avvist, rettet eller forbedret forslag fra KI. Fullstendigere spor av arbeidet ligger i [sesjonsloggene](../.logs/).

Promptene er gjengitt ordrett, med skrivefeil. «KI svarte» er et kort sammendrag.

## Slik legger du inn dine prompter

1. Hent siste versjon og lag en egen branch: `git fetch`, så `git switch -c docs/prompter-<navn> origin/main`.
2. Skriv bare under din egen overskrift, så unngår vi konflikter.
3. Bruk malen under. Kopier prompten ordrett, og lenk til en PR, commit eller fil som viser resultatet.
4. Sjekk at prompten ikke inneholder passord, nøkler eller private opplysninger.
5. Lag en pull request mot `main`. Fristen er 15.12 kl. 15:00.

```markdown
**1. Kort tittel** (dato)

> Prompten, ordrett

- **KI svarte:** kort sammendrag.
- **Vår styring:** hva du presiserte, avviste, rettet eller godtok.
- **Resultat:** lenke til PR, commit eller fil.

Skrevet til: verktøyet du brukte.
```

## Idun

Skrevet til Claude Code.

### Planlegging og beslutninger

**1. Felles arkitektur fra tre forslag** (22.11)

> Kan du lage en ny arkitektur bassert på sammenligningen. Der det er to arkitekturer som er like kan du velge der. Der det er 3 ulike så må vi bestemme det i gruppen. La oss også bruke React og SheetJS CE

- **KI svarte:** laget et utkast til felles arkitektur, med de uavklarte valgene som egne punkter til gruppen.
- **Vår styring:** regelen for hva KI kunne velge selv, og hva gruppen måtte avgjøre, ble satt i prompten. Jeg svarte på punktene E-1 til E-6 samme kveld.
- **Resultat:** [den vedtatte arkitekturen](planning-artifacts/architecture/architecture-COSI%20-%20MRP-2026-11-22-vedtatt/arkitektur.md), vedtatt 22.11.

**2. Utfordre et forslag før jeg godtar det** (23.11)

> 1. Hvis det gir samme svar i alle testeksemplene så ser jeg ikke noe grunn til å endre? Er det noen som forstår hvorfor den ikke har fått for det akseptkriteriet sier?
> 2. Hvor står A og B? Hvorfor bør slike filer avvises?
> 3. Endre PRD til å si tydelig at det er ritkig?

- **KI svarte:** forklarte at de to måtene å regne lavnivåkode på bare gir ulikt svar i et sjeldent tilfelle, og at akseptkriteriet da kunne gi feil plan uten at appen sa fra.
- **Vår styring:** jeg ba om begrunnelsen før jeg tok stilling, og svarte deretter «Behold lengste vei».
- **Resultat:** ny definisjon i arkitekturen (AD-6) og ordbanken, og skarpere tester, i [#26](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/26) (`dc2756d`, `7ea4d9f`).

**3. Rekkefølge og parallelt arbeid** (26.11)

> epic 2 hva rekkefølge kan ting lages i og hva kan lages paralelt?

- **KI svarte:** delte Epic 2 i et spor for beregningskjernen og et for skjermene, som møtes i Story 2.5.
- **Resultat:** skjermene ble bygd mot eksempeldata mens kjernen ble laget ([retrospektiven for Epic 2](implementation-artifacts/epic-2-retro-2026-12-01.md), funn F3).

**4. Gruppens regel foran KI sitt forslag** (1.12)

> Bruk Carmens regel, og rett alt, sett til ny kontroll for både carmen og oda

- **KI svarte:** skrev om dokumentet med Carmens regel, fjernet sitt eget forslag om at to av tre godkjenninger holder, og tok ut et punkt fordi forslaget var feil.
- **Resultat:** [#60](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/60), gruppens avklaringer for Epic 3.

### Kontroll og retting

**5. Spørre hvorfor KI gjorde noe jeg ikke ba om** (23.11)

> hvorfor er 1.8 laget ikke i min branch? den skulle kun lages der når jeg ba deg om det sist

- **KI svarte:** hadde ikke tilgang til den forrige økten, men viste fra git at arbeidet lå på en egen branch.
- **Vår styring:** jeg spurte, og git ble brukt til å kontrollere hva som faktisk var gjort.

**6. Kontrollere en påstand om at noe er ferdig** (3.12)

> er dette gjort?
>
> Rydd før testbygget: endringene som ble etterspurt i #48, favicon som gir 404, og småpunktene fra #53 (−20 og stor forbokstav i delnavn).

- **KI svarte:** to av tre var gjort. Småpunktene fra #53 sto bare som kjente punkter.
- **Resultat:** rettet i [#74](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/74).

**7. Korrigere KI med det jeg vet om eget arbeid** (8.12)

> radene for prd, arkitektur, epic, testing og readme er timme. har du jobbet med noen av dem og vil stå der må det føres inn. Vet du ikke det?

- **KI svarte:** undersøkte git-historikken og anbefalte at jeg sto på arkitektur og testing, med forbehold om at commits ikke viser hvem som har diskutert og bestemt.
- **Resultat:** ført inn i fremdriftsplanen etter at gruppen var enig ([#94](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/94) og [#144](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/144)).

**8. Godkjenne med forbehold** (8.12)

> ja, godkjenn #98 med forbehold om de to endringene og legg tekstene som forslag

- **KI svarte:** godkjente med de to tekstforslagene, og gjorde oppmerksom på at GitHub ikke håndhever et forbehold.
- **Resultat:** begge tekstene («Beregn» og «Varene kommer når ledetiden er gått») står i appen ([#98](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/98)).

**9. Min vurdering i brukertesten** (10.12)

> jeg mente 2 min og 59 seksunder. Satt F1 da jeg ikke føler testpersonen løste oppgaven.

- **KI svarte:** rettet kommentaren og notatene slik at min begrunnelse sto der, og lot utfallet stå som uavklart til gruppen hadde avgjort.
- **Vår styring:** KI skal ikke avgjøre vurderingen. Gruppen avgjorde senere at oppgaven var løst, og uenigheten min står i [resultatet fra brukertesten](brukertest/brukertest-resultat.md).
- **Resultat:** [#105](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/105).

## Carmen

Skrevet til Claude Code. Flere av promptene ble utarbeidet med støtte fra ChatGPT og limt inn i Claude Code. Samlet 14.12 fra prompthistorikken i Claude Code på egen PC. Svarene fra KI er lagret bare fra 25.11, så for prompt 1–3 bygger «KI svarte» på commits, sesjonslogger og selve prompten. Lange prompter er forkortet: det som står, er ordrett, og […] markerer utelatt tekst. [Sesjonsloggene](../.logs/carmen-kolstad/) har sammendrag av øktene, ikke fullstendige samtaler.

### Planlegging og krav

**1. Nøktern product brief med målbart suksesskriterium** (13.9)

> […]
> 1. Ikke skriv at det finnes et dokumentert markedsgap. Sammenlign heller løsningen nøkternt med egenutviklede Excel-ark og mer omfattende ERP-systemer.
> 2. Under brukertesting skal suksess bety at 3 av 3 testpersoner klarer å finne kritisk komponent, foreslått bestillingsmengde og bestillingsuke uten kjennskap til programkoden.
> […]

- **KI svarte:** svaret er ikke lagret. Briefen ble redigert etter de to presiseringene ([`75420a5`](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/commit/75420a5)).
- **Vår styring:** jeg avviste en påstand om markedet som ikke var dokumentert, og satte suksesskriteriet selv. Etterpå talte jeg ordene (1223) og krevde at briefen ble kortet ned til høyst 900.
- **Resultat:** [product brief](planning-artifacts/briefs/brief-COSI%20-%20MRP-2026-09-13/brief.md) ([`a022614`](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/commit/a022614)). Kriteriet ble senere grunnlaget for SM-3.

**2. Fasiten kontrolleres for hånd, ikke av skriptet** (24.10)

> Regler-arket skal stå som det er. Jeg har lagt inn varslene i rad 13 i kontrollarket. Kopier filen på nytt til testdata/kontroll/, sjekk varslene mot testeksempel-02-eksepsjoner.csv, og commit hvis alt stemmer.

- **KI svarte:** svaret er ikke lagret. Commiten [`abff349`](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/commit/abff349), «Testdata: fasit for testeksempel 02 kontrollert for hånd (tall og eksepsjoner)», viser at sammenligningen stemte.
- **Vår styring:** jeg regnet fasiten for testeksempel 02 selv. KI fikk bare sammenligne, og bare commite hvis alt stemte.
- **Resultat:** på main står det i [testdata/README.md](../testdata/README.md), testeksempel 02: «Fasiten er beregnet med skriptet og kontrollert for hånd (Carmen 2026-10-24, endringene for 200-002, 300-002, 300-003, 300-005 og 200-001 Sebastian 2026-11-05)». Fasiten ligger i [testeksempel-02-fasit.xlsx](../testdata/testeksempel-02-fasit.xlsx). Kontrollarket og commiten `abff349` ligger bare på Carmen/Branch.

**3. KI skal ikke tilskrive gruppen beslutninger** (28.10)

> 1. I NFR-01: Fjern formuleringen om at ytelsesmålet på 5 sekunder er «satt av gruppen». Behold det som et foreløpig mål som må avklares.
> […]
> Ikke endre §2.2 eller prioriteringen av FR-23. Dette skal avgjøres av gruppen.

- **KI svarte:** svaret er ikke lagret. Prompten viser at utkastet påsto at gruppen hadde satt målet.
- **Vår styring:** påstander om vedtak og om hvem som har kontrollert noe, skal ha dokumentasjon. Åpne valg ble stående som spørsmål til gruppen.
- **Resultat:** mitt PRD-utkast ([logg 998](../.logs/carmen-kolstad/998-2026-10-28-00-44-07-prd-carmen-utkast.md)), som ble sammenlignet med den felles PRD-en ([addendum](planning-artifacts/prds/prd-COSI%20-%20MRP-2026-10-19/addendum.md)).

### Design og implementering

**4. Motstrid i designkravene avgjøres av gruppen** (26.11)

> DESIGN.md sier at opplastingssonen og Beregn skal være synlige uten rulling på 1366 × 630, men feiloppsummeringen skal samtidig stå øverst.
>
> Med flere feil får ikke begge deler plass. Jeg foreslår derfor at høydekravet gjelder når det ikke vises feil, mens brukeren kan rulle ned til opplastingen når feiloppsummeringen vises. vi har blitt enige i denne tolkningen

- **KI svarte:** førte vedtaket inn i DESIGN.md, UX-DR7 og deferred-work.md, og endret bare kommentarer i koden.
- **Vår styring:** jeg fant motstriden selv, og gruppen avgjorde den før KI fikk endre noe.
- **Resultat:** [deferred-work.md](implementation-artifacts/deferred-work.md) («vedtatt av gruppen 26.11»), [#37](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/37).

**5. Ikke stol på hvordan KI sorterte reviewfunnene** (30.11)

> Gå gjennom alle 20 funnene fra de tre uavhengige gjennomgangene. Kontroller spesielt de 11 avviste funnene mot faktisk kode, akseptkriterier, EXPERIENCE.md, DESIGN.md og arkitekturen. Ikke anta at avvisningene er riktige.
> […]
> 4. At løsningen fungerer ved 1366 × 768, 1024 px, 800 px og 150–200 % zoom.

- **KI svarte:** de elleve avvisningene holdt. Testen av skjermstørrelser fant derimot en ny feil: ukeoverskriften havnet bak kjøringslinjen når panelet var et ark. Anbefalingen ble «MÅ RETTES».
- **Vår styring:** jeg krevde kontroll mot kode og krav før PR, og godkjente bare den minste robuste rettelsen.
- **Resultat:** rettet før [#56](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/56) ble opprettet, se [logg 976](../.logs/carmen-kolstad/976-2026-11-30-23-17-47-story-3-2-forklaringspanelet.md).

### Testing og brukertest

**6. Manuell test er ikke det samme som grønne automatiske tester** (3.12)

> […] jeg skal selv gjennomføre og bekrefte hver manuelle tastaturtest før du registrerer resultatet.
> […]
> 8. Registrer PASS, FAIL eller IKKE TESTET for hvert steg, basert på faktisk gjennomført testing. Ikke marker manuelle tester som bestått kun fordi Playwright-testene er grønne.

- **KI svarte:** ventet på det jeg observerte, før hvert steg ble registrert. Ved A16 ba KI om en ny kontroll i stedet for å sette PASS.
- **Vår styring:** jeg testet A16 på nytt med én kritisk og én ikke-kritisk del, og fikk notert hvilke fokuskontroller som faktisk ble gjort.
- **Resultat:** del A (A1–A25) i [tilgjengelighetstest.md](brukertest/tilgjengelighetstest.md), [#58](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/58).

**7. Uavhengig vurdering av brukertesten** (10.12)

> Ikke vis den første vurdererens vurdering, konklusjon eller poengsum. Ikke gi meg din egen vurdering eller anbefaling.
>
> Jeg skal selv avgjøre om kriterium A og B er dekket, og begrunne vurderingen ut fra den godkjente rubrikken.

- **KI svarte:** viste bare oppgaveteksten, svaret, tiden og notatene, og noterte vurderingen min uten å kommentere den.
- **Vår styring:** uavhengigheten besto i at jeg vurderte kriterium A og B før jeg så konklusjonen til den første vurdereren, og uten forslag fra KI. Jeg tok én testperson om gangen og sammenlignet med de andre vurderingene først til slutt. Grunnlaget var de samme notatene og den samme rubrikken. At jeg brukte KI, står i kommentaren.
- **Resultat:** [vurderingen av T5 i #103](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/103#issuecomment-7593066598), [resultatet fra brukertesten](brukertest/brukertest-resultat.md).

### Correct Course og leveranse

**8. Ikke omtale tiltak som gjennomført før de er det** (11.12)

> 2. Endring 3 og 4 skal ikke omtales som gjennomført før de faktisk er implementert og flettet.
> 3. Formuler Iduns innvending mer objektivt: […] Dette er en metodisk innvending, ikke et entydig bekreftet faktum.
> 4. Ikke konkluder med at det ikke var tid til ny brukertest før gruppen har avklart dette.

- **KI svarte:** førte endringene inn først når de var flettet, lot spørsmålet om en ny brukertest stå åpent for gruppen, og lot gruppen sette ansvarlige.
- **Vår styring:** det skulle skilles mellom forslag, vedtak og det som faktisk var gjennomført.
- **Resultat:** [sprint change proposal 11.12](planning-artifacts/sprint-change-proposal-2026-12-11.md) ([#114](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/114)).

**9. Ikke godkjenne en forutsetning som målingen motsier** (12.12)

> Jeg ønsker ikke å godkjenne en forutsetning som den nye målingen utfordrer.
> […]
> Ikke konkluder med at WCAG er oppfylt dersom det ikke er tilstrekkelig kontrollert.

- **KI svarte:** anbefalte «F11: ja, med endret forutsetning».
- **Vår styring:** jeg gikk imot anbefalingen og ventet til Oda hadde kontrollert 150 % og 200 % zoom for hånd i Edge på Windows. Først da svarte jeg «F11: ja», med presiseringen om at 100 % zoom ikke var dokumentert for alle testpersonene. F11 ble godtatt som en kjent begrensning, ikke rettet i koden og ikke regnet som et oppfylt akseptkriterium.
- **Resultat:** [#125](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/125), [retroen for Epic 3](implementation-artifacts/epic-3-retro-2026-12-12.md) (F11), «Kjente begrensninger» i [README](../README.md), og funn 3 i [tilgjengelighetstest.md](brukertest/tilgjengelighetstest.md), der WCAG står som «ikke vurdert».

## Sebastian

Skrevet til Claude Code. Samlet 14.12 fra prompthistorikken på egen PC. Svarene fra før 13.11 er ikke lagret, så for prompt 1, 2, 3 og 6 bygger «KI svarte» på commits og sesjonslogger.

### Planlegging og beslutninger

**1. Problemet appen skal løse** (13.9)

> 1) (b) 2) De som sliter er bedriftene som belager seg på kunnskapen til en person i EXCEL. Når denne personen slutter så må bedriften starte på nytt hvor det går mye tid på å lære opp den nye i excel arket som er brukt eller å måtte få bedriften tilpasset til det nye systemet som en ny-ansatt kommer med. Målet må være å ha en så enkel brukervennlig webapp som systematisk hjelper brukeren gjennom planleggingsverktøyet. 3) Hold det helt utenfor, det er eventuelt noe man kan legge til ved en senere anledning om vi ser det er mulighet for det.

- **KI svarte:** skrev problemet inn i product briefen: planlegging i et Excel-ark som bare én person forstår.
- **Vår styring:** jeg svarte på spørsmål fra KI med egne ord, og bestemte hva som skulle holdes utenfor.
- **Resultat:** det første utkastet til [product brief](planning-artifacts/briefs/brief-COSI%20-%20MRP-2026-09-13/brief.md) ([`8a014e8`](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/commit/8a014e8)). Problemet står fortsatt først i README.

**2. Egen definisjon av en eksepsjon** (6.10)

> 1. Under sikkerhetslager: Endre eksepsjonstypen til "Bruk av sikkerhetslager" og definer det slik: Sikkerhetslager er en ekstra lagerbeholdning som fungerer som en buffer for å beskytte mot uventet høy etterspørsel eller forsinkelser i leveranser. Eksepsjonen er: Hvis planlagte bestillinger begynner å benytte seg av sikkerhetslageret før neste leveranse inn til lageret er planlagt inn så må det markeres. Vi kan starte med å endre denne eksepsjonstypen nå.

- **KI svarte:** ga eksepsjonen nytt navn og ny definisjon, og knyttet den til bruttobehovet.
- **Vår styring:** jeg ba først om en liste over eksepsjonstypene med definisjoner, og rettet deretter én om gangen.
- **Resultat:** ført inn i briefen ([`287e3d8`](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/commit/287e3d8)). «Bruk av sikkerhetslager» er navnet i appen i dag.

**3. Brukerreisen med mine ord** (5.11)

> Kari får inn oppdateringer på bestillinger og behov fra kunder  alle dager i uken med helg og må derfor selv planlegge og endre planene sine alle dager i uken utenom helger. Når Kari har endringer i etterspørsel og behov  så liker hun å kopiere forrige ukes fil i stedet for å lage planen helt på nytt, dette funker fint siden hun har en begrenset mengde forskjellige produkter som hun selger. Når resultatet kommer så er hun først interresert i hva det er hun må bestille inn, deretter de kritiske delene. Jeg tror ikke dette er en problemstilling vi trenger å ta høyde for, etterspørselen vil være flytende og det må derfor være mulig for kari å oppdatere sine MRP planer fortløpende.

- **KI svarte:** skrev om brukerreisene i PRD-en etter beskrivelsen.
- **Vår styring:** KI hadde skrevet brukerreisene selv, og ingen hadde gått gjennom dem for seg. Jeg beskrev arbeidsdagen til brukeren og tok dem én om gangen.
- **Resultat:** ny rekkefølge på brukerreisene, bestillingsforslag først i resultatet og lagring per ferdigprodukt ([`5860337`](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/commit/5860337), [logg 989](../.logs/sebastian/989-2026-11-05-14-34-31-brukerreiser-gjennomgatt.md)).

**4. Alternativer i stedet for en ferdig konklusjon** (13.11)

> Ta meg gjennom beslutningene vi må og bør gjøre. Gi meg alternativ valg til hver enkelt og ha med et alternativ som sier bestemmes senere. Ta for deg hele tilbakemeldingen.

- **KI svarte:** la fram 14 beslutninger etter faglærers tilbakemelding på PRD-en, med alternativer for hver.
- **Vår styring:** jeg valgte for hvert punkt, og gruppen godkjente etterpå.
- **Resultat:** [beslutningene 13.11](planning-artifacts/prds/prd-COSI%20-%20MRP-2026-10-19/beslutninger-2026-11-13.md), ført inn i PRD-en i [#13](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/13).

**5. Endre kravet når virkeligheten er en annen** (30.11)

> Hvis alt er lagd på Node 26 nå og det ikke har noenting å si for appen så er det vell enklest å beholde dette og endre Story 1.3?

Oppfølging:

> Er det bedre å helgardere oss og heller nevne noe med at begge versjoene kan benyttes?

- **KI svarte:** begge versjonene kan stå, men bare hvis begge faktisk blir testet. Forslaget hadde ny tekst til fem steder i dokumentene.
- **Vår styring:** jeg fant i innstillingene at Vercel bruker Node 26, mens arkitekturen sa 24.
- **Resultat:** «Node 24 eller 26» i arkitekturen, epics og README ([#50](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/50)).

### Kontroll og retting

**6. Kontrollere fasiten for hånd** (2.11)

> 1. 300-005 har planlagt mottak på 100 i uke 4, fasittabellen sier i uke 3, det er feil i fasiten. Dette vil da endre på tabellen fra uke 3 og utover. Kan du forklare hva problemet med 300-006 er? Det er mer enn nok av den på lager så hvorfor slår denne ut?

- **KI svarte:** la fram tre måter å vise mottaket av 300-005 på og tre løsninger for 300-006. Eksepsjonen for 300-006 betyr at planen er for kort, ikke at delen mangler.
- **Vår styring:** jeg valgte at mottaket står i uken det er lagt inn, og at meldingen for 300-006 skrives om så den kan forstås.
- **Resultat:** ny fasit, nye meldinger og presisert PRD ([`b842795`](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/commit/b842795), [logg 994](../.logs/sebastian/994-2026-11-02-21-27-05-beregn-flerniva-og-fasit-01.md)).

**7. Kontroll først, og ingen fletting uten ja** (23.11)

> #22 - Denne er ok.  
> #20 - Denne er ok.  
> #21 - Denne er ok.  
> Hvis jeg sier at alt er ok og klart for main. Har du mulighet til å fikse at ting havner i main på riktig måte og i riktig rekkefølge? Ta først en titt på de forskjellige og se om det er noen åpenbare feil eller mangler. Be om tillatelse før du iverksetter fletting til main.

- **KI svarte:** gikk gjennom de tre PR-ene, fant blant annet en konflikt og feil målbranch i #21, og la fram en plan i seks punkter. Den ventet på ja før noe ble flettet.
- **Vår styring:** KI fikk gjøre arbeidet, men ikke bestemme når det skulle inn på `main`.
- **Resultat:** flettet i riktig rekkefølge: [#22](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/22), [#20](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/20) og [#21](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/21).

**8. Avvise et forslag som ble for stort** (30.11)

> Det er ikke behov for et så formelt skriv på dette. Alle testpersonene som vi skal bruke er personer vi kjenner godt, det skal IKKE gjennomføres noen form for opptak hverken film eller lyd. Det er behov for en step-liste for hva vi som "Arrangører" skal fikse i forkant av testen, hva testpersonen skal lese før oppgavene og hva oppgavene skal være. Start med dette.

- **KI svarte:** hadde laget en brukertestpakke med samtykkeskjema og opptak. Den ble skrevet om til en liste for arrangørene, ett ark til testpersonen og oppgavene.
- **Vår styring:** jeg forklarte hvorfor opplegget var for formelt, og hva vi trengte i stedet.
- **Resultat:** en enklere pakke på min egen branch ([`c6d39fd`](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/commit/c6d39fd)). Den ble ikke flettet. Gruppen brukte dokumentet fra [#59](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/59), og avgjorde senere at det ikke skulle gjøres opptak ([#73](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/73)).

**9. Vente på gruppen** (14.12)

> Testen er ferdig, det skal være dokumentert som heter "Totalvurdering av README-testen" Kan du se om du finner dette? Ikke gjør noe annet enda, jeg venter fortsatt på godkjenning fra hele gruppen.

- **KI svarte:** lette etter dokumentet, og endret ikke noe.
- **Vår styring:** hele gruppen avgjorde resultatet av README-testen før det ble ført inn.
- **Resultat:** SM-6 «Oppfylt med merknad» i README ([#146](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/146)) og [totalvurderingen](brukertest/totalvurdering-readme-testen.docx).

## Oda

_Fylles ut av Oda._
