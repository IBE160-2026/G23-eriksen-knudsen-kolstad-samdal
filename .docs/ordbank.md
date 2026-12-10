---
title: COSI - MRP Ordbank
status: forslag
created: 2026-10-21
updated: 2026-12-03
---

# Ordbank: COSI - MRP

Felles begreper for brief, PRD, arkitektur, stories, Excel-mal, kode og app. Bruk begrepet i første kolonne. Ordene i «Ikke bruk» er synonymer som finnes i dokumentene i dag. Engelsk fagbegrep står i kursiv i parentes, så det er lett å slå opp i MRP-litteraturen. Bruk det norske begrepet i dokumenter og kode.

Forslaget bygger på Excel-malen for flernivå stykkliste (Sebastian, 2026-10-23) og på testdataene med fasit for testeksempel 01 og 02 (fasit for 02 kontrollert for hånd 2026-10-24). Punktene som var merket **[BESLUTNING]**, ble avgjort 2026-11-05 (se Merknader og `prds/prd-COSI - MRP-2026-10-19/beslutninger-2026-11-05.md`). Forkortelser og begreper om prosjektet og verktøyet er hentet fra ordboken til product brief (Sebastian, 2026-10-30), som er slått sammen inn her.

## Forkortelser

| Forkortelse | Står for | Forklaring |
|---|---|---|
| BMAD | – | Metoden og verktøysettet vi planlegger med: product brief → PRD → arkitektur → epics og stories. |
| BOM | Bill of Materials | Stykkliste. Se *Stykkliste*. |
| COSI - MRP | – | Navnet på verktøyet vi lager. Står også som ordmerke i toppfeltet. |
| CSP | Content Security Policy | Sikkerhetshode som sier hvor siden kan hente skript, stiler og filer fra og sende data til. Nettleseren stopper alt annet. Står i `vercel.json` (arkitektur AD-17). Lagt inn 23.11. |
| E2e | End-to-end | Test som kjører hele appen i en ekte nettleser (Playwright), fra opplasting til resultat. Kommandoen er `npm run test:e2e`. Lagt inn 23.11. |
| ERP | Enterprise Resource Planning | Stort, integrert forretningssystem som dekker blant annet økonomi, lager, innkjøp og produksjon. MRP er bare én del av et ERP-system. |
| H | Horisont | Se *Horisont*. |
| HSTS | HTTP Strict Transport Security | Sikkerhetshode som sier at nettleseren bare skal bruke HTTPS mot appen. Vercel sender det selv (arkitektur AD-17). Lagt inn 23.11. |
| IBE160 | – | Emnet ved Høgskolen i Molde som prosjektet er en del av. |
| L | Ledetid | Se *Ledetid*. |
| L4L | Lot-for-lot | Se *Lot-for-lot*. |
| MPS | Master Production Schedule | Hovedproduksjonsplan: hvor mange ferdigprodukter som skal være ferdige hver uke. Står bare i parentes første gang i et dokument: «Prognostiserte behov (MPS)». Se *Prognostiserte behov* og merknad 2. |
| MRP | Material Requirements Planning | Materialbehovsplanlegging: metode som ut fra prognostiserte behov, stykkliste, lagerbeholdning og ledetid beregner hva som må bestilles eller produseres, hvor mye og når. |
| MRP II | Manufacturing Resource Planning | Videreutvikling av MRP som også tar med kapasitet, økonomi og andre ressurser. Nevnt i tilbakemeldingen fra faglærer. |
| PRD | Product Requirements Document | Kravdokument som bygger på briefen og beskriver i detalj hva verktøyet skal gjøre. |
| SS | Sikkerhetslager (safety stock) | Se *Sikkerhetslager*. |
| UX | User Experience | Brukeropplevelse: hvordan appen ser ut og oppfører seg. UX-steget gir DESIGN.md (utseende) og EXPERIENCE.md (oppførsel). |
| v1 | Versjon 1 | Første versjon av verktøyet, det vi leverer i kurset. |
| Varenr. | Varenummer | Kort form som bare brukes i smale kolonneoverskrifter i appen. Ellers skrives *Varenummer*. |

## Inndata

| Begrep | Definisjon | Ikke bruk |
|---|---|---|
| Excel-mal | Den faste filen `COSI-MRP-mal.xlsx` som brukeren fyller ut og laster opp. Arkene som leses inn, er Stykkliste, MPS og Planlagte mottak. | fil, regneark (om malen) |
| Gammel mal | Den forrige Excel-malen, med arkene Produkt og Komponenter i stedet for Stykkliste. Appen kjenner den igjen og gir feilen «Arket Stykkliste mangler» med beskjed om å laste ned den nye malen (PRD FR-2, valideringskoden `GAMMEL_MAL`, Story 1.6). Lagt inn 24.11. | gammelt format, utdatert mal |
| Stykkliste (BOM, *multi-level BOM*) | Ferdigproduktet og alle delene det består av, én rad per del, ovenfra og ned. Flernivå (deler kan selv bestå av andre deler), med nivå 0, .1 og ..2 i v1. | – |
| Del | Én rad i stykklisten, uansett nivå og type. Samlebegrepet i dokumenter, kode og app (besluttet 2026-11-05, se merknad 1). | komponent (som samlebegrep), vare |
| Ferdigprodukt (*end item*) | Delen på nivå 0, med type Ferdigvare. Ett per fil. | produkt, Produkt A |
| Varenummer | Unik ID for en del, f.eks. 300-002 (varegruppe-løpenummer). Samme del har samme varenummer overalt i stykklisten. | Komponent-ID, komponent_id, K01 |
| Beskrivelse | Navnet på delen, f.eks. «Skruesett M6». | navn |
| Nivå | Hvor i stykklisten delen står: 0 = ferdigproduktet, .1 = hovedkomponent, ..2 = del under en hovedkomponent. | – |
| Delen over (overordnet del) | Nærmeste del på nivået over. En del på ..2 tilhører nærmeste .1 over seg. | forelder, parent |
| Underdel | En del som står rett under en annen del i stykklisten. | underkomponent, barn, child |
| Forekomst | Én rad for en del i stykklisten. En felles del har én forekomst for hvert sted den står. Underdelene under hver forekomst må være like, eller stå under bare én forekomst (FR-3). Lagt inn 26.11 (Story 1.8). | duplikat, kopi av delen |
| Sløyfe | At en del står under seg selv gjennom andre deler, for eksempel A under B og B under A. Beregningen går ovenfra og ned og har da ingen rekkefølge å regne i, så filen avvises (kode VARENUMMER_UNDER_SEG_SELV, samme som for en del rett under seg selv). Lagt inn 26.11 (Story 1.8). | syklus, løkke, sirkelreferanse |
| Felles del | En del som står flere steder i stykklisten, f.eks. skruer i både sete og rygg. Samme varenummer, beskrivelse og type hver gang. Lager, sikkerhetslager og ledetid står bare første gang, og delen beregnes én gang (PRD FR-28). | – |
| Antall (*quantity per*) | Hvor mange av delen som trengs per enhet av delen over. Heltall ≥ 1. Fylles ikke ut for nivå 0. | antall per ferdigprodukt, antall per A, antall per produkt |
| Type | Ferdigvare, Komponent (Kjøpes inn) eller Komponent (Produseres selv). Ferdigvare brukes bare på nivå 0. En del som kjøpes inn, kan ikke ha underkomponenter. «Komponent» brukes bare om typen (besluttet 2026-11-05, se merknad 1 og 5). | Delmontering, Råvare (som typer) |
| Prognostiserte behov | Antall ferdigprodukter per uke. Fylles ut i arket MPS i malen (arket beholder navnet, besluttet 2026-11-05). Brukes i malen og appen. I dokumenter skrives «Prognostiserte behov (MPS)» første gang (besluttet 2026-11-05, se merknad 2). I feilmeldinger og andre tekster i appen som viser til arket, skrives «Prognostiserte behov (arket MPS)» (besluttet 2026-11-14). | MPS (alene), prognose, produksjonsplan |
| Lagerbeholdning (*on-hand inventory*) | Antall på lager ved starten av uke 1. Fylles ut første gang varenummeret står. | startlager, lagerstatus |
| Sikkerhetslager (SS, *safety stock*) | Laveste forventede lagerbeholdning planen skal holde. Fylles ut første gang varenummeret står. | buffer |
| Ledetid (L, *lead time*) | Hele uker fra en ordre frigis til den mottas: innkjøpstid for deler som kjøpes inn, produksjonstid for deler som produseres selv. Heltall ≥ 1, 0 er lov for ferdigproduktet. | innkjøpstid (alene), leveringstid |
| Planlagt mottak (*scheduled receipt*) | Et mottak som allerede er bestilt hos leverandør, eller en produksjonsordre som allerede er startet, med varenummer, uke og antall. | registrert mottak, innkommende ordre |
| Grunnlagsdata | Alle inndataene beregningen bygger på: stykkliste, prognostiserte behov, lagerbeholdning, sikkerhetslager, ledetid og planlagte mottak. | – |

