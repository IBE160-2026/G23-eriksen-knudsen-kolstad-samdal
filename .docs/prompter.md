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

Skrevet til Claude Code.

**Slik er promptene hentet:** Alle promptene i denne delen er hentet i etterkant, 14.12.2026, fra prompthistorikken som Claude Code lagrer på min PC. De ble ikke skrevet ned underveis. Det som står i sitatblokk, er gjengitt ordrett fra historikken, med skrivefeil. Der jeg har kuttet, står […]. Tekst jeg limte inn fra andre er ikke gjengitt, og det er merket med klammer. «KI svarte» er et kort sammendrag med mine ord, ikke et sitat. I fase 1 bygger det på sesjonsloggene, fordi samtalene derfra ikke er lagret lenger. Ellers bygger det på samtalene, sesjonsloggene og filene og PR-ene som promptene førte til.

### Planlegging (fase 1)

**1. Research før PRD-en** (1.11)

> Jeg ønsker at du gjør en bainstroming, research topics som jeg burde sjekke opp før jeg lager PRD

- **KI svarte:** foreslo 112 researchtemaer i 10 vinkler, og 25 av dem var kritiske før PRD-en. Hovedfunnet var at den største risikoen lå i beslutninger gruppen ikke hadde tatt i egne dokumenter, ikke i manglende kunnskap om markedet.
- **Vår styring:** jeg ba om spørsmål å undersøke, ikke ferdige svar. Temaene ble brukt som en liste over hva som måtte avklares, blant annet hvilket av PRD-utkastene som skulle være utgangspunktet.
- **Resultat:** [sesjonsloggen](../.logs/odawol/996-2026-11-01-17-52-26-brainstorming-research-for-prd.md).

**2. Eget PRD-forslag med faste rammer** (1.11)

Først tre korte prompter:

> Jeg ønsker å komme med mitt eget PRD forslag, for å ha mer spillerom og forslag
>
> Det skal være en sensorveiledning i github også, gjerne inkluder den
>
> Jeg ønsker også at du benytter deg av begrepene som står beskrevet i ordboken

Deretter selve bestillingen:

> Jeg ønsker å opprette prosjektdokumentasjon for dette gruppeprosjektet.
>
> Start med å gjennomgå prosjektmappen og eksisterende filer for å forstå hva prosjektet handler om.
>
> Deretter ønsker jeg at du oppretter følgende dokumenter:
>
> 1. **prd.md** – Et Product Requirements Document som beskriver prosjektets formål, mål, funksjonelle krav, ikke-funksjonelle krav og planlagt løsning.
> 2. **addendum.md** – Et dokument for tillegg, presiseringer og eventuelle endringer i kravene.
> 3. **memlog.md** – En prosjektlogg som dokumenterer viktige beslutninger, gjennomført arbeid, utfordringer og videre oppgaver.
>
> Ikke finn på informasjon som ikke er dokumentert. Marker heller hva som mangler, og still spørsmål ved behov.
>
> Før du oppretter filene, vis meg en foreslått struktur og forklar hvor du ønsker å plassere dem.
>
> Ikke endre eksisterende kode eller andre prosjektfiler.

Og før filene ble laget:

> Jeg vil se hvordan det ser ut før jeg godkjenner noe.
>
> Oppsettet ser bra ut, lag filene

- **KI svarte:** leste sensorveiledningen og trakk ut det som gjaldt PRD-en, viste oppsettet og ventet på godkjenning. Den fant ikke den godkjente proposalen i repoet og brukte briefen i stedet. Forslaget fikk 15 funksjonelle og 7 ikke-funksjonelle krav, og det som ikke var dokumentert, ble samlet som 13 åpne spørsmål til gruppen.
- **Vår styring:** jeg forbød KI å finne på innhold, bestemte kildene (briefen, ordbanken og sensorveiledningen) og krevde å se oppsettet før noe ble laget. Forslaget skulle stå ved siden av Sebastians og Carmens utkast, og de ble ikke endret.
- **Resultat:** [sesjonsloggen](../.logs/odawol/995-2026-11-01-19-11-35-prd-odas-forslag.md). Gruppen gikk videre med Sebastians PRD, og det som var verdt å beholde fra mitt forslag, skulle foreslås inn i hans ([sesjonsloggen fra 5.11](../.logs/odawol/993-2026-11-05-17-26-30-merge-sebastian-prd.md)).

