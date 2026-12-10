---
title: 'Story 3.1: Forklaringstekster'
type: 'feature'
created: '2026-11-30'
status: 'done'
baseline_commit: '6197040'
route: 'dispatch'
review_loop_iteration: 0
context:
  - '{project-root}/.docs/implementation-artifacts/epic-2-context.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Resultattabellen (2.7) viser tallene, men ikke hvordan de er regnet ut. `Utregning` (AD-8) har tallene bak hver del og uke, og eksepsjonene har melding og «Hvorfor:» (2.4), men ingen kode lager forklaringen av en celle eller en rad (FR-18). Forklaringspanelet (3.2) har dermed ingenting å vise.

**Approach:** Én ren funksjon i `tekster/nb.ts` som tar en `DelResultat`, en rad og en uke og gir en `Forklaring` med fire lag (UX-DR26): (1) svaret i én setning, (2) utregningen som steg med tallene satt inn i formlene fra PRD §4.2, (3) tallene som ga resultatet, hver med en henvisning til cellen sin, og (4) regelen i én setning. I tillegg en forklaring av selve raden (statisk tekst per radtype). Ingen UI i denne storyen, og ingen regning: tekstene bruker bare tallene i `Utregning` og seriene i `DelResultat` (AD-8, AD-9).

## Åpne valg som gruppen må ta før koden skrives

Disse er forslag fra meg. Ordlyden i eksemplene under er hentet fra EXPERIENCE.md › Forklaringspanel og epics.md, resten er mitt forslag og er ikke godkjent.

| # | Valg | Forslag |
|---|---|---|
| V1 | Hvor ligger funksjonen? AK-et sier `tekster/nb.ts`, men filen er alt 888 linjer, og en egen fil holder den håndterlig. | Ny fil `src/tekster/forklaring.ts` som er eneste sted med forklaringstekster, og som `nb.ts` ikke re-eksporterer, siden `forklaring.ts` selv importerer fra `nb.ts` (importsyklus). Den tomme `forklaringer` i `nb.ts` er fjernet. AD-9 holdes: all norsk tekst under `tekster/`. |
| V2 | Hvor bor typene `Forklaring` og `Henvisning`? `typer.ts` eies av koordinator (AD-3). | I `tekster/forklaring.ts`, siden de er et uttrykk for tekst og ikke kjerne. Ingen endring i `typer.ts`. |
| V3 | Hva er «henvisning»? | `{ varenummer, rad, uke }` til en celle i tabellen, eller `null` når tallet ikke kommer fra en celle (for eksempel lagerbeholdning fra malen). 3.2 gjør den om til en lenke som flytter valgt celle, og **må vise tallet som ren tekst, uten lenke, når henvisningen er `null`** (Carmen, 30.11). |
| V4 | Hvilke radtyper og celler får tekst for fremskyndet mottak (ukene t til u − 1 og mottaksuka u)? | Lag 1 for forventet lagerbeholdning og nettobehov i ukene t til u − 1, og for planlagte mottak i mottaksuka u. **Ordlyden er EXPERIENCE-teksten** («står i uke 4, men er regnet med fra uke 3 …»), med tillegget «Det forutsetter at leverandøren kan levere tidligere» (Carmen: aldri gi inntrykk av at en levering kommer i tide). Se «Spesielle tilfeller». |
| V5 | Brukes bestillingsregelen (fast partistørrelse, FR-26)? | Nei. Epic 6 er kuttet i v1, så lag 2 for planlagte ordremottak viser bare lot-for-lot. |
| V6 | Hvem godkjenner ordlyden? | Gruppen (Sebastian foreslo ordlyden i 2.3/2.4), og prøvetesten 5.12 kan endre den. |

## Eksporten som 3.2 bruker (avtalt med Carmen, som bygger 3.2)

Fra `src/tekster/forklaring.ts`. **Importer direkte derfra:** `nb.ts` re-eksporterer ikke funksjonene, siden `forklaring.ts` selv importerer `formaterTall` og `tabellforklaring` fra `nb.ts`, og en re-eksport ville gitt en importsyklus (endret ved byggingen, se endringsloggen).

