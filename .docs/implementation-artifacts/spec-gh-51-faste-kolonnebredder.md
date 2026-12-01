---
title: 'GitHub #51: faste ukekolonner i den virtualiserte resultattabellen'
type: 'bugfix'
created: '2026-12-01'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Carmen fant en regresjon i PR #54. Når tabellen er virtualisert og man ruller, endrer ukekolonnene bredde (60–92 px). Det skjer fordi auto-tabelloppsettet bare måler delene som er tegnet. Etter PageUp kan cellen med fokus derfor bli delvis skjult utenfor høyre kant (2 av 40 forsøk i Chromium og Firefox, aldri på `main`). Det bryter kravet om at cellen med fokus alltid er synlig (WCAG 2.4.11).

**Approach:** Når tabellen er virtualisert, får hver ukeoverskrift en `min-width`. Den regnes ut fra dataene til *alle* synlige deler, ikke bare de tegnede: lengste tall i uka i `ch` pluss plass til flest markører i én celle i uka. Da er kolonnebreddene de samme uansett hvilke deler som er tegnet. Under grensen på 100 deler er tabellen uendret. I tillegg skal linjen i arkitektur kap. 12 få «Godkjent av gruppen 30.11.2026» (Oda, Idun, Carmen og Sebastian har sagt ja), og ulempen der skal også gjelde listen over bestillingsforslag over 200 forslag, slik Carmen ba om. Sebastian har gitt Oda lov til å rette og pushe på branchen hans.

</frozen-after-approval>

## Implementation Notes

- Årsak: auto-tabelloppsettet gjør hver ukekolonne like bred som det bredeste innholdet i radene som er tegnet. Når vinduet flytter seg etter `rullInnIBildet`, tegnes andre deler og breddene endres. Cellen som allerede er rullet inn i bildet, flytter seg da mot høyre.
- `tabell-modell.ts`: `ukeinnhold()` finner flest tegn (med `formaterTall`) og flest markører i én celle per uke over **alle** delene i `resultat.deler`, slik at filteret heller ikke endrer breddene. `ukebredde()` gir `max(56px, calc(tegn × 1,15 ch + markører × 24 px + 24 px))`. Faktoren 1,15 ch dekker fet skrift i Planlagte ordrefrigivelser. 24 px er cellens luft (20 px) pluss 4 px margin, fordi `box-sizing: border-box` gjelder for alle elementer (`app.css`). 56 px er grunnbredden fra `thead th` i CSS-en, som ellers ville blitt overstyrt av den innebygde stilen.
- `Resultattabell.tsx`: `min-width` settes på ukeoverskriftene bare når tabellen er virtualisert. Under grensen er HTML-en som før (enhetstest).
- Underveis: først ble 24 px endret til 4 px i den tro at `min-width` bare gjaldt innholdet. Regresjonstesten feilet da (kolonner på 36/44 px byttet bredde). Målingen i nettleseren viste `border-box`, og at den innebygde stilen overstyrte 56 px. Begge deler er rettet.
- Regresjonstesten i `e2e/ytelse.spec.ts` (Ctrl+End, så 40 × PageUp med fokus i uke 12) feiler etter første PageUp i Chromium og Firefox uten rettelsen, og består 20 av 20 ganger med den.
- Målt i Chromium, 1366 × 768, `ytelse-1000.xlsx`: ukekolonnene er 51–99 px og står fast. Uke 1–3 er bredest fordi noen deler har flere markører der.
- Arkitektur kap. 12: linjen fra 30.11 har fått de faste kolonnebreddene, ulempen gjelder også bestillingsforslagene over 200 forslag (Carmen), det følges opp i Story 3.4, og «Godkjent av gruppen (Oda, Idun, Carmen og Sebastian) i PR #54 30.11.2026».

## Review Triage Log

Gjennomgått i samme økt, uten egne gjennomgangsagenter (brukeren ba ikke om det).

| # | Funn | Vurdering | Bevis / rute |
|---|---|---|---|
| 1 | Luften i cellen er talt dobbelt (24 px) | false | `box-sizing: border-box` i `app.css:10`. Med 4 px feilet regresjonstesten. Beholdt 24 px |
| 2 | Den innebygde `min-width` overstyrer 56 px fra `thead th` | medium | Målt: uke 9, 11 og 12 fikk 31,9 px som minstebredde. Rettet med `max(56px, …)` (patch) |
| 3 | `ukeinnhold` går gjennom 651 × 6 × 12 celler | low | Én gang per resultat (`useMemo`). Ytelsestestene består. Avvist |
| 4 | Kolonnene endrer bredde når filteret tar tabellen under 100 deler | low | Det er en handling Kari gjør selv, og da er tabellen ikke virtualisert, og alt er tegnet. Avvist |
| 5 | Faktoren 1,15 ch er et anslag | maybe-false | Holder for `ytelse-1000.xlsx` i begge nettlesere (40 × PageUp, 20 kjøringer). Ville bare vist seg med svært lange negative tall i fet skrift. Avvist |

## Verification

**Commands:**
- `npx vitest run` -- alle grønne
- `npx tsc -b`, `npx oxlint --deny-warnings`, `npm run build` -- uten feil
- `npx playwright test` -- alle grønne i Chromium og Firefox, også den nye regresjonstesten for PageUp i siste uke med `ytelse-1000.xlsx`