## Tid

| Begrep | Definisjon | Ikke bruk |
|---|---|---|
| Uke (t) | Én periode, nummerert 1 til H. | periode |
| Uke 1 | Første uke i horisonten. | planstart |
| Horisont (H, *planning horizon*) | Antall sammenhengende utfylte uker i Prognostiserte behov fra uke 1. 8–12. | planhorisont, planleggingshorisont |
| Hull | En uke som er tom i Prognostiserte behov, med en utfylt uke etter seg. Horisonten slutter før hullet, og hver utfylt uke etter det gir en valideringsfeil (PRD FR-3, koden `MPS_UKE_ETTER_HULL`, Story 1.9). Lagt inn 24.11. | tom uke (om feilen), mellomrom, gap |

## Beregning (per del og uke)

| Begrep | Definisjon | Ikke bruk |
|---|---|---|
| Nivå-for-nivå-beregning | Beregningen gjøres ovenfra og ned. Planlagte ordrefrigivelser for en del, ganget med antall, blir bruttobehov for underkomponentene. | eksplosjon (alene) |
| Bruttobehov (*gross requirements*) | Nivå 0: prognostiserte behov(t). Andre nivåer: summen av planlagt ordrefrigivelse(t) × antall for alle stedene delen står i stykklisten. | behov (alene) |
| Disponibel beholdning | Beholdning(t−1) + planlagte mottak(t) − bruttobehov(t), der beholdningen er forventet lagerbeholdning(t−1) pluss fremskyndede mottak som ennå ikke er kommet (PRD FR-6). | tilgjengelig, disponibel (alene) |
| Nettobehov (*net requirements*) | maks(0, SS − disponibel beholdning). | – |
| Netting (*netting*) | Beregningen for én del uke for uke: disponibel beholdning, fremskynding av planlagte mottak, nettobehov, planlagt ordremottak, forventet lagerbeholdning og planlagt ordrefrigivelse (PRD FR-6–FR-8). Finnes bare i `domene/netting.ts` (arkitektur AD-7). Lagt inn 26.11. | MRP-beregning (om én del), nettoberegning |
| Nettinginnstillinger | Innstillingene nettingen regner med. Standardinnstillingene gir bestillingsplanen. I v1 bare om planlagte mottak kan fremskyndes, som slås av når «Kanseller mottak» kontrolleres (PRD FR-29). Produksjonskapasitet og fast partistørrelse blir nye innstillinger (arkitektur AD-7). Lagt inn 26.11. | innstillinger (alene), parametere |
| Beregningsrekkefølge | Rekkefølgen delene beregnes i: stigende lavnivåkode, og ved likhet stykklisterekkefølge. En del beregnes alltid etter alle delene den står under (arkitektur AD-6). Resultattabellen viser likevel delene i stykklisterekkefølge (PRD FR-16). Lagt inn 26.11 (Story 2.2). | beregningsordre |
| Planlagt ordremottak (*planned order receipt*) | Mengden en foreslått ordre skal levere i uke t. Beregnet, ikke bestilt. | planlagt mottak (om beregnet mengde) |
| Planlagt ordrefrigivelse (*planned order release*) | Mengden som må bestilles eller settes i produksjon i uke t − L. | planlagt frigivelse, planlagt bestilling |
| Frigi | Å sende en ordre: bestille fra leverandør eller starte produksjon internt. | – |
| Offset | Tidsforskyvning bakover med ledetiden: en ordre som må være mottatt i uke 6 med ledetid 2, må frigis i uke 4. | – |
| Ledetid fra ferdigproduktet | For en del: den største summen av L langs en sti i stykklisten fra ferdigproduktet ned til og med delen. Brukes i «Ledetid overskrider horisont» (PRD FR-9). Ikke det samme som kumulativ ledetid, som regnes nedover fra delen. | ledetid fra toppen |
| Kumulativ ledetid (*cumulative lead time*) | Den lengste summen av ledetider langs en sti fra delen ned gjennom stykklisten: delens egen L pluss den største kumulative ledetiden blant underkomponentene. For en del uten underkomponenter er den lik L. Kilde: ASCM Dictionary, 18. utg., s. 47. | samlet ledetid, stablet ledetid, kritisk sti |
| Lavnivåkode (*low-level code*) | Det laveste nivået en del står på i stykklisten, regnet som lengste vei ned fra ferdigproduktet (i vanlige stykklister det største nivåtallet). Nettobehovet for delen beregnes først når alle bruttobehov ned til dette nivået er beregnet, så en felles del beregnes én gang. Kilde: ASCM Dictionary, 18. utg., s. 109. | laveste nivå (alene) |
| Omplanleggingsantakelse (*rescheduling assumption*) | MRP antar at et planlagt mottak kan fremskyndes lettere enn en ny ordre kan frigis og mottas. Planlagt ordremottak lages derfor først når alle planlagte mottak er brukt. Kilde: ASCM Dictionary, 18. utg., s. 164. Se research om MRP-regler (2026-11-02). | – |
| Omplanleggingshorisont (*rescheduling horizon*) | Grense for hvor langt fram i horisonten et planlagt mottak kan fremskyndes fra. Ikke med i v1, der et mottak kan fremskyndes fra hvilken som helst senere uke (PRD FR-6, §7.2). | – |
| Frysing (*time fence*) | En periode nærmest i tid der planen ikke endres automatisk. Ikke med i v1, fordi appen gjør én kjøring om gangen (PRD addendum). | – |
| Dempingsterskel (*dampener*) | En grense som hindrer eksepsjoner for små avvik, f.eks. et mottak som kommer bare litt tidlig. Ikke med i v1 (PRD addendum). | – |
| Nervøsitet i planen (*system nervousness*) | At planen endrer seg mye fra kjøring til kjøring på grunn av små endringer i inndataene. | – |
| Fremskyndet mottak | Et planlagt mottak som beregningen regner med fra en tidligere uke enn det er lagt inn i, fordi det trengs da. Regnes med én gang, fra uken det er fremskyndet til (PRD FR-6). | – |
| Forventet lagerbeholdning (*projected on-hand*) | Disponibel beholdning + planlagt ordremottak − fremskyndede mottak som ennå ikke er kommet. Det er lagerbeholdningen resultattabellen viser (PRD FR-7). | forventet lager, forventet beholdning, beregnet lager |
| Forfalt frigivelse | En planlagt ordrefrigivelse der t − L < 1. Den legges i uke 1 og blir bruttobehov i uke 1 for underkomponentene. | bestilling før planstart, uke 0 |
| Innkjøp og produksjonsordre | Arten til et bestillingsforslag. Innkjøp er en del som kjøpes inn (bestilles hos leverandøren), produksjonsordre er en del som produseres selv. Vises i kolonnen «Innkjøp eller produksjonsordre» i listen over bestillingsforslag (Story 2.11). | bestilling, produksjonsstart |
| Bestillingsforslag | Det brukeren handler på: del, frigivelsesuke og mengde. | – |
| Frigivelsesuke | Uken et bestillingsforslag må sendes til leverandøren eller settes i produksjon, altså uken med planlagt ordrefrigivelse (t − L). Varene kommer når ledetiden er gått. En forfalt frigivelse har frigivelsesuke 1 (PRD FR-17). Lagt inn 22.11. | bestillingsuke, ordreuke, startuke, leveringsuke |
| Forfalt mengde | Den delen av et bestillingsforslag i uke 1 som egentlig skulle vært frigitt før horisonten (se *Forfalt frigivelse*). Vises i appen som mengden «175» med knappen «50 forfalt» etter, og hjelpeteksten «Forfalt: skulle vært bestilt før uke 1.» | forsinket mengde |
| Bestillingsregel (*lot sizing rule*) | Regelen som gjør nettobehov om til planlagt ordremottak. | – |
| Lot-for-lot (L4L) | Planlagt ordremottak = nettobehov. | – |
| Fast partistørrelse (*fixed order quantity*) | Planlagt ordremottak rundes opp til et helt antall partier. Planlagt utvidelse. Kolonnen i malen og verdien Q heter «Partistørrelse». | partistørrelse (alene, om regelen) |