```ts
export type Forklaringsrad = 'bruttobehov' | 'planlagteMottak' | 'forventetLagerbeholdning' | 'nettobehov' | 'planlagteOrdremottak' | 'planlagteOrdrefrigivelser'
export type Henvisning = { varenummer: string; rad: Forklaringsrad; uke: number }
export type Forklaring = {
  svar: string
  steg: string[]
  tall: { tekst: string; henvisning: Henvisning | null }[]
  regel: string
}
export function forklarCelle(del: DelResultat, rad: Forklaringsrad, uke: number, deler?: readonly DelResultat[]): Forklaring
export function forklarRad(rad: Forklaringsrad): { svar: string; regel: string }
```

`Forklaringsrad` har de samme seks verdiene som `RadId` i `ui/resultat/tabell-modell.ts`, så en `RadId` kan sendes rett inn. `tekster/` importerer ikke fra `ui/`. Er en `henvisning` `null`, vises tallet som ren tekst uten lenke.

## Boundaries & Constraints

**Always:**
- **Ren funksjon (AD-8, AD-9):** `forklarCelle(del, rad, uke, deler?): Forklaring` (signaturen står i eksportseksjonen) leser `del.utregning` (alle uker, siden et fremskyndet mottak i ukene t+1 til u − 1 bare står i uke t sin `Utregning`), seriene i `del` og `del.del` (ledetid, SS, lager, overordnede). Ingen import fra `domene/` utover typer. Ingen regning ut over å sette inn tall i tekst og å vise summer som allerede står i `Utregning` (for eksempel `frigivelse × antall` for hvert bidrag, som er et produkt av to tall i `bruttobehovFra`).
- **Fire lag (UX-DR26):** `Forklaring = { svar: string; steg: string[]; tall: { tekst: string; henvisning: Henvisning | null }[]; regel: string }`. Ett steg per linje, for eksempel «Disponibel beholdning = 80 + 0 − 100 = −20» og «Nettobehov = maks(0, 30 − (−20)) = 50».
- **Tall i teksten (UX-DR2):** `formaterTall` (hardt mellomrom som tusenskille, ekte minus) for alle tall. Bare appens egne ord bøyes (uke/uker). Beskrivelsen av delen settes inn som den står i Excel.
- **Eksepsjonene er allerede ferdige (2.4):** `eksepsjoner.melding(e)` gir typenavn, setning, melding og «Hvorfor:». 3.1 lager ikke egne eksepsjonstekster. Panelet (3.2) setter dem øverst.
- **Radforklaring:** `forklarRad(rad): { svar: string; regel: string }`, én statisk forklaring per radtype (FR-18: «hver rad har en kort forklaring på norsk av hvordan den er beregnet»).
- **Ordbanken:** nye fagord legges inn i `.docs/ordbank.md` (for eksempel «Forklaring», «Lag», «Henvisning») og `updated` settes.

**Matrisen: celleforklaring per radtype.** Alle tall kommer fra `Utregning` og seriene i `DelResultat`. Beskrivelsen av delen settes inn som den står i Excel, uten bøying (`50 Hjul`, `25 Rygg`, som 2.4). Bare appens egne ord bøyes (uke/uker).

