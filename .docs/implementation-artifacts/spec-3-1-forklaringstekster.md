---
title: 'Story 3.1: Forklaringstekster'
type: 'feature'
created: '2026-11-30'
status: 'draft'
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
| V1 | Hvor ligger funksjonen? AK-et sier `tekster/nb.ts`, men filen er alt 888 linjer, og en egen fil holder den håndterlig. | Ny fil `src/tekster/forklaring.ts` som er eneste sted med forklaringstekster, og som `nb.ts` re-eksporterer som `forklaringer` (slik `nb.ts` har en tom `forklaringer` i dag). AD-9 holdes: all norsk tekst under `tekster/`. |
| V2 | Hvor bor typene `Forklaring` og `Henvisning`? `typer.ts` eies av koordinator (AD-3). | I `tekster/forklaring.ts`, siden de er et uttrykk for tekst og ikke kjerne. Ingen endring i `typer.ts`. |
| V3 | Hva er «henvisning»? | `{ varenummer, rad, uke }` til en celle i tabellen, eller `null` når tallet ikke kommer fra en celle (for eksempel lagerbeholdning fra malen). 3.2 gjør den om til en lenke som flytter valgt celle, og **må vise tallet som ren tekst, uten lenke, når henvisningen er `null`** (Carmen, 30.11). |
| V4 | Hvilke radtyper og celler får tekst for fremskyndet mottak (ukene t til u − 1 og mottaksuka u)? | Alle seks radene, i de ukene det gjelder. **Ordlyden er rettet 30.11 etter Carmens kommentar:** forklaringen skal aldri gi inntrykk av at en planlagt levering kommer i tide. Den sier at mottaket er *regnet med* fra uke t, og at det etter planen kommer først i uke u, se «Spesielle tilfeller». |
| V5 | Brukes bestillingsregelen (fast partistørrelse, FR-26)? | Nei. Epic 6 er kuttet i v1, så lag 2 for planlagte ordremottak viser bare lot-for-lot. |
| V6 | Hvem godkjenner ordlyden? | Gruppen (Sebastian foreslo ordlyden i 2.3/2.4), og prøvetesten 5.12 kan endre den. |

## Eksporten som 3.2 bruker (avtalt med Carmen, som bygger 3.2)

Fra `src/tekster/forklaring.ts`, og re-eksportert fra `src/tekster/nb.ts` med samme navn:

```ts
export type Forklaringsrad = 'bruttobehov' | 'planlagteMottak' | 'forventetLagerbeholdning' | 'nettobehov' | 'planlagteOrdremottak' | 'planlagteOrdrefrigivelser'
export type Henvisning = { varenummer: string; rad: Forklaringsrad; uke: number }
export type Forklaring = {
  svar: string
  steg: string[]
  tall: { tekst: string; henvisning: Henvisning | null }[]
  regel: string
}
export function forklarCelle(del: DelResultat, rad: Forklaringsrad, uke: number): Forklaring
export function forklarRad(rad: Forklaringsrad): { svar: string; regel: string }
```

`Forklaringsrad` har de samme seks verdiene som `RadId` i `ui/resultat/tabell-modell.ts`, så en `RadId` kan sendes rett inn. `tekster/` importerer ikke fra `ui/`. Er en `henvisning` `null`, vises tallet som ren tekst uten lenke.

## Boundaries & Constraints

**Always:**
- **Ren funksjon (AD-8, AD-9):** `forklarCelle(del: DelResultat, rad: Forklaringsrad, uke: number): Forklaring` leser `del.utregning` (alle uker, siden et fremskyndet mottak i ukene t+1 til u − 1 bare står i uke t sin `Utregning`), seriene i `del` og `del.del` (ledetid, SS, lager, overordnede). Ingen import fra `domene/` utover typer. Ingen regning ut over å sette inn tall i tekst og å vise summer som allerede står i `Utregning` (for eksempel `frigivelse × antall` for hvert bidrag, som er et produkt av to tall i `bruttobehovFra`).
- **Fire lag (UX-DR26):** `Forklaring = { svar: string; steg: string[]; tall: { tekst: string; henvisning: Henvisning | null }[]; regel: string }`. Ett steg per linje, for eksempel «Disponibel beholdning = 80 + 0 − 100 = −20» og «Nettobehov = maks(0, 30 − (−20)) = 50».
- **Tall i teksten (UX-DR2):** `formaterTall` (hardt mellomrom som tusenskille, ekte minus) for alle tall. Entall og flertall der det trengs.
- **Eksepsjonene er allerede ferdige (2.4):** `eksepsjoner.melding(e)` gir typenavn, setning, melding og «Hvorfor:». 3.1 lager ikke egne eksepsjonstekster, men en test viser at alle fem typene har «Hvorfor:» som panelet (3.2) kan sette øverst.
- **Radforklaring:** `forklarRad(rad): { svar: string; regel: string }`, én statisk forklaring per radtype (FR-18: «hver rad har en kort forklaring på norsk av hvordan den er beregnet»).
- **Ordbanken:** nye fagord legges inn i `.docs/ordbank.md` (for eksempel «Forklaring», «Lag», «Henvisning») og `updated` settes.