**3. Hvordan testeksemplene skal deles opp** (5.11)

> På testeksempelet vårt, så har det blitt identifisert at 4 hovedtesteksempel er nødvendig, enn så lenge. For at ai skal prosessere dokumentene, er det lettest at hvert dokument tar for seg en testdel, eller kan det være dokumenter som tar for seg større deler?
>
> Jeg ønsker at avklaringen du kom med ovenfor, om testeksempelene, skal legges i et dokument jeg kan dele med de andre. Jeg ønsker at du lager en powerpoint, hvor vi kan legge inn avklaringer per slide.
>
> Kan du heller opprette en onenote?

- **KI svarte:** anbefalte én fil per testeksempel med ett formål, én regel per valideringsfil, og et nytt testeksempel når det kommer et nytt formål. Avklaringene ble først lagt i en PowerPoint og deretter i en OneNote-notatblokk.
- **Vår styring:** avklaringene ble lagt fram for gruppen som forslag, ikke som vedtak. Jeg valgte OneNote i stedet for PowerPoint, og PowerPoint-filen ble tatt ut av repoet.
- **Resultat:** [sesjonsloggen](../.logs/odawol/992-2026-11-05-19-02-25-avklaringer-powerpoint.md). Testdataene har ett formål per testeksempel ([testdata/README.md](../testdata/README.md)).

**4. Revidert fremdriftsplan** (14.11)

> Vi fikk PRD med siste endringer godkjent 13.11
>
> Du kan sette datoen or godkjent brief til ca 25.okt. Innleveringsfristen er fremdeles 15.12. Selv om briefen da evt er litt sent godkjent, må heller hele planen revideres mtp +xdager, men 15.12 må enda stå.

Før planen ble flettet:

> Var det ikke mulig å merge fremdriftplanen med den som allerede ligger i main?
>
> Hvorfor ble det opprettet enda en gren da?