| Rad | Lag 1: svaret | Lag 2: steg | Lag 3: tallene (henvisning) | Lag 4: regelen |
|---|---|---|---|---|
| Bruttobehov | «I uke 1 trengs det 100 Hjul.» Ferdigprodukt: «Prognostiserte behov (arket MPS) er 20 i uke 1.» | Under ferdigproduktet: ett steg per overordnet del («Kontorstol Basic: 20 × 5 = 100»), så summen. Ferdigprodukt: «Bruttobehov = prognostiserte behov = 20». | `bruttobehovFra`: én linje per overordnet del, henvisning til planlagte ordrefrigivelser for den delen i uken (FR-28: felles del har én linje per overordnet del). | «Bruttobehovet er frigivelsene til delene over, ganget med antall per enhet.» |
| Planlagte mottak | «I uke 4 kommer det 100 Gassfjær som allerede er bestilt.» | «Planlagte mottak = N (fra arket Planlagte mottak)». Radnummeret i Excel står bare når mottaket er fremskyndet, siden `Utregning` bare har `excelRad` i `fremskyndedeMottak`. | `fremskyndedeMottak` med Excel-rad. | «Mottak som er lagt inn i malen. Et mottak som dekker et behov tidligere, regnes med fra den uken.» |
| Forventet lagerbeholdning | «Lageret er 30 ved slutten av uke 1.» | **Cellenes egne tall (Sebastian, 30.11):** «Forventet lagerbeholdning = lager forrige uke + planlagte mottak − bruttobehov + planlagt ordremottak», for eksempel «= 80 + 0 − 100 + 50 = 30». Uke 1 bruker lagerbeholdningen fra malen. Uke 3 for Gassfjær i testeksempel 01: «= 30 + 0 − 30 + 0 = 0». Samme regnestykke som kjernen gjør, bare skrevet med tallene fra cellene. | Lager forrige uke (celle i uke − 1, `null` i uke 1), planlagte mottak, bruttobehov og planlagt ordremottak (alle celler i samme uke, alle med henvisning). Ingen «disponibel beholdning» her. | «Lager forrige uke + mottak − bruttobehov + nye ordremottak.» |
| Nettobehov | «I uke 1 mangler det 50 Hjul for å holde sikkerhetslageret på 30.» | «Disponibel beholdning = 80 + 0 − 100 = −20», så «Nettobehov = maks(0, 30 − (−20)) = 50». **Kjernens tall brukes her** (`beholdningForrigeUke`, `planlagteMottak`), se «Tall som avviker fra cellene». Steget deles også opp når tallet avviker fra cellene: «Disponibel beholdning = (0 + 100 regnet med fra uke 3) + 0 − 20 = 80» (Gassfjær uke 4). | Lagerbeholdning (uke 1: `null`), planlagte mottak, bruttobehov og SS. Tall som avviker fra cellen, skrives delt opp. | «Nettobehov = det som mangler for å holde sikkerhetslageret.» |
| Planlagte ordremottak | «I uke 1 må 50 Hjul komme.» | «Planlagt ordremottak = nettobehov = 50.» | Nettobehov i samme uke. | «Lot-for-lot: ordremottaket er lik nettobehovet.» Forfalt: «De 50 er regnet med i uke 1, men kommer tidligst i uke 2. Se eksepsjonen.» |
| Planlagte ordrefrigivelser | «Bestill 25 Rygg i uke 2, så de kommer i uke 3.» Produksjon: «Start produksjonen av …». | «Frigivelse i uke 2 = ordremottak i uke 3 = 25 (ledetid 1).» Uke 1 med forfalt: «175 = 50 forfalt (ordremottak i uke 1) + 125 (ordremottak i uke 2)». | Ordremottak i uken frigivelsen er for (henvisning). Den forfalte mengden henviser til ordremottaket i uka den gjelder. | «Ordren må frigis ledetiden før den skal komme.» |

**Tall som avviker fra cellene (Sebastian, 30.11).** Kjernens `beholdningForrigeUke` er forrige ukes celle *pluss* fremskyndede mottak som ikke er kommet (`utregning[uke − 2].fremskyndetIkkeKommet`). `Utregning.planlagteMottak` er uten mottak som alt er fremskyndet. Da skal tallet deles opp, så det ikke ser ut som om det avviker fra cellen det lenker til:
- **Lag 3 for nettobehov i ukene etter fremskyndingen:** «Lager forrige uke 0 + mottaket på 100 som er regnet med fra uke 3» og «Planlagte mottak 0 (mottaket på 100 er alt regnet med fra uke 3)». Eksempel: Gassfjær uke 4 i testeksempel 01, «Disponibel beholdning = 100 + 0 − 20 = 80», der cellen for forrige uke viser 0 og cellen for planlagte mottak viser 100.
- **Lag 2 for nettobehov i uka mottaket fremskyndes til:** steget skrives ut: «Disponibel beholdning = 30 + 0 − 30 = 0», «Med mottaket fra uke 4: 0 + 100 = 100», «Nettobehov = maks(0, 10 − 100) = 0». Flere mottak fremskyndes i rekkefølge, ett steg per mottak (300-028 i testeksempel 04: uke 3 og uke 5 i uke 2).