## Eksepsjoner

| Begrep | Definisjon | Ikke bruk |
|---|---|---|
| Eksepsjon (*exception message*) | En melding om avvik for en del, i en uke eller for hele delen. Brukes i dokumenter, kode og i teksten i appen (besluttet 2026-11-05, se merknad 3). | varsel, eksepsjonsmelding, exception |
| Bestilling forsinket | Forfalt frigivelse og disponibel beholdning < 0. Leveransen blir forsinket til kunden (ferdigproduktet) eller til produksjonen av delen over. | Bestilling forsinket – nytt bestillingsforslag |
| Bruk av sikkerhetslager | Forfalt frigivelse og 0 ≤ disponibel beholdning < SS. | Under sikkerhetslager |
| Mottak forsinket | Nettobehov > 0 og et planlagt mottak ligger i en senere uke. Mottaket regnes som fremskyndet til uken med nettobehovet, og det lages planlagt ordremottak bare for et eventuelt restbehov. Resultattabellen viser mottaket i uken det er lagt inn (PRD FR-6, FR-12, endret 2026-11-02). | – |
| Kanseller mottak | Et planlagt mottak som ikke trengs noe sted i horisonten: delen får ikke noe nettobehov fra mottaksuken til uke H når mottaket tas bort og ingen andre mottak fremskyndes (PRD FR-29, ny 2026-11-02). | Utsett mottak (ikke en egen eksepsjon) |
| Ledetid overskrider horisont | Ledetid fra ferdigproduktet ≥ H. Gjelder hele delen, uansett lager: planen er for kort til å vise behov som må bestilles nå (PRD FR-9, endret 2026-11-02). | Innkjøpstid overskrider horisont |
| Eksepsjonsmarkør | Symbolet og fargen som viser en eksepsjon i resultattabellen (PRD FR-15). Står i cellen eksepsjonen gjelder: Nettobehov for Bestilling forsinket, Bruk av sikkerhetslager og Mottak forsinket, Planlagte mottak for Kanseller mottak, og ved delens navn for Ledetid overskrider horisont. Godkjent av gruppen 22.11. | eksepsjonsrad, varsel, flagg |
| Kritisk del | En del med minst én eksepsjon. Markeres i resultattabellen, så brukeren raskt ser hvor det må handles. | kritisk komponent (se merknad 1), krever oppfølging (besluttet 22.11) |
| Avvik | At planen ikke går opp for en del, f.eks. at lageret går under sikkerhetslager eller at en bestilling kommer for sent. Avvik gir eksepsjoner. | – |
| Falsk positiv / falsk negativ | Feil i eksepsjonene: en eksepsjon uten avvik (falsk positiv), eller et avvik uten eksepsjon (falsk negativ). | – |

## Produksjonskapasitet