- **KI svarte:** la om hele planen med 25.10 som dag 0, så leveringen ble dag 51. Den fant også en feil i filen: «Pågår» var lagret med feil tegn, så statusen fikk aldri farge. Planen ble sendt til `main` på en egen gren, fordi `Oda/Branch` hadde 48 commits som ikke hørte hjemme der.
- **Vår styring:** jeg satte datoene som ikke kunne endres, og fristen 15.12 skulle stå. Jeg åpnet planen og så på den før den ble pushet, og spurte hvorfor det ble laget en ny gren før jeg godkjente flettingen.
- **Resultat:** [#14](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/14) og [sesjonsloggen](../.logs/odawol/990-2026-11-14-16-17-03-revidert-fremdriftsplan.md).

### Design og arkitektur (fase 2)

**5. Et UX-utkast fra KI som jeg avviste** (15.11 og 16.11)

> Du kan skrive et helt utkast som vi går gjennom sammen

> Jeg liker en resultatside, med ankermeny, også ukefilteret. Jeg vet ikke hva som menes med typenavnet først, og klartekst rett under, men det virker fornuftig. […] Forklar meg hvor dette blir i utkastet, slik at jeg kan bevisst sjekke om jeg liker det forslaget eller ikke.

> Jeg gikk raskt igjennom forslaget ditt til UX, og jeg liker ikke oversikten. Første siden blir veldig dratt ut. Oversikten over ukene må være kortere/mer presise.

Dagen etter:

> Jeg ønsker å slette utkastet mitt på UX, den malen vi lagde

- **KI svarte:** skrev et helt UX-utkast (EXPERIENCE.md) og en klikkbar skisse av resultatsiden, bygd på PRD-en. Etter innvendingen min gjorde den ukeoversikten om til en kompakt tabell. Da jeg ba om å slette utkastet, kontrollerte den først at ingen av filene var committet.
- **Vår styring:** jeg ville vite hvor hver endring sto, så jeg kunne ta stilling til den selv. Utkastet ble heller ikke godt nok etter rettingen, så jeg forkastet det og begynte på nytt fra det gruppen hadde avklart i møtene (se 6).
- **Resultat:** utkastet ble aldri committet og finnes derfor ikke i repoet. At det ble laget, rettet og slettet, står i [sesjonsloggen](../.logs/odawol/987-2026-11-15-21-59-04-ux-utkast-experience.md). Den neste prototypen bygde på gruppens avklaringer i stedet.

**6. Gruppens avklaringer som ramme for en ny UX-prototype** (16.11)

> Vi har kartlagt hva vi foretrekker og ikke,  på møtene våre. Dette var avklaringer vi gjorde oss, som vi ønsker å ta utgangspunkt i når vi produserer et nytt UX forslag.
>
> Vi ønsker introduksjonssiden fra Carmen sitt forslag.
> Vi ønsker å teste både ett lyst design, og et mørkt design. Oppbygningen av appen ønsker vi at samsvarer med Carmen sitt UX forslag.
> Momentene fra Sebastian sin resultattabell ønsker vi å ta utgangspunkt i, men design messig foretrekker vi Carmen sitt.
> […]
> Bruk PRD og ordbank som autoritativ kilde. Marker uavklarte spørsmål tydelig istedet for å finne på nye krav eller begreper.
>
> Det er viktig at ingen eksisterende UX filer skal oppdateres/endres. Det må opprettes NYE prototyper i en ny mappe i Oda/branch.

- **KI svarte:** laget en ny klikkbar prototype i en egen mappe, uten å endre de eksisterende UX-filene. Spørsmål som PRD-en og ordbanken ikke avgjorde, merket den med gule «U»-merker.
- **Vår styring:** prompten bygde på det gruppen hadde avklart i møtene, og ikke på det KI foreslo. PRD-en og ordbanken skulle gjelde foran KI sine egne ideer, og det som ikke var avklart, skulle merkes. Samme kveld ga jeg en liste med presiseringer (se 8), og de ble til versjon 2.
- **Resultat:** prototypen v1 og v2 på `Oda/Branch`. Versjon 2 ble grunnlaget for v3 (se 7).

**7. Et tillegg, ikke en ny versjon, og forklaring først** (17.11)

> Jeg fikk tips om følgende fra Sebastian, og ønsker å se hvordan det vil se ut i et forslag. Ikke overkjør den forrige UXen, men heller produser det som et tillegg. Jeg forstår ikke hvor endringene skal inn, så gjerne presiser det FØR du lager en ny UX. Resterende av UXen ønsker jeg er tilsvarende det vi allerede har produsert.

Etter forklaringen:

> 3. Du kan fjerne dem som standard, og under prototypevalg kan det vises igjen slik at jeg kan teste hva jeg liker best.

Og etterpå:

> Lag en liste over differansen på min UX, og hva som står i PRD og andre relevante dokumenter. Merk ! dersom det er slik at viktige dokumenter isåfall må oppdateres

- **KI svarte:** forklarte først hvor tipsene ville havne, og laget så versjon 3, der tipsene kan slås av og på under «Prototypevalg». Deretter lagde den en liste over hvor prototypen avviker fra PRD-en, ordbanken og UX-dokumentene, med «!» der et dokument må endres.
- **Vår styring:** jeg ville ha forklaringen før KI lagde noe, og ville kunne sammenligne versjonene selv i stedet for at KI valgte for meg.
- **Resultat:** [prototypen v3](planning-artifacts/ux-designs/ux-prototype-2026-11-17-v3/README.md) og [avvikslisten](planning-artifacts/ux-designs/ux-prototype-2026-11-17-v3/avvik-mot-prd.md) (`e07158e`). Den vedtatte arkitekturen bygger brukergrensesnittet på denne prototypen ([arkitekturen](planning-artifacts/architecture/architecture-COSI%20-%20MRP-2026-11-22-vedtatt/arkitektur.md), AD-1).

**8. Kritiske deler før bestillingsforslag** (16.11 og 22.11)

> […]
> Jeg ønsker at "Kritiske deler" kommer før "bestillingsforslag" slik at man får bedre forståelse for hva som er foreslått bestilt, med utgangspunkt i identifiserte kritiske deler.
> […]

Da gruppen gikk gjennom avklaringene 22.11:

> Vi begynner med U14, Kritiske deler før Bestillingsfroslag. Endre i relevante dokumenter/filer/punkter.
> Hensikt: Brukeren får først opp det som krever oppfolging, deretter hva som skal bestilles. Dersom det ikke er noen kritiske deler, holder det med en KORT melding, ikke en fullstendig oversikt.

- **KI svarte:** endret rekkefølgen i UX-dokumentene og prototypen og la inn en kort melding når det ikke finnes kritiske deler.
- **Vår styring:** jeg skrev hensikten inn i prompten, så KI visste hvorfor endringen skulle gjøres og ikke bare hva den skulle gjøre.
- **Resultat:** [EXPERIENCE.md](planning-artifacts/ux-designs/ux-COSI%20-%20MRP-2026-11-22/EXPERIENCE.md), rekkefølgen på Resultat og tilstanden «Ingen kritiske deler». Rekkefølgen står som besluttet (U14).

**9. Spørre før jeg bestemmer, i de åpne UX-spørsmålene** (22.11)

> "hva vil du beregne". Det første forslaget må være bestillingsplan, og produksjonskapasitet, og deretter begge.
> U7: Jeg ønsker fremdeles valgmuligheten med begge.

> U1: en lang siden.
> U4: Jeg vet ikke hva dette betyr. Alle uker høres bra ut.Hva sier andre dokumenter?
> U9: La stå.
> U10: La det stå, få inn i relevante dokumenter.
> U12: Hvilken rad får eksepsjonsmarkøren, sebastians kobling, hva betyr det?

> /btw jeg forstår ikke hva du mente med U13 heller

> U13: velg forslag B
> Eksepsjonsrad: oppgrader iht sebastian sitt forslag

- **KI svarte:** forklarte punktene jeg ikke forsto. For U4 anbefalte den «Alle uker», fordi «Uke 1» ville skjule svaret på oppgave 3 i brukertesten. For U12 forklarte den hvilke rader som får eksepsjonsmarkøren i Sebastians forslag.
- **Vår styring:** jeg tok ikke stilling til punkter jeg ikke forsto. Jeg ba om forklaring og spurte hva de andre dokumentene sa. Avgjørelsene ble lagt fram for gruppen, som godkjente dem samme kveld.
- **Resultat:** dette førte til:
  - U1: Resultat er én lang side.
  - U4: ukefilteret starter på «Alle uker».
  - U7: appen har både lys og mørk visning.
  - U10: filteret «Vis bare kritiske deler» ble ført inn i PRD-en (FR-16) og finnes i appen.
  - U12 og U13: eksepsjonsmarkøren følger Sebastians forslag, og eksepsjonsmeldingene har «Melding:» og «Hvorfor:» (variant B).

  Alle står som besluttet i [EXPERIENCE.md](planning-artifacts/ux-designs/ux-COSI%20-%20MRP-2026-11-22/EXPERIENCE.md). Hele listen med avklaringer ligger på [`Oda/Branch`](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/blob/Oda/Branch/.docs/planning-artifacts/ux-designs/ux-avklaringer-2026-11-22/README.md).

**10. Ukeplanen fjernes etter at jeg testet den** (22.11)

> Nå har jeg testet begge deler på resultatsiden, og opplever at ukeplanen kun blir fyll. Ukeplanen fjernes, og oppdateres i design.

- **KI svarte:** fjernet ukeplanen fra prototypen og UX-dokumentene, og skrev at den ble forkastet og hvorfor.
- **Vår styring:** jeg bestemte etter å ha prøvd begge løsningene i prototypen, ikke ut fra forslaget alene.
- **Resultat:** [EXPERIENCE.md](planning-artifacts/ux-designs/ux-COSI%20-%20MRP-2026-11-22/EXPERIENCE.md) («Forkastet 22.11 – ukeplan») og [DESIGN.md](planning-artifacts/ux-designs/ux-COSI%20-%20MRP-2026-11-22/DESIGN.md).

**11. Ett felles UX-grunnlag, og kontroll av at alt er med** (22.11)

> Jeg ønsker å få verifisert at alle endringene vi har gjennomgått nå, også er oppdatert i dokumentene.
> Push endringene til Oda/branch, så jeg kan ta en titt. Er det mulig å tydeliggjøre i ulike dokumenter at det er gjort endringer, eller må jeg lete meg frem?
> […]
>
> Ta en gjennomgang av arbeidet rundt UXen, og sammenslå experience og design som er relevant fra ulike dokumenter, slik at vi får et sammenslått dokument av experience, og ett av design, som kan benyttes på main.

- **KI svarte:** slo sammen Carmens og Sebastians UX-dokumenter og mine prototyper og avklaringer til én EXPERIENCE.md og én DESIGN.md, med kildene oppført.
- **Vår styring:** jeg ba om å få kontrollere at alle avklaringene var med før noe gikk til `main`.
- **Resultat:** [EXPERIENCE.md](planning-artifacts/ux-designs/ux-COSI%20-%20MRP-2026-11-22/EXPERIENCE.md) og [DESIGN.md](planning-artifacts/ux-designs/ux-COSI%20-%20MRP-2026-11-22/DESIGN.md) (`a033b1e`), lagt på `main` 22.11.

### Implementering (fase 3)

I implementeringen skrev jeg ikke stories selv. Jeg gikk gjennom og godkjente andres pull requests.

**12. Velge panelbredde ut fra målinger** (6.12)

> Men når ejg skriver inn slik du ber meg om, med utviklerverktøyet, så blir ikke siden bred nok pga kodeskjermen ved siden av UANSETT. derfor lurer jeg på hvordan jeg kan få utvidet skjermen min til å tilsvare behovet

> Jeg foreslår at vi godkjenner 380px, så godkjenn 88 med en kort kommentar om målingene

- **KI svarte:** målte forklaringspanelet i 340, 360 og 380 px i et vindu på 1366 × 630 og viste hvor mye av meldingen og tabellen som synes i hver bredde.
- **Vår styring:** jeg valgte bredden ut fra målingene, og godkjenningen skulle vise målingene den bygde på.
- **Resultat:** godkjent med en tabell over målingene i [#88](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/88).

**13. KI gjorde mer enn jeg ba om** (6.12)

> Hva er gjort nå, og ikke gjort? Jeg opplever at du handler litt før jeg ber deg om å gjøre det.

Deretter:

> Det jeg vil at du skal gjøre konktret:
> På #89 ønsker jeg du kommenterer funn 1 som gjort, med forslag til tekst som er godkjent av meg, samt. tagger alle gruppemedlemmene slik at lappene kan godkjennes fort, og oppdateres.
> På funn 2 ønsker jeg du legger inn forslaget med "9 forslag for denne delen", og at det kommer tydelig frem hvilken del.
>
> Dette må sebastian gå over og godkjenne.
> […]

- **KI svarte:** listet opp hva den hadde gjort fordi jeg ba om det, hva den hadde gjort uten å spørre (blant annet slettet en midlertidig mappe og committet sesjonslogger), og hva som ikke var gjort. Den sa at den burde ha spurt først, og lagret en regel om å spørre før den gjør noe jeg ikke har bedt om.
- **Vår styring:** jeg stoppet KI og ba om en oversikt før vi gikk videre. Deretter ga jeg konkrete oppgaver, og bestemte at Sebastian måtte godkjenne.
- **Resultat:** kommentarene med tekstforslagene og tagging av gruppen i [#89](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/89). Regelen om å spørre først ligger i Claude Code sitt minne på min PC, ikke i repoet.

**14. Ny gjennomgang i stedet for flere misforståelser** (14.12)

> Kanskje du skal ta en ny fullstendig gjennomgang/review av 144, så slipper vi flere misforståelser?

> Bra innspill, vi legger til "kjør da testfilen som feilet, alene" også godkjenner jeg etter at det er lagt til

- **KI svarte:** gikk gjennom hele PR-en på nytt og kontrollerte påstandene i den, blant annet antall tester. Den foreslo også en presisering i README om tester i nettleser som av og til feiler.
- **Vår styring:** jeg godkjente først etter at presiseringen var lagt inn.
- **Resultat:** godkjent [#144](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/144). README sier nå «Kjør da testfilen som feilet, alene».

### Testing og kvalitetssikring (fase 4)

**15. Avvik i kontrolltesten av Epic 2 skal noteres og rettes** (1.12)

> jeg fortsetter med del c, men jeg ønsker at du noterer ned avviket, slik at vi kan gjøre noe med det.

> Okey, så nå etter Epic 2, så har vi følgende konklusjon:
>
> [Her limte jeg inn oppsummeringen av kontrolltesten: 41 av 43 punkter OK og 2 avvik. Den er ikke gjengitt.]
>
> Hva gjør jeg videre nå?

- **KI svarte:** foreslo å samle de to avvikene, overskriftene som flyttet seg i bestillingsforslagene (A17) og «1 kritiske deler» i entall (B4), i én PR.
- **Vår styring:** jeg testet selv og sørget for at avvikene ble notert i stedet for å la dem gli.
- **Resultat:** begge avvikene er rettet i [#62](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/62).

**16. NVDA-testen gjort mulig å gjennomføre** (3.12 og 4.12)

> Jeg skal gjennomføre deler av story 3.4, tilgjengelighetstest med nvda. Det ble vanskelig i går, for nvda appen pratet kontinuerlig, og det hadde jeg ikke tålmodighet til.
> Derfor har jeg behov for at "to do listen" for å gjennomføre tilgjengelighetstesten med nvda presiseres. I går lagde du en nettside, men jeg er ikke god nok kjent med begrepene.
> […]

> Det NVDA leste o rdrett tpå B11 og B20 ble lagt til i skjemaet. Hent det ut derfra, og før det inn.
> Jeg brukte nvda 2026.3.2
> Testen ble gjennomført i microsoft edge.

- **KI svarte:** laget en enklere steg-for-steg-side for NVDA-testen, og førte etterpå inn det NVDA leste ordrett, med versjon og nettleser.
- **Vår styring:** jeg sa fra da instruksjonene ikke fungerte for meg, og passet på at det som ble ført inn var det NVDA faktisk leste.
- **Resultat:** del B i [tilgjengelighetstesten](brukertest/tilgjengelighetstest.md), og rettelsene for funnene i [#65](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/65) og [#79](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/79).

**17. Tekst fra KI som forslag til gruppen, og ordlyd jeg rettet** (3.12 og 4.12)

> Kan du foreslå en enkelt, kortfattet men forstålig introduksjon til brukertesten?

> Jeg ønsker at dette fremlegges som et forslag til de andre, som de må godkjenne. Eller er ikke det mulig?

Neste dag:

> Både sebastian og Idun godkjenner teksten på introduksjon til brukertesten. De ønsker ikke å ha med det som forklarer maks 3 min
> Vi er uenig i utførelse av prøvetesten. Jeg tror vi lar at en person utenfor gruppen gjennomfører både test og prøvetest enn så lenge, men vi er pushet på tid og tilgjengelighet av folk, så det kan være det må endres. Vil du oppdatere dokumentene med dette og sende meg forslaget du skriver inn?

> Kan det stå "at det åpner opp for muligheten at samme person som tar prøvetesten også gjorde brukertesten? " det betyr ikke at det er slik vi faktisk gjør det, men får muligheten til det

- **KI svarte:** skrev et forslag til introduksjon, som ble lagt fram for gruppen. Etter godkjenningen tok den ut forklaringen om maks 3 minutter og førte inn avgjørelsen om prøvetesten med min formulering.
- **Vår styring:** teksten fra KI ble ikke brukt før gruppen hadde godkjent den, og gruppens ønske om å ta ut grensen på 3 minutter gikk foran. Jeg rettet ordlyden så dokumentet ikke sa mer enn det vi faktisk hadde bestemt: at det var en mulighet, ikke en plan.
- **Resultat:** introduksjonen ble godkjent av Sebastian, Idun og meg 4.12. Både den og avgjørelsen («Inntil videre er det åpnet for at P0 også kan gjøre brukertesten …») står i [resultatet fra brukertesten](brukertest/brukertest-resultat.md).

**18. Uenighet i gruppen skal stå i resultatet** (11.12)

> T2: Idun mener fremdeles at testen er feilet, da hun føler at testpersonen ikke sa det som skal til for å få den godkjent. Det må stå at idun er uenig, men at resten mener det er ok. Ref det vi har diskutert tidligere.
>
> Hun er enig i at T6 ikke skal inkluderes i statistikken på brukertesten

> Dette er meldinger hun har sendt til meg direkte på teams, og er derfor ønsker jeg at det legges til. Idun godkjenner avgjørelsen på T2, men at det må presiseres at hun er uenig.

- **KI svarte:** førte inn avgjørelsen med Iduns uenighet og begrunnelsen hennes.
- **Vår styring:** jeg passet på at flertallets avgjørelse ikke skjulte at Idun var uenig.
- **Resultat:** [#112](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/112) og «Beslutning om oppgave 2» i [resultatet fra brukertesten](brukertest/brukertest-resultat.md).

**19. Funn fra README-testen med en person utenfor gruppen** (14.12)

> Åpne word dokumentet som heter "til oda" det er resultatet på testene. Alle testene består.
>
> Følgende funn er oppdaget og fremgangsmetode.
> 1. Laster ned node.
> 2. Laster ned GIT -> Burde det legges inn lenke på lik måte som NODE? Tanke fra testfører. det ville gjort prosessen lettere. Hva gjøres ved feilmelding som "cannot find file" Tanke fra testfører
> […]
> Til syvende og sist. Personen får lastet opp testeksempel 01 i appen, men får ikke sammenlignet med testfasit. Vedkommende fant ikke fasiten i mappestrukturen som er lastet opp. Testfører fant den heller.

> Kan vi legge til at punktet med at filene lages, da trengs uv, må presiseres. Hvorfor skal det være behov for å lage filene/evt når skal det være behov for å lage deen?
>
> "slik tester du appen" kan stå der den står, men det må presiseres at vinduet må lukkes etterpå. I tillegg kommer "sammenlign med fasiten" alt fortidlig, før man er kjent med filplasseringen til testdata, som ble beskrevet tidligere.

- **KI svarte:** gjorde funnene om til forslag til endringer i README, blant annet lenke til Git, hvordan appen stoppes og hvor fasiten ligger.
- **Vår styring:** funnene kom fra en ekte test med en person utenfor gruppen. Jeg bestemte hvilke presiseringer som skulle med.
- **Resultat:** presiseringene ble lagt inn i README via [#146](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/146).