**Spesielle tilfeller** (EXPERIENCE.md › Forklaringspanel, med tillegg som er merket):
- **Planlagt ordremottak med forfalt frigivelse:** «De 50 er regnet med i uke 1, men kommer tidligst i uke 2. Se eksepsjonen.» «Tidligst i uke 2» er `tidligsteMottaksuke` i eksepsjonen fra 2.4 og brukes direkte.
- **Forventet lagerbeholdning i samme uke som en forfalt frigivelse:** teksten er `tabellforklaring` i `nb.ts` (2.4) for alle tre tilfeller («høyere», «lavere» og «samme», ut fra tabellverdien og disponibel beholdning), med «Se eksepsjonen.» etter. Teksten finnes dermed bare ett sted (Sebastian, 30.11). Tilfellet med «lavere» er 300-026 Låseskive uke 1 i testeksempel 04: mottaket fra uke 3 er fremskyndet, tabellen viser −30, disponibel beholdning er −10, og forfalt mengde er 10, så «kommer i tide» alene ville vært feil. `tabellforklaring` eksporteres fra `nb.ts` og gjenbrukes.
- **Fremskyndet mottak (ukene t til u − 1 og mottaksuka u).** Teksten følger EXPERIENCE-teksten, men siste ledd avhenger av tallene i uka (Sebastian, 30.11), siden «det trengs ingen ny bestilling» bare stemmer når nettobehovet i uka er 0. Malen: «Mottaket på {M} står i uke {u}, men er regnet med fra uke {t}. Derfor er forventet lagerbeholdning {X} i uke {w}{, under sikkerhetslageret på SS | , under 0}{, men det trengs ingen ny bestilling | , og det trengs likevel en bestilling på N}.» «Under …» står bare når X er lavere enn sikkerhetslageret, og står som «under 0» når SS er 0. Siste ledd er «men det trengs ingen ny bestilling» når nettobehovet i uka er 0, ellers «og det trengs likevel en bestilling på N» (N = nettobehovet). Eksempel (Gassfjær uke 3 i 01, SS 10): «Mottaket på 100 står i uke 4, men er regnet med fra uke 3. Derfor er forventet lagerbeholdning 0 i uke 3, under sikkerhetslageret på 10, men det trengs ingen ny bestilling.» Tre uker i testeksempel 04 har nettobehov > 0 og dekkes i testene: 300-026 Låseskive uke 1 (nettobehov 10, mottaket fremskyndet fra uke 3), Låseskive uke 2 (nettobehov 100, mottaket ennå ikke kommet) og 300-028 Hodestøtte uke 4 (nettobehov 30, mottaket fra uke 5 ennå ikke kommet). Låseskive og Hodestøtte har SS 0, så de får «under 0». Teksten brukes i lag 1 for forventet lagerbeholdning og nettobehov i ukene t til u − 1, og for planlagte mottak i mottaksuka u, og får tilleggssetningen **«Det forutsetter at leverandøren kan levere tidligere.»** (Carmen: aldri gi inntrykk av at en levering kommer i tide). Bare disse tre radene (lag 1) får teksten. Er flere mottak fremskyndet til samme uke (300-028 uke 2 i 04), har teksten én setning per mottak.
- **Forfalt frigivelse:** ordlyden sier «kommer tidligst i uke 2» og «forutsetter at de 50 kommer i tide», aldri at de kommer. Sjekkes mot Hjul uke 1 i testeksempel 01 (50 forfalt, ledetid 1).