**Matrisen: celleforklaring per radtype** (alle tall fra `Utregning` u og seriene)

| Rad | Lag 1: svaret | Lag 2: steg | Lag 3: tallene (henvisning) | Lag 4: regelen |
|---|---|---|---|---|
| Bruttobehov | «I uke 1 trengs det 100 hjul.» Ferdigprodukt: «Kunden ber om N i uke t.» | Under ferdigproduktet: ett steg per overordnet del («Kontorstol Basic: 20 × 5 = 100»), så summen. Ferdigprodukt: «Bruttobehov = prognostiserte behov = N». | `bruttobehovFra`: én linje per overordnet del, henvisning til planlagte ordrefrigivelser for den delen i uken (FR-28: felles del har én linje per overordnet del). | «Bruttobehovet er frigivelsene til delene over, ganget med antall per enhet.» |
| Planlagte mottak | «I uke 4 kommer det 100 gassfjær som allerede er bestilt.» | «Planlagte mottak = N (fra arket Planlagte mottak)». Radnummeret i Excel står bare når mottaket er fremskyndet, siden `Utregning` bare har `excelRad` i `fremskyndedeMottak`. Er mottaket fremskyndet: «Mottaket i uke 4 er regnet med fra uke 3.» | `fremskyndedeMottak` med Excel-rad. | «Mottak som er lagt inn i malen. Et mottak som dekker et behov tidligere, regnes med fra den uken.» |
| Forventet lagerbeholdning | «Lageret er 30 ved slutten av uke 1.» | «Disponibel beholdning = 80 + 0 − 100 = −20», så «Forventet lagerbeholdning = disponibel beholdning −20 + planlagt ordremottak 50 − fremskyndede mottak som ikke er kommet 0 = 30». Leddet «fremskyndede mottak som ikke er kommet» står alltid med ord, også når det er 0. | Disponibel beholdning (`henvisning: null`, siden den ikke er en rad i tabellen), planlagte ordremottak, beholdning forrige uke (henvisning til uke − 1). | «Lager forrige uke + mottak − bruttobehov + nye ordremottak.» |
| Nettobehov | «I uke 1 mangler det 50 hjul for å holde sikkerhetslageret på 30.» | «Disponibel beholdning = 80 + 0 − 100 = −20», så «Nettobehov = maks(0, 30 − (−20)) = 50». Med fremskynding: «… før og etter fremskynding». | Lagerbeholdning (80), planlagte mottak (0), bruttobehov (100), SS (30). Bruttobehov og planlagte mottak har henvisning. | «Nettobehov = det som mangler for å holde sikkerhetslageret.» |
| Planlagte ordremottak | «I uke 1 må 50 hjul komme.» | «Planlagt ordremottak = nettobehov = 50.» | Nettobehov i samme uke. | «Lot-for-lot: ordremottaket er lik nettobehovet.» Forfalt: «De 50 er regnet med i uke 1, men kommer tidligst i uke 2. Se eksepsjonen.» |
| Planlagte ordrefrigivelser | «Bestill 25 rygger i uke 2, så de kommer i uke 3.» Produksjon: «Start produksjonen av …». | «Frigivelse i uke 2 = ordremottak i uke 3 = 25 (ledetid 1).» Uke 1 med forfalt: «175 = 50 forfalt + 125». | Ordremottak i uken frigivelsen er for (henvisning), forfalt mengde. | «Ordren må frigis ledetiden før den skal komme.» |

