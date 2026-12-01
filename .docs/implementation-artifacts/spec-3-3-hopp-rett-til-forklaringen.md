---
title: 'Story 3.3: Hopp rett til forklaringen'
type: 'feature'
created: '2026-12-01'
status: 'draft'
baseline_commit: '67d1c42'
route: 'dispatch'
review_loop_iteration: 0
context:
  - '{project-root}/.docs/implementation-artifacts/epic-2-context.md'
  - '{project-root}/.docs/implementation-artifacts/spec-3-2-forklaringspanelet.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Kari kan åpne forklaringspanelet fra en celle (3.2) og hoppe fra en kritisk del eller en «! forfalt»-knapp til cellen med eksepsjonen (2.10, 2.11), men de to henger ikke sammen. Et hopp åpner ikke panelet, så Kari må klikke en gang til for å lese hva som er galt. Står hun i en celle uten eksepsjon i en kritisk del, sier panelet ingenting om at delen har en eksepsjon. Og fra tabellen til panelet er det mange tabulatortrykk, uten en snarvei.

**Approach:** Koble hoppene til panelet og legg til to ting i det: (1) hopp fra kritiske deler og «! forfalt» åpner panelet på cellen hoppet lander i, med eksepsjonen øverst. (2) En linje øverst i panelet når cellen er i en kritisk del uten eksepsjon i seg selv («Hjul har 1 eksepsjon: Bestilling forsinket, uke 1 → Vis»), der «Vis» flytter valgt celle til eksepsjonens celle. (3) Lenken «Gå til forklaringen», som er neste tabulatorstopp etter tabellen når panelet er åpent, og som flytter fokus til panelets overskrift. Tab-rekkefølgen for hele siden følger EXPERIENCE.md, og testes. Dette bygger på 3.2 (PR #56): åpningen er samlet i `apne(mal)` i `Resultattabell.tsx`, som 3.3 kobler til `hoppTilDel`.

## Åpne valg som gruppen må ta før koden skrives

Dette er forslag fra meg. Ordlyden under er mitt forslag, bortsett fra eksemplene fra EXPERIENCE.md og epics.md. Prøvetesten 5.12 kan endre ordlyden.

| # | Valg | Forslag |
|---|---|---|
| V1 | **K2:** hvilken celle lander hoppet på når delen også har «Ledetid overskrider horisont»? I dag er det den første i sortert rekkefølge (hele delen først), altså delens felt med lilla kant. | Behold det, siden panelet for delens felt viser **alle** delens eksepsjoner øverst, så Kari ser Ledetid *og* de andre uansett. K2 gjelder da bare hvilken celle som får fokus og hvilken farge markeringen har. Alternativ: lande på den første eksepsjonen *med en celle* (Sebastian i #42 og #44). Gruppen avgjør. |
| V2 | Hopper «! N forfalt» til samme sted som linjen i kritiske deler? | Ja som i dag (tidligste eksepsjon). For en del med Ledetid i tillegg til en forfalt eksepsjon (300-022 i testeksempel 04) er den tidligste Ledetid, som ikke har en forfalt mengde. Alternativ (Sebastian, #44 punkt 8): «! forfalt» lander på eksepsjonen med det forfalte (`BESTILLING_FORSINKET` eller `BRUK_AV_SIKKERHETSLAGER`). Det krever `hoppTilDel(varenummer, kode?)`. Avgjøres sammen med V1. |
| V3 | Hvilke mål får linjen «Hjul har N eksepsjoner …»? | **Bare celler** (Carmen, 1.12), i en del som har eksepsjoner, når cellen selv ikke har noen. Ikke radnavn, ikke delens felt (som allerede viser alle) og ikke deler uten eksepsjoner. |
| V4 | Én «Vis» eller flere når delen har flere eksepsjoner? | Én «Vis»-knapp per eksepsjon. Navnet har samme tekstformat som markørene i tabellen («Bestilling forsinket, uke 1», `markornavn`) og **er unikt** (Carmen, 1.12). Et navn alene er ikke unikt når to eksepsjoner har samme type og uke (300-028 Hodestøtte i testeksempel 04 har to Mottak forsinket i uke 2), så det tilgjengelige navnet har setningen fra 2.4 med: «Vis Mottak forsinket, uke 2. Mottaket i uke 3 trengs allerede i uke 2.» Setningen står også synlig når to navn er like. Linjen innleder: «Hjul har 2 eksepsjoner:». |
| V5 | Hva gjør «Vis» for «hele delen» (Ledetid)? | Flytter målet til delens felt (som hoppet gjør). |
| V6 | Hvor står «Gå til forklaringen»? | **I DOM-en** rett etter tabellområdet og før panelet (neste tabulatorstopp etter tabellen, EXPERIENCE.md), bare når panelet er åpent. **Visuelt** øverst til venstre over tabellen når den har fokus, som DESIGN.md sier («hopplenke øverst til venstre over tabellen, vist som sekundærknapp bare ved fokus»). Det er en bevisst kombinasjon av EXPERIENCE.md (rekkefølgen) og DESIGN.md (plasseringen), og den er ikke et avvik fra noen av dem. Under 1200 px, når panelet er et ark nederst, må lenken ikke dekkes av arket eller kjøringslinjen (WCAG 2.4.11): ved fokus rulles siden så lenken står rett under kjøringslinjen og over arket. |
| V7 | Hvor virker Esc? | **Fra hele resultatsiden** mens panelet er åpent (Carmen, 1.12), og ikke bare i tabellen og panelet som i 3.2 (B12). Står fokus i tabellen, i panelet eller på «Gå til forklaringen», går fokus tilbake til relevant celle. Står fokus på en kontroll utenfor dem (filteret, en tallboks, en linje i kritiske deler), lukkes panelet uten at fokus flyttes. Uten åpent panel gjør Esc ingenting. |
| V8 | Hva skjer når panelet allerede er åpent og Kari hopper? | Målet byttes til cellen hoppet lander i (som i 3.2). Panelet blir stående åpent. |
| V9 | Hvem godkjenner ordlyden i linjen? | Gruppen, og prøvetesten 5.12 kan endre den. |

## Boundaries & Constraints

**Always:**
- **Hopp åpner panelet:** `hoppTilDel(varenummer)` åpner panelet på cellen hoppet lander i, via `apne(mal)` fra 3.2. Målet er `malFraPlass(hoppPlass(...))`. Fokus og markering av delen (2.10) er som før, og panelet tar ikke fokus fra tabellen (UX: fokus blir i tabellen mens panelet er åpent).
- **Panelet viser eksepsjonen øverst:** gjennom `eksepsjonerFor(mal, resultat.eksepsjoner)` fra 3.2 (alle eksepsjonene i cellen, ellers alle delens for delens felt).
- **Valgt celle ved hopp (O1, Carmen):** hopp til en **celle** oppdaterer `valgt` (cellen blir valgt, som når Kari klikker). Hopp til **delens felt** (Ledetid overskrider horisont) endrer ikke `valgt`: det forrige cellevalget står. Dette er hva `folgMal` i `Resultattabell.tsx` gjør i dag, og det testes.
- **Linjen i panelet (UX-DR26):** øverst, over lagene, for målene i V3. Teksten lages i `tekster/nb.ts` (AD-9) av beskrivelsen, antallet eksepsjoner og hver eksepsjons `eksepsjoner.melding(e).merke` (som 2.4 og 2.10, så tekstene ikke kan gli fra hverandre). «Vis» er en knapp (`lenkeknapp`) som flytter valgt celle og fokus til eksepsjonens celle gjennom tabulatorstoppet (`flyttFokus`/`folgHenvisning`, som henvisningene i 3.2), aldri rett til et DOM-element (virtualisering, PR #54).
- **«Gå til forklaringen»:** et `<a>` eller en knapp som bare vises ved fokus (`skjult-visuelt` til den får fokus), neste tabulatorstopp etter tabellen når panelet er åpent, og som flytter fokus til panelets overskrift (`<h3>` får `tabIndex={-1}`). Er panelet lukket, finnes den ikke.
- **Tab-rekkefølgen** er appmeny → kjøringslinje → seksjonsmeny → tallbokser → kritiske deler → bestillingsforslag → resultattabell → «Gå til forklaringen» → forklaringspanel (EXPERIENCE.md › Interaction Primitives, UX-DR33). Den testes.
- **Smale skjermer:** panelet er et ark nederst under 1200 px (D5 i 3.2). Et hopp som åpner arket, lar cellen med fokus og ukeoverskriften være synlige (`skalRulleTilMal` og `rullInnIBildet` fra 3.2).
- **Ingen peking åpner noe** (FR-18): hopp og «Vis» er aktivering, ikke peking.
- **Ordbanken:** nye fagord legges inn i `.docs/ordbank.md` og `updated` settes.

**Never:**
- Ingen endring i `tekster/forklaring.ts` (3.1), `domene/`, `typer.ts`, worker eller `Resultat`.
- Ingen ny tilstand ved siden av `mal` og `valgt` (AD-13). Filteret «Vis bare kritiske deler» endres aldri av panelet (G1 i 3.2).
- Ingen endring i hva et hopp gjør med fokus, markering og rulling (2.10), bortsett fra at panelet åpnes.
- Ingen automatisk åpning av panelet når siden åpnes eller ved peking.
- Ingen endring i `epics.md`, DESIGN.md eller EXPERIENCE.md uten at gruppen sier ja (D1 og D5 i 3.2 er tatt opp der).

## Rekkefølge og avhengigheter

3.3 bygger på 3.2 (PR #56), som igjen venter på #54 (virtualisering). Koden bygges først når #56 er flettet. Spec-en kan godkjennes før. Hoppene (2.10, 2.11) og tabulatorstoppet (2.9) er allerede i `main`.

## Tester (AD-16, AD-18: `test:e2e` kjøres, siden `ui/` endres)

**Enhet** (`tests/ui/` og `tests/tekster/`):
- Teksten for linjen: «Hjul har 1 eksepsjon: Bestilling forsinket, uke 1», og for flere: «Hodestøtte har 2 eksepsjoner:» med merkene fra `eksepsjoner.melding(e).merke`. «hele delen» for Ledetid. Entall og flertall av «eksepsjon». Tomt for en del uten eksepsjoner.
- Hvilke mål som får linjen (V3): celle og radnavn i en del med eksepsjoner, men ikke når cellen selv har en, og ikke for delens felt.
- HTML-en til panelet med linjen og «Vis»-knappene, gjennom den ekte kjeden for testeksempel 01 og 04.

**Playwright med `testeksempel-01.xlsx`** (i Chromium og Firefox):
- Å velge 300-003 Hjul i kritiske deler åpner panelet med overskriften «300-003 Hjul – Nettobehov, uke 1» og Bestilling forsinket øverst. Fokus står på cellen Nettobehov uke 1.
- Esc lukker panelet og setter fokus på cellen Nettobehov uke 1. Står fokus på en kontroll utenfor tabell og panel (filteret, en linje i kritiske deler), lukker Esc panelet uten å flytte fokus (V7). Esc uten åpent panel gjør ingenting.
- «! 50 forfalt» for Hjul åpner panelet på samme måte.
- Er panelet allerede åpent, bytter et hopp målet og lar panelet stå.
- Test fra 3.2 («et hopp med lukket panel lar panelet være lukket») **erstattes** av en test av det motsatte.
- Bruttobehov for Hjul i uke 3 (en celle uten eksepsjon i en kritisk del): linjen «Hjul har 1 eksepsjon: Bestilling forsinket, uke 1» med «Vis», og «Vis» flytter valgt celle og fokus til Nettobehov uke 1.
- 300-006 Stolfot (Ledetid, hele delen): linjen «Stolfot har 1 eksepsjon: Ledetid overskrider horisont, hele delen», og «Vis» flytter målet til delens felt.
- To eksepsjoner i samme del (testeksempel 04, 300-028 Hodestøtte): én «Vis» per eksepsjon.
- «Gå til forklaringen»: fra tabellen er neste Tab-stopp lenken (synlig ved fokus, ikke skjult bak sticky lag), og Enter flytter fokus til panelets overskrift. Er panelet lukket, finnes ikke lenken. Esc på lenken lukker panelet.
- **Tab-rekkefølgen** fra toppen av siden til panelet, i den rekkefølgen EXPERIENCE.md sier.
- **Valgt celle (O1):** hopp til en celle gjør den valgt, og hopp til delens felt (300-006 Stolfot) lar det forrige valget stå.
- **Unike navn (V4):** i alle deler med flere eksepsjoner i testeksempel 01 og 04 har hver «Vis» et eget tilgjengelig navn, også de to Mottak forsinket i uke 2 for 300-028.
- **«Gå til forklaringen» ved fokus (V6):** ved 1366 × 768, 1024 × 768 og 800 × 700 står lenken øverst til venstre over tabellen, er synlig og ikke dekket av kjøringslinjen eller arket.
- **Alle kritiske deler og alle forfalte bestillinger i testeksempel 01–05 (O3, Carmen):** for hver linje i kritiske deler og hver «! forfalt» åpnes panelet på riktig del (overskriften starter med varenummeret), eksepsjonen står først, og fokus står i delen. Det gjelder særlig 300-005 i testeksempel 02 og 300-022 i testeksempel 04.
- 800 og 1024 px: hoppet åpner arket, og cellen med fokus og ukeoverskriften er synlige.
- `ytelse-1000.xlsx` (virtualisert tabell): hopp til siste kritiske del åpner panelet og gir fokus og markering, og «Vis» for en del langt unna virker.
- `prefers-reduced-motion`: panelet åpnes uten å gli, og arket gjør det ikke til noe annet (D1 i 3.2).

## Spec Change Log

| Dato | Endring | Av |
|---|---|---|
| 2026-12-01 | Utkast. Åpne valg V1–V9 venter på gruppen. | Claude (for Idun) |

</frozen-after-approval>
| 2026-12-01 | Carmens gjennomgang: V3 er bare celler. V4 har unike navn med setningen fra 2.4 (to Mottak forsinket i samme uke ga ellers like navn). V6 er presisert: i DOM-en etter tabellen (EXPERIENCE.md), visuelt øverst til venstre over tabellen ved fokus (DESIGN.md), og rullet fri av kjøringslinjen og arket under 1200 px. V7 er Esc fra hele resultatsiden, med fokus beholdt utenfor tabell og panel. O1 (`valgt` ved hopp) og O3 (alle kritiske deler og forfalte bestillinger i 01–05) er tatt inn. V1, V2, V5, V8 og V9 er uendret. | Claude (for Idun) |