**Never:**
- Ingen UI, panel, lenker eller fokus (3.2, 3.3).
- Ingen endring i `domene/`, `typer.ts`, worker eller `Resultat`.
- Ingen regning ut over å sette inn tall: ikke avrunding, og ingen summer kjernen ikke har. Unntaket er regnestykket for forventet lagerbeholdning over, som bare er kjernens regel skrevet med tallene fra cellene (Sebastian, 30.11), og at et produkt av to tall i `bruttobehovFra` (frigivelse × antall) vises.
- Ingen tekster for fast partistørrelse (Epic 6) eller Endringer (Epic 4).

## Tester (AD-16: gjennom den ekte kjeden)

- **Hjul, uke 1 i testeksempel 01:** lagerbeholdning 80, planlagte mottak 0, bruttobehov 100, disponibel −20, SS 30, nettobehov 50 (FR-18). Lag 1 og lag 2 for nettobehov er ordrett som i EXPERIENCE.md.
- **Alle seks radtyper** har både `forklarRad` og `forklarCelle` for alle ukene i testeksempel 01–05, uten unntak og uten tomme lag. Hver `henvisning` peker på en celle som finnes.
- **Forventet lagerbeholdning stemmer med cellen:** for alle deler og uker i testeksempel 01–05 gir regnestykket i lag 2 nøyaktig tallet i cellen, også med fremskynding (Sebastian kjørte dette 30.11).
- **Tallene i lag 2 og 3 stemmer med cellene de lenker til**, eller er delt opp som over. En test går gjennom alle celler i 01–05 og sjekker det for nettobehov.
- **Felles del:** forklaringen av bruttobehovet for skruesett M6 i testeksempel 02 viser bidraget fra både sete og rygg, én linje per overordnet del.
- **Ordlyden mot beregningsdataene:** for hvert fremskyndet mottak i testeksempel 01–05 står mengden, mottaksuka u og uka det er regnet med fra (t) i teksten, med ordene «står i uke» og «regnet med fra», og teksten sier aldri at leveringen skjer i uke t. For hver forfalt frigivelse står mengden og «tidligst». Siste ledd (ingen ny bestilling / bestilling på N) stemmer med nettobehovet i uka, også for de tre ukene i testeksempel 04 med nettobehov > 0, og «under 0» står når SS er 0. Testen leser tallene fra `Utregning` og eksepsjonene, ikke fra tekstene.
- **De spesielle tilfellene:** forfalt frigivelse (Hjul uke 1 i 01), fremskyndet mottak (Gassfjær i 01, 200-002 i 03), to mottak fremskyndet til samme uke (300-028 uke 2 i 04) og forfalt frigivelse med fremskyndet mottak i samme uke (300-026 uke 1 i 04).
- **Entall og tusenskille:** «1 uke» og «2 uker», «1 200», og ekte minus. Beskrivelsen bøyes ikke.
- **Stabil:** samme inndata gir samme tekst (FR-8). En test sjekker at ingen tekst inneholder `undefined`, `NaN` eller `null`.

(«Hvorfor:» for alle fem eksepsjonstypene testes i 2.4 og testes ikke på nytt her.)

</frozen-after-approval>

## Spec Change Log