| Begrep | Definisjon | Ikke bruk |
|---|---|---|
| Produksjonskapasitet | Hvor mange hele ferdigprodukter som kan være ferdige innen en uke, ut fra ledig beholdning, planlagte mottak og ledetid, uavhengig av prognostiserte behov. Vises per uke fra lager og med planlagte mottak (PRD §4.9, FR-31–FR-32, fra Iduns utkast, med i v1 fra 2026-11-09). | lagerkapasitet, lagerbasert produksjonskapasitet |
| Ledig beholdning | Lagerbeholdning minus sikkerhetslager, men aldri under 0. Brukes bare i produksjonskapasiteten (PRD FR-31). | disponibel beholdning (om lager minus SS), tilgjengelig beholdning |
| Begrensende del | En del som ikke kan dekkes når behovet er ett ferdigprodukt mer enn produksjonskapasiteten i en uke, fordi lageret ikke strekker til eller på grunn av ledetiden (PRD FR-33). | begrensende materiale, knappeste materiale, flaskehals |

## App og test

| Begrep | Definisjon | Ikke bruk |
|---|---|---|
| Beregningsmotor | Delen av appen som gjør selve MRP-beregningen. Holdes adskilt fra Excel-lesing og visning, så den kan testes alene. | – |
| Datamodell | Hvordan dataene i appen er strukturert: hvilke typer data som finnes (del, stykklisterad, prognostiserte behov osv.) og hvordan de henger sammen. | – |
| Datatype | Hva slags verdi en celle skal inneholde, f.eks. heltall eller tekst. Excel-malen valideres for riktige datatyper. | – |
| Parse | Å lese og tolke en fil (her Excel-malen) så appen kan bruke dataene. | – |
| Validering | Kontrollen av at Excel-malen har riktig struktur, ingen tomme påkrevde celler og riktige datatyper før beregningen starter. Feil gir valideringsfeil. | – |
| Kontroll | Kolonnen i Stykkliste som viser hva som mangler eller ikke stemmer i hver rad, før opplasting. | – |
| Hjelpekolonne | En skjult kolonne til høyre i et ark i Excel-malen, med lister og formler som nedtrekkslistene og Kontroll bruker (kolonnene Z–AD i Stykkliste). Appen leser dem ikke (PRD FR-2, arkitektur AD-15). Lagt inn 24.11. | skjult kolonne, listekolonne |
| Kjøring | Én beregning fra én opplastet Excel-mal. | beregning (om hele kjøringen) |
| Worker | Den delen av appen (en Web Worker) som leser og kontrollerer Excel-filen, og senere beregner, i en egen tråd, så siden ikke fryser (arkitektur AD-12). Har ingen tilstand mellom kjøringer og ingen tilgang til DOM-en. Koden står i `src/worker/`. Lagt inn 25.11. | bakgrunnstråd |
| Kjøringsstyring | Den delen av appen (`app/kjoring.ts`) som starter worker-en, venter på svaret og gjør det om til en kjøring eller en feil. Én kjøring om gangen (AD-12). Kalles «styringen» i arkitekturen. Lagt inn 25.11. | – |
| Tidsgrense | Tiden worker-en har på seg til å svare: 30 sekunder. Utløper den, stopper styringen worker-en og gir uventet feil (AD-5). Lagt inn 25.11. | timeout |
| Uventet feil | En feil appen ikke har egen melding for, for eksempel at worker-en krasjer eller ikke svarer innen tidsgrensen (kode `UVENTET_FEIL`). Kari får en norsk melding uten tekniske detaljer, og ingenting lagres (AD-5, NFR-9). Ikke det samme som en filfeil eller en valideringsfeil, som skyldes filen. Lagt inn 25.11. | systemfeil, intern feil |
| Bestillingsplan | Valget under «Hva vil du beregne?» som gir MRP-beregningen: bestillingsforslag, kritiske deler, resultattabell og før/etter-sammenligning (PRD §4.2–4.6, FR-30). Det andre valget er produksjonskapasitet, og brukeren kan velge begge. Lagt inn 22.11. | MRP-plan, innkjøpsplan |
| Resultat | Siden som viser én kjøring: tallboksene, kritiske deler, bestillingsforslag, endringer, resultattabellen og produksjonskapasiteten når den er valgt. Menyvalget heter «Resultat». Godkjent av gruppen 22.11. | resultatside, oversikt, dashbord |
| Lagret kjøring | Den siste vellykkede kjøringen for et ferdigprodukt, som appen husker i nettleseren og sammenligner neste kjøring med (PRD FR-19–FR-21). Kjøringene står på siden «Lagrede kjøringer», der de kan slettes. Godkjent av gruppen 22.11. | historikk, arkiv, tidligere resultater |
| Valideringsfeil | En feil i filen som appen finner, og som stopper beregningen. Oppgir ark, rad og årsak. | feilmelding |
| Strukturfeil | En valideringsfeil i malens struktur: et ark som mangler, en kolonneoverskrift som mangler eller er feilstavet, eller en fil etter den gamle malen (PRD FR-2, kodene `ARK_MANGLER`, `OVERSKRIFT_MANGLER` og `GAMMEL_MAL`, Story 1.6). Vises først i feiloppsummeringen, under «Filen følger ikke malen», sammen med kontrollene som er hoppet over. Lagt inn 24.11. | malfeil, formatfeil |
| Verdifeil | En valideringsfeil i en verdi i et av arkene, for eksempel et antall som ikke er et heltall eller en uke utenfor horisonten (PRD FR-3). Vises i feiloppsummeringen etter strukturfeilene, gruppert per ark i malens rekkefølge, med Excel-raden eller uken. Lagt inn 26.11 (Story 1.12). | innholdsfeil, datafeil |
| Sammenslått feillinje | Én linje i feiloppsummeringen for like verdifeil (samme ark, kolonne og regel) på rader eller uker som følger rett etter hverandre, med intervall og antall: «Planlagte mottak, rad 4–53, Uke: må være et heltall (50 rader).» Feil som nevner varenummer eller andre rader, slås ikke sammen (UX-DR11). Lagt inn 26.11 (Story 1.12). | gruppert feil, samlefeil |
| Følgefeil | En valideringsfeil som bare kommer av en annen feil, for eksempel at ukene i Planlagte mottak er utenfor en horisont som selv er ugyldig. Appen gir ikke følgefeil: kontroller som avhenger av noe som mangler eller er ugyldig, hoppes over (PRD FR-2, Story 1.6 og 1.9). Lagt inn 24.11. | etterfølgende feil, avledet feil, konsekvensfeil |
| Filfeil | En feil i hele filen, så appen ikke kan lese den: ikke .xlsx, tom fil, skadet fil, ikke en Excel-fil eller passordbeskyttet (PRD FR-1, NFR-9, arkitektur AD-5). Gir én melding i opplastingssonen, ikke en liste over valideringsfeil. Koden står i `Filfeil` i `src/domene/typer.ts`. Lagt inn 24.11. | lesefeil, filvalideringsfeil |
| Resultattabell | MRP-tabellen per del og uke, med eksepsjonene markert. Én seksjon på resultatsiden. | MRP-tabell, resultatside (om tabellen), oversikt |
| Virtualisering | At en lang tabell eller liste bare tegner radene som synes i rulleområdet, pluss en buffer, så siden holder seg rask. Resten er fyllrader som holder høyden, og skjermleseren får antall og plass med `aria-rowcount` og `aria-rowindex`. Brukes i resultattabellen over 100 deler og i bestillingsforslagene over 200 forslag (NFR-5, UX-DR35, arkitektur kap. 12). Lagt inn 30.11 (GitHub #51). | windowing |
| Fyllrad | En tom rad uten innhold i en virtualisert tabell eller liste, som tar plassen til radene som ikke er tegnet, så rullefeltet er like langt som før. Skjult for skjermleseren. Lagt inn 30.11 (GitHub #51). | avstandsrad, plassholder |
| Målerad | En usynlig rad uten høyde under listen over bestillingsforslag, med de bredeste forslagene blant alle. Nettleseren tar den med når kolonnebreddene regnes ut, så kolonnene står stille når ukefilteret byttes eller listen rulles. Skjult for skjermleseren. Lagt inn 1.12 (avvik A17 i kontrolltesten av Epic 2). | størrelsesrad, sizer-rad |
| Utdrag | Det appen lagrer av en kjøring i nettleseren: ferdigproduktet, tidspunktet, delene, bestillingsforslagene og eksepsjonene, uten Excel-filen, resultattabellen og meldingene (AD-10, NFR-10). Neste opplasting for samme ferdigprodukt sammenlignes med det. Lagt inn 4.12 (Story 4.1). | lagret kjøring, øyeblikksbilde |
| Før/etter-sammenligning | Forskjellen i bestillingsforslag, eksepsjoner og deler (lagt til i eller fjernet fra stykklisten) mellom forrige og ny kjøring for samme ferdigprodukt. Appen husker siste kjøring per ferdigprodukt (PRD FR-19, besluttet 2026-11-05). | – |
| Endringsmerke | Etiketten på en linje i Endringer: **Nytt**, **Endret mengde** og **Fjernet** for bestillingsforslag, **Ny** og **Borte** for eksepsjoner, og **Ny** og **Fjernet** for deler, som i arket Sammenligning i fasit 03 (FR-20, FR-23, DESIGN.md › Endringsmerke). Fjernet og Borte er nøytrale og gjennomstreket. Lagt inn 4.12 (Story 4.3). | endringstype, status |
| Første kjøring | En kjøring for et ferdigprodukt som appen ikke har noen lagret kjøring for. Resultat viser da «Første kjøring for ‹beskrivelse›. Det finnes ingen tidligere kjøring å sammenligne med.» og ingen Endringer (UX-DR27). Lagt inn 4.12 (Story 4.3). | – |
| Testeksempel | Et utfylt datasett med fasit, i `testdata/` (01–05). | øvingseksempel (slettet, se merknad 4) |
| Fasit | Manuelt kontrollert forventet resultattabell og eksepsjonsliste for et testeksempel. | – |
| Fasittest | Automatisk test som kjører et testeksempel samme vei som appen (lesing, validering og beregning) og sammenligner tallene og bestillingsforslagene med fasiten, og fra Story 2.3 også eksepsjonene. Ordlyden sammenlignes ikke (arkitektur AD-16, PRD SM-1). Lagt inn 26.11 (Story 2.2). | fasitsjekk, regresjonstest (alene) |
| Valideringstilfelle | En fil i `testdata/validering/` med nøyaktig én kjent valideringsfeil, eller ingen feil for gyldige grenseverdier. | feilfil |
| Vercel | Tjenesten appen publiseres på, med en lenke som kan åpnes uten installasjon. Vercel leverer bare appens kode. Innlesing, validering, beregning og lagring av kjøringer skjer i brukerens nettleser (besluttet 2026-11-05). Står i PRD-addendumet, ikke i kravene: NFR-3 og NFR-4 beskriver atferden (endret 2026-11-13). | – |
| Introduksjonsside | Siden som vises første gang appen åpnes i en nettleser. Den forteller kort hva appen gjør, viser de tre stegene og har en knapp videre til startsiden. Menyvalget heter «Introduksjon». Ikke det samme som introduksjonen til brukertesten (PRD §8.1). Godkjent av gruppen 22.11. | forside, landingsside, velkomstside |
| Startside | Siden der brukeren laster ned malen og testeksempel 01, leser den korte veiledningen, velger hva som skal beregnes, og laster opp filen (PRD FR-27). Menyvalget heter «Ny kjøring». Åpnes direkte etter første besøk. Godkjent av gruppen 22.11. | hjemmeside, forside, opplastingsside |
| Tallboks | En av boksene øverst i resultatet med et stort tall, en tittel og en kort forklaring. Det er fire: kritiske deler, bestillingsforslag i uke 1, bestillingsforslag i alt og forslag med forfalt mengde, pluss en for Endringer når den vises. Et klikk går til seksjonen. Godkjent av gruppen 22.11. | sammendrag (er sammendraget av kritiske deler, FR-16), kort, dashbord |
| Seksjonsmeny | Raden med runde knapper i den faste linjen øverst i resultatet, én per seksjon. Et klikk går til seksjonen. Godkjent av gruppen 22.11. | faner, seksjonslenker |
| Appmeny | Menyen til venstre med Introduksjon, Ny kjøring, Resultat, Lagrede kjøringer og Veiledning, og knappen for lys og mørk visning. Fra de sammenslåtte UX-dokumentene. Godkjent av gruppen 22.11. | sidemeny, navigasjonsrad |
| Kjøringslinje | Den faste linjen øverst i resultatet med ferdigprodukt, horisont, fil, tidspunkt, lagringsstatus og knappene «Last opp ny fil» og «Eksporter til Excel». Seksjonsmenyen står nederst i den. Fra de sammenslåtte UX-dokumentene. Godkjent av gruppen 22.11. | toppfelt, statuslinje |
| Opplastingssone | Feltet på startsiden der brukeren drar inn Excel-filen eller trykker «Velg fil». Fra de sammenslåtte UX-dokumentene. Godkjent av gruppen 22.11. | slippsone, dropzone |
| Valgt-tone | Utseendet opplastingssonen får når en fil dras over den: svak petrolbakgrunn (`accent-soft`) og hel ramme i `accent` i stedet for stiplet (UX-DR8, DESIGN.md). Lagt inn 25.11 (Story 1.11). | hover-farge, aktiv sone |
| Filvalg | Filen som er valgt i opplastingssonen og vises med navnet. Nullstilles etter feil i hele filen, uventet feil og valideringsfeil, så samme fil kan velges på nytt (NFR-9). Lagt inn 25.11 (Story 1.11). | opplastet fil (før Beregn) |
| Sonemelding | Den ene meldingen i opplastingssonen: feil i hele filen, uventet feil, «Velg en fil først.» eller «Slipp bare én fil …». Står i sonen, ikke i en popup, og kunngjøres i statusregionen (UX-DR8, UX-DR12). Lagt inn 25.11 (Story 1.11). | toast, varsel, feilpopup |
| Feiloppsummering | Boksen øverst på startsiden som viser alle valideringsfeilene samlet, med ark, rad eller uke, felt og årsak (PRD FR-4). Fra de sammenslåtte UX-dokumentene. Godkjent av gruppen 22.11. | valideringsoppsummering, feilliste |
| Delens felt | Feltet til venstre i resultattabellen som spenner over de seks radene for en del, med nivå, varenummer, beskrivelse og type, og merket «Kritisk del». Fra de sammenslåtte UX-dokumentene. Godkjent av gruppen 22.11. | rygg, delens hode |
| Eksepsjonsmerke | Symbolet i eksepsjonsfargen med typenavnet og uken ved siden av, for eksempel «Bestilling forsinket · uke 1». Brukes i kritiske deler, endringslisten og forklaringspanelet. I tabellen står bare symbolet (eksepsjonsmarkøren). Fra de sammenslåtte UX-dokumentene. Godkjent av gruppen 22.11. | – |
| Forklaringspanel | Panelet ved siden av resultattabellen som forklarer hvordan et tall er regnet ut, og hvorfor en eksepsjon slo til (PRD FR-18). Åpnes ved klikk eller Enter og står til brukeren lukker det. Fra de sammenslåtte UX-dokumentene. Godkjent av gruppen 22.11. | popup, verktøytips, sidepanel |
| Forklaringslag | De fire delene av en forklaring av et tall: (1) svaret i én setning, (2) utregningen som steg med tallene satt inn, (3) tallene som ga resultatet, hver med en henvisning til cellen sin, og (4) regelen i én setning (UX-DR26, Story 3.1). | trinn (om lagene) |
| Forklaringsmål | Det forklaringspanelet forklarer: en celle (tallet), et radnavn (hvordan raden beregnes) eller delens felt (delens eksepsjoner). Settes ved klikk, Enter eller mellomrom og følger fokus mens panelet er åpent. Valgt celle er det samme som målet når målet er en celle (Story 3.2). | – |
| Ark | Forklaringspanelet når vinduet er smalere enn 1200 px: et panel nederst på skjermen på inntil 60 % av høyden, med skygge, som ikke skjuler cellen med fokus (UX-DR34, DESIGN.md › Layout, Story 3.2). Grensen 1200 px avviker fra 900 px i DESIGN.md og tas opp med gruppen. | bottom sheet, skuff |
| Kunngjøring | Det skjermleseren leser uten at fokus flyttes, fra statusregionen eller fra det lille elementet i forklaringspanelet (`aria-live="polite"`), som leser overskriften og første kort cirka 300 ms etter at målet har stoppet (EXPERIENCE.md › Accessibility Floor, Story 3.2). | varsel, toast |
| Henvisning | Pekeren fra et tall i en forklaring til cellen tallet kommer fra (del, rad og uke). Er tallet ikke fra en celle, for eksempel lagerbeholdningen fra malen, er henvisningen tom, og tallet vises uten lenke (Story 3.1). | lenke (om selve pekeren) |
| Ukefilter | Knappene over bestillingsforslagene der brukeren velger «Alle uker» eller én uke (PRD FR-17). Starter på «Alle uker». Fra de sammenslåtte UX-dokumentene. Godkjent av gruppen 22.11. | ukevelger, ukeplan |
| Statusmelding | En melding i kjøringslinjen som blir stående, for eksempel at kjøringen ikke er lagret (PRD NFR-10). Fra de sammenslåtte UX-dokumentene. Godkjent av gruppen 22.11. | toast, varsel |
| Statusregion | Det ene stedet på siden (`role="status"`) der skjermleseren får lest opp lasting, at kjøringen er ferdig, og statusmeldinger. Det finnes fra siden lastes og byttes aldri ut (arkitektur AD-13, UX-DR4). Lagt inn 24.11 (Story 1.3). | live-region, varslingsområde |
| Lesemodus | NVDA-modusen der skjermleseren selv styrer piltastene og leser siden som et dokument, linje for linje. Tab virker som vanlig. Brukt i tilgjengelighetstesten (Story 3.4). Lagt inn 3.12. | browse mode, bla-modus |
| Fokusmodus | NVDA-modusen der piltastene går til appen, slik at brukeren flytter mellom celler i resultattabellen. NVDA bytter selv til fokusmodus når fokus kommer inn i tabellen (Story 3.4). Lagt inn 3.12. | focus mode, skjemamodus |
| Talevisning | NVDA-vinduet som viser alt NVDA sier, som tekst, én linje per melding. Brukes til å skrive ned ordrett hva NVDA leste i testen (Story 3.4). Lagt inn 3.12. | speech viewer, taleviser |
| Feilgrense | Den delen av appen som fanger en uventet feil mens en side tegnes, og viser en norsk melding med lenke til Ny kjøring i stedet for en tom side. Appmenyen står, og brukeren kan fortsette uten å laste siden på nytt (arkitektur AD-5). Lagt inn 24.11 (Story 1.3). | error boundary, krasjside |
| Lokal lagring | Nettleserens lagring på brukerens maskin, der appen husker siste kjøring per ferdigprodukt. Den opplastede Excel-filen lagres ikke (PRD FR-19, NFR-10). Hvilken lagring i nettleseren som brukes, velges i arkitekturen. | – |
| Brukertest | Test der testpersoner løser de samme tre oppgavene i appen etter en kort introduksjon, hver for seg og uten veiledning. En oppgave er løst ved riktig svar innen 3 minutter. Holdes 7.–10. desember 2026 (PRD SM-3, §8.1). | brukstest, brukstesting, brukertesting |
| Prøvetest | En prøve av brukertesten med en person utenfor gruppen, for å se at introduksjonen og oppgavene fungerer. Teller ikke med i resultatet (PRD §8.1). | pilottest |
| Testperson | En person som deltar i brukertesten. Trenger ikke ha brukt appen før. 4–8 i alt, 1–2 per gruppemedlem (PRD §8.1). | testbruker |
| Testleder | Gruppemedlemmet som gjennomfører brukertesten med en testperson. Kan hjelpe med tekniske problemer, men ikke med oppgavene (PRD §8.1). | – |
| Oppgavelapp | Lappen med én av de tre oppgavene i brukertesten. Den skrives ut én per ark og ligger synlig hele oppgaven (`.docs/brukertest/brukertest-resultat.md`). Lagt inn 3.12. | oppgavekort |
| Rubrikk | Kravene et svar på oppgave 2 i brukertesten må dekke for å være løst: A, hva som er galt, og B, hva Kari bør gjøre. Vurderes av to gruppemedlemmer hver for seg. Lagt inn 3.12. | fasitrubrikk, vurderingsskjema |
| Notatskjema | Skjemaet som fylles ut per testperson: svar ordrett, vei, tid, hjelp og utfall per oppgave. Testpersonen har bare en kode (P0 for prøvetesten, T1–T8 i brukertesten). Lagt inn 3.12. | observasjonsskjema |
| Sikkerhetshode | Et HTTP-hode som ber nettleseren beskytte siden, for eksempel CSP, `X-Content-Type-Options` og `Referrer-Policy` i `vercel.json` (arkitektur AD-17). Lagt inn 23.11. | sikkerhetsheader |
| CSP-vakt | Den felles kontrollen i `e2e/csp-vakt.ts` som får hver e2e-test til å feile ved brudd på CSP-en, konsollfeil og unntak (arkitektur AD-17). Lagt inn 23.11. | – |
| Grensetilfelle (*edge case*) | Testtilfelle i ytterkanten av det normale, f.eks. behov i uke 1, eller ledetid lik eller lengre enn horisonten. | – |

## Brukergrensesnitt

Begreper fra UX-steget (`ux-designs/ux-COSI - MRP-2026-11-13/`, DESIGN.md og EXPERIENCE.md, 2026-11-13). Brukes i UX-dokumentene, stories og koden. Bare ordene som står i appen (f.eks. Bestillingsforslag, Kritiske deler, Resultattabell) vises for brukeren.

| Begrep | Definisjon | Ikke bruk |
|---|---|---|
| Startside | Siden før opplasting: kort veiledning, nedlasting av malen og testeksempel 01, opplasting og valget «Hva vil du beregne?» (PRD FR-27, FR-30). Valideringsfeil vises øverst her. | forside, landingsside |
| Resultatside | Hele siden etter en vellykket kjøring. Har seksjonene Bestillingsforslag, Endringer, Kritiske deler, Resultattabell og Produksjonskapasitet i den rekkefølgen (PRD §4.4). Appen har bare denne ene siden for resultatene. | forside, dashbord, oversikt, resultattabell (om hele siden) |
| Bestillingsplan | Resultatet av MRP-beregningen for ett ferdigprodukt: bestillingsforslag, kritiske deler og resultattabellen (PRD §4.2–4.6, FR-30). Et av valgene i radiogruppen, og overskriften (h1) på resultatsiden, f.eks. «Bestillingsplan for 100-002 Kontorstol Basic». | produksjonsplan (om bestillingsplanen) |
| Toppfelt | Det mørke feltet øverst med appnavnet, ferdigproduktet, horisonten og handlingene (Eksporter til Excel, Last opp ny fil, Slett lagret kjøring). Blir stående når brukeren blar. | header, banner |
| Navigasjonsrad | Raden under toppfeltet med ankerlenker til seksjonene på resultatsiden. Ser ut som navigasjon, men åpner ingen nye sider. | oppgavelinje, meny, faner |
| Statuslinje | En kort tekstlinje med status. På resultatsiden står den rett under sidens overskrift (h1) og viser nøkkeltall som lenker, f.eks. «12 bestillingsforslag · 4 kritiske deler trenger handling». På startsiden viser den «Leser fila …» og «Beregner …» etter Beregn. | nøkkeltallskort, KPI-kort |
| Brett | Den tonede flaten som rammer inn én seksjon med overskrift. Seksjonene skilles med toner, ikke streker (DESIGN.md). | panel (om seksjonen), boks |
| Kort | Den lyse flaten inne i et brett, der innholdet står. | rubrikk, flis |
| Stein | Den varme grunnflaten under brettene, den nederste av de tre lyse tonene stein, brett og kort (DESIGN.md, `background`). | – |
| Tint | En lys tone av en semantisk farge, brukt som flate bak tekst og ikon i samme farge, f.eks. eksepsjonstint (`exception-critical-soft`) bak en eksepsjonsmarkør eller et eksepsjonskort. | – |
| Slippsone | Feltet på startsiden der brukeren slipper Excel-fila eller velger den med knappen «Velg fil». | dropzone, opplastingsboks |
| Forklaringspanel | Panelet til høyre som åpnes ved klikk på en celle eller rad i Resultattabell og forklarer tallet (PRD FR-18). Skyver innholdet til side, dekker det ikke. | popup, tooltip, sidemeny, modal |
| Eksepsjonskort | Kortet øverst i forklaringspanelet når cellen har en eksepsjon: typenavnet, meldingen og «Hvorfor:». Står over de fire lagene. | – |
| Endringsliste | Innholdet i seksjonen Endringer: før/etter-sammenligningen som liste (PRD FR-20). Etikettene er som i fasit 03: Nytt, Endret mengde og Fjernet for bestillingsforslag, Ny og Borte for eksepsjoner, Ny og Fjernet for deler. | diff, endringslogg |
| Feiloppsummering | Lista øverst på startsiden med alle valideringsfeilene, gruppert per ark (PRD FR-2, FR-4). | feilside, feildialog |
| Ukefilter | Valget over Bestillingsforslag som viser bare én uke. Starter på Uke 1 når resultatsiden åpnes, og kan fjernes med «Vis alle uker» (PRD FR-17). | ukevisning |
| Eksepsjonsmarkør | Den lille pillen med ikon og antall i en celle i Resultattabell som har eksepsjon, eller i ryggen når eksepsjonen gjelder hele delen. Farge, ikon og tekst sammen, aldri farge alene. | varselikon, flagg |
| Eksepsjonsnivå | Hvor alvorlig en eksepsjonstype er: kritisk (Bestilling forsinket, Mottak forsinket) eller advarsel (Bruk av sikkerhetslager, Ledetid overskrider horisont, Kanseller mottak). Bare internt i tokener og kode (f.eks. `exception-warning`), aldri i teksten i appen eller i tilgjengelige navn. Der står typenavnet. | info, nøytral (om en eksepsjon) |
| Klartekstlinje | Linja under delen i kritiske deler-lista som sier i vanlige ord hva som er galt, f.eks. «Bestillingen skulle vært sendt før uke 1.» Følger ordretypen. | – |
| Ordliste | Forklaringene av begrepene i appen. Åpnes i forklaringspanelet ved klikk, aldri ved peking. | hjelp, glossar |
| Rygg | Kolonnene til venstre i Resultattabell med varenummer og beskrivelse, som binder de seks radene for én del sammen. Står fast ved sidescroll (PRD NFR-8). | – |
| Statusregion | Det usynlige området som leser opp statusmeldinger for skjermlesere (`role="status"`). Finnes fra sidelasting. | – |
| Ordretype | Kolonnen i Bestillingsforslag som sier om forslaget er Innkjøp eller Produksjonsordre. I fasitene heter kolonnen «Art». | art (i appen) |
| Radiogruppe | Valget «Hva vil du beregne?» på startsiden: Bestillingsplan, Produksjonskapasitet eller Begge (PRD FR-30). | nedtrekksliste (om dette valget) |
| Valgkort | Ett av de tre kortene i radiogruppen, med sirkel, etikett og én linje hjelpetekst. Hele kortet kan velges. | – |
| Statusmelding | En melding som blir stående på resultatsiden til den ikke gjelder lenger, f.eks. at kjøringen ikke er lagret (PRD NFR-10), at lagret kjøring er slettet, eller at eksporten feilet. Ikke det samme som statuslinja. | toast, popup, varsel |
| Bekreftelsesdialog | Den lille dialogen som spør før en handling som ikke kan angres, f.eks. Slett lagret kjøring. | popup, advarsel (om dialogen; «advarsel» er bare et internt eksepsjonsnivå, se *Eksepsjonsnivå*) |
| Kapasitetspanel | Seksjonen Produksjonskapasitet på resultatsiden, i eget brett med tydelig skille fra bestillingsplanen (PRD FR-32–FR-34). Brettet er invertert, og begrensende deler står i raden «Begrenset av» med ukene skrevet inn, f.eks. «Uke 4–8: 300-033 Ryggplate (lager)». | kapasitetsfane, produksjonsplan |
| Nøkkelskjerm | En tegnet skjerm i `mockups/` som viser en viktig flate i appen. Illustrerer DESIGN.md og EXPERIENCE.md; ved konflikt gjelder de to dokumentene. | mock, mockup (i løpende tekst), spine-dokument (om DESIGN.md og EXPERIENCE.md) |

## Prosjekt og omfang

| Begrep | Definisjon | Ikke bruk |
|---|---|---|
| Product brief | Kort dokument som beskriver problemet, brukerne, løsningen og omfanget. Første steg i BMAD-flyten, før PRD og arkitektur. | – |
| Addendum | Tilleggsdokument til briefen med detaljer som hører hjemme i senere dokumenter (arkitektur, implementeringsplan), f.eks. faseplanen. Ved avvik gjelder briefen. | – |
| Personavhengighet | At viktig kunnskap eller arbeid bare finnes hos én person, så bedriften blir sårbar når personen er borte. Problemet verktøyet skal løse. | – |
| Minstekrav for innlevering | Det som skal være ferdig og bestå SM-1, SM-2 og SM-4 ved innlevering: trinn 1–3 i PRD §7.1 (besluttet 2026-11-13). | MVP-grense, minstegrense |
| Kuttes først | Merking av funksjoner som kuttes først hvis tiden ikke strekker til: trinn 4 (produksjonskapasitet) og trinn 5 (fast partistørrelse) i PRD §7.1. Gruppen avgjør kuttet 30. november 2026. | – |
| Kuttmøte | Gruppemøtet 30. november 2026 der gruppen avgjør om trinn 4 og 5 i PRD §7.1 startes. Er trinn 1–3 ikke testet, startes de ikke (PRD §7.1). Lagt inn 30.11. | kuttbeslutningsmøte |
| Reserverekkefølge | Rekkefølgen Epic 4 bygges i hvis det ligger etter på sjekkpunktet 9.12. Det som kommer sist, kuttes først, og et kutt bryter minstekravet for innlevering (`epics.md` › Ny plan etter kuttmøtet 30.11). Lagt inn 30.11. | nødplan, fallback |
| Sprint change proposal | BMAD-dokumentet som beskriver en vesentlig endring i planen, konsekvensene for PRD, epics, arkitektur og UX, og forslag til endringer med før og etter (`bmad-correct-course`). Engelsk navn, som de andre BMAD-dokumentene. Lagt inn 30.11. | endringsforslag (om hele dokumentet) |
| Videreutvikling | Funksjonalitet som bevisst ikke er med i v1, men som verktøyet er designet for å kunne få senere. | – |
| Hva-om-scenario (*what-if*) | Alternativ versjon av planen der en forutsetning endres for å se konsekvensene. Sammenligning av flere scenarier side om side er videreutvikling. | – |

## Merknader

Besluttet av Sebastian 2026-11-05 (se `prds/prd-COSI - MRP-2026-10-19/beslutninger-2026-11-05.md`).

1. **Del eller komponent?** «Del» er samlebegrepet for alle rader i stykklisten, som i malen og testdataene. «Komponent» brukes bare om typen. «Kritisk komponent» blir «kritisk del».
2. **Prognostiserte behov eller MPS?** «Prognostiserte behov» i malen og appen. I dokumenter skrives «Prognostiserte behov (MPS)» første gang, så fagbegrepet er lett å kjenne igjen.
3. **Eksepsjon eller varsel?** «Eksepsjon» overalt, også i appen. Forklaringene i appen gjør begrepet forståelig.
4. **Øvingseksempelet** (3 komponenter, 4 uker) slettes. Det finnes bare på grenene til Carmen og Oda, ikke på `main`.
5. **Typelisten:** tre typer (Ferdigvare, Komponent (Kjøpes inn), Komponent (Produseres selv)), som i malen, PRD-en og testdataene. Delmontering og Råvare er ikke egne typer.

## Avvik mellom malen og PRD-en

Avvikene fra 2026-10-19 (enkeltnivå, Komponent-ID, innkjøpstid, antall per ferdigprodukt, 1–500 deler) ble rettet i PRD-en 2026-10-26. Disse gjelder per 2026-11-05 og rettes neste gang malen endres:

| Tema | PRD og ordbank | Malen |
|---|---|---|
| Arknavn | «Prognostiserte behov (MPS)» i teksten | Arket heter MPS. Besluttet å beholde (2026-11-05) |
| Arket Veien videre | «Eksepsjon», «del», fem eksepsjonstyper, ledetid fra ferdigproduktet (FR-9) | Bruker «varsel» og «komponent», lister fire eksepsjonstyper og den gamle regelen for Ledetid overskrider horisont |
| Eksempel i Veiledning | Testeksempel 01 er 100-002 Kontorstol Basic | Eksempelet er 100-001 Kontorstol Basic |