**Spesielle tilfeller** (EXPERIENCE.md › Forklaringspanel):
- Planlagt ordremottak med forfalt frigivelse: «De 50 er regnet med i uke 1, men kommer tidligst i uke 2. Se eksepsjonen.»
- Forventet lagerbeholdning i samme uke som en forfalt frigivelse: «Tabellen viser 30 fordi den regner med at de 50 som skulle vært bestilt før uke 1, kommer i tide. Uten dem blir lageret −20 i uke 1. Se eksepsjonen.»
- Fremskyndet mottak (ukene t til u − 1 og mottaksuka u). Ordlyden sier aldri at mottaket *kommer* i uke t, bare at det er *regnet med* fra uke t, og at det etter planen kommer i uke u. I ukene t til u − 1: «Mottaket på 100 er regnet med fra uke 3, men kommer etter planen først i uke 4. Det forutsetter at leverandøren kan levere tidligere. Se eksepsjonen.» I mottaksuka u: «Mottaket på 100 er alt regnet med fra uke 3 og telles ikke på nytt her. Det kommer etter planen i uke 4.»
- Forfalt frigivelse: ordlyden sier «kommer tidligst i uke 2» og «forutsetter at de 50 kommer i tide», aldri at de kommer. Sjekkes mot Hjul uke 1 i testeksempel 01 (50 forfalt, ledetid 1).

**Never:**
- Ingen UI, panel, lenker eller fokus (3.2, 3.3).
- Ingen endring i `domene/`, `typer.ts`, worker eller `Resultat`.
- Ingen regning i teksten: ikke avrunding, summer ut over det `Utregning` har, eller formler som kjernen ikke har brukt.
- Ingen tekster for fast partistørrelse (Epic 6) eller Endringer (Epic 4).

## Tester (AD-16: gjennom den ekte kjeden)

- **Hjul, uke 1 i testeksempel 01:** lagerbeholdning 80, planlagte mottak 0, bruttobehov 100, disponibel −20, SS 30, nettobehov 50 (FR-18). Lag 1 og lag 2 for nettobehov er ordrett som i EXPERIENCE.md.
- **Alle seks radtyper** har både `forklarRad` og `forklarCelle` for alle ukene i testeksempel 01–05, uten unntak og uten tomme lag. Hver `henvisning` peker på en celle som finnes.
- **Alle fem eksepsjonstyper** har «Hvorfor:» (fra 2.4), og en test sjekker det mot eksepsjonene i testeksempel 01–05.
- **Felles del:** forklaringen av bruttobehovet for skruesett M6 i testeksempel 02 viser bidraget fra både sete og rygg, én linje per overordnet del.
- **Ordlyden mot beregningsdataene:** for hvert fremskyndet mottak og hver forfalt frigivelse i testeksempel 01–05 står mottaksuka, uka det er regnet med fra, mengden og «tidligst» i teksten, og teksten sier aldri at leveringen skjer i uke t. Testen leser tallene fra `Utregning` og eksepsjonene, ikke fra tekstene.
- **De spesielle tilfellene:** forfalt frigivelse (Hjul uke 1 i 01), fremskyndet mottak (Gassfjær i 01, 200-002 i 03 og 300-028 i 04), og et fremskyndet mottak over flere uker.
- **Entall og tusenskille:** «1 hjul» og «1 200», og ekte minus.
- **Stabil:** samme inndata gir samme tekst (FR-8). En test sjekker at ingen tekst inneholder `undefined`, `NaN` eller `null`.

## Spec Change Log

| Dato | Endring | Av |
|---|---|---|
| 2026-11-30 | Utkast. Åpne valg V1–V6 venter på gruppen. | Claude (for Idun) |
| 2026-12-01 | Odas kommentar: «rad X» bare for fremskyndede mottak, `Utregning` leses for alle uker, `henvisning: null` for disponibel beholdning, leddet «fremskyndede mottak som ikke er kommet» står med ord, og signaturen bruker `Forklaringsrad` begge steder. Linjetallet i V1 er rettet til 888. «Epic 6» står i `epics.md` (linje 1731) og beholdes. | Claude (for Idun) |
| 2026-11-30 | Carmens kommentar: eksporten (`forklarCelle`, `forklarRad`, `Forklaring`, `Henvisning`) er festet i en egen seksjon, `null` i henvisning er presisert for 3.2, og ordlyden for fremskyndet mottak og forfalt frigivelse er rettet slik at den aldri sier at en levering kommer i tide. | Claude (for Idun) |

</frozen-after-approval>