| Dato | Endring | Av |
|---|---|---|
| 2026-11-30 | Utkast. Åpne valg V1–V6 venter på gruppen. | Claude (for Idun) |
| 2026-11-30 | Carmens kommentar: eksporten (`forklarCelle`, `forklarRad`, `Forklaring`, `Henvisning`) er festet i en egen seksjon, `null` i henvisning er presisert for 3.2, og ordlyden for fremskyndet mottak og forfalt frigivelse er rettet slik at den aldri sier at en levering kommer i tide. | Claude (for Idun) |
| 2026-11-30 | Odas kommentar: «rad X» bare for fremskyndede mottak, `Utregning` leses for alle uker, signaturen bruker `Forklaringsrad` begge steder, og linjetallet i V1 er 888. «Epic 6» står i `epics.md` (linje 1731) og beholdes. To av Odas rettelser er erstattet av Sebastians (se under): `henvisning: null` for disponibel beholdning og leddet «fremskyndede mottak som ikke er kommet». | Claude (for Idun) |
| 2026-11-30 | Sebastians kommentar. (1) Forventet lagerbeholdning bruker cellenes egne tall (forrige uke + mottak − bruttobehov + ordremottak), siden «disponibel beholdning» ga feil tall i uka et mottak fremskyndes til, og «Never» tillater det. (2) Tall i nettobehov som avviker fra cellene, deles opp, og steget i uka mottaket fremskyndes til skrives ut. (3) EXPERIENCE-teksten for fremskyndet mottak beholdes (med «Det forutsetter at leverandøren kan levere tidligere»), og avviket fra det forrige utkastet er markert. (4) Beskrivelsen bøyes ikke. (5) Testeksempel 04: 300-028 uke 2 og 300-026 uke 1 er tatt med, og forfalt-teksten gjenbruker `tabellforklaring`. (6) Ferdigproduktet bruker «Prognostiserte behov (arket MPS) er N i uke t». (7) Forfalt frigivelse viser hvor de andre 125 kommer fra, og den forfalte mengden lenker til ordremottaket i uka den gjelder. Småting: endringsloggen står utenfor den frosne blokken, og testen av «Hvorfor:» er fjernet (testes i 2.4). | Claude (for Idun) |
| 2026-11-30 | Sebastians andre kommentar. (1) Siste ledd i teksten for fremskyndet mottak avhenger av nettobehovet i uka («ingen ny bestilling» eller «en bestilling på N»), og «under 0» når SS er 0. Tre uker i testeksempel 04 er tatt med i testen. (2) Steget for nettobehov i mottaksuka deles opp. (3) Testen leter etter «står i uke» og «regnet med fra». (4) `tabellforklaring` brukes for alle tre tilfellene med forfalt, med «Se eksepsjonen.» etter. (5) Datoene i loggen er rettet til 30.11. | Claude (for Idun) |
| 2026-11-30 | Bygget. To avvik fra den avtalte eksporten, begge til Carmen: (1) `forklarCelle` har en fjerde, valgfri parameter `deler` (alle delene i `Resultat`), som bare brukes til å skrive beskrivelsen av de overordnede delene i bruttobehovet («Kontorstol Basic: 20 × 5 = 100»). Uten den står varenummeret. (2) Funksjonene importeres fra `tekster/forklaring.ts`, og `nb.ts` re-eksporterer ikke (importsyklus). `tabellforklaring` er eksportert fra `nb.ts`. Sebastians valgfrie forslag er tatt inn: «under 0» når lageret er negativt, ellers «under sikkerhetslageret på SS», og uke i «Derfor er forventet lagerbeholdning X i uke w» er uka cellen gjelder (for planlagte mottak i mottaksuka: uka mottaket er regnet med fra). Testen for entall (`1 uke`) er ikke skrevet, siden teksten ikke bøyer noen ord. | Claude (for Idun) |
| 2026-11-30 | Odas godkjenning av koden (småting): V1 og «Always» viser nå det som er bygget, den tomme `forklaringer` er fjernet fra `nb.ts`, forfalt i frigivelsen hentes fra kjernens `forfaltMengde` i stedet for å gjenta regelen, og lag 2 for nettobehov nevner alle ukene mottak er regnet med fra. «høyere enn −20» og stor forbokstav i delnavnet er ikke endret og tas med til prøvetesten 5.12. | Claude (for Idun) |
| 2026-12-07 | Status `done`: storyen er flettet til `main` (#53, 30.11). Tiltak T1 i retroen for Epic 4 (`epic-4-retro-2026-12-07.md`) | Claude (for Sebastian) |
