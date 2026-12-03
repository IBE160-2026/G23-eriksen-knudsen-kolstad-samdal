---
title: 'Epic 2 retro T1: avvikene fra kontrolltesten (A17, B4) og favicon'
type: 'bugfix'
created: '2026-12-01'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
context:
  - '{project-root}/.docs/implementation-artifacts/epic-2-context.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Kontrolltesten av Epic 2 (1.12, 41 av 43 OK) fant to avvik, og appen mangler favicon (tiltak T1 i retrospektiven, PR #61).
- **A17:** Kolonnene i bestillingsforslag flytter seg ca. 0,5 cm sidelengs når ukefilteret byttes mellom Alle uker/Uke 1 og de andre ukene. Årsaken er auto-tabelloppsett: bredden følger radene som vises, og bare uke 1 har «! N forfalt» og markører ved beskrivelsen.
- **B4:** Med én kritisk del (testeksempel 05) viser tallboksen «1 / Kritiske deler / Deler der planen ikke går opp.».
- **Favicon:** `index.html` har ingen, så fanen viser nettleserens standardikon.

**Approach:**
- **A17:** Minstebredden til hver kolonne regnes ut fra *alle* forslagene (ikke bare de synlige) i en ren funksjon i `forslag-modell.ts`, og settes på `<th>` med `style` (CSSOM, tillatt av CSP-en), samme mønster som `ukeinnhold`/`ukebredde` fra #54. Bredden er da den samme for alle ukevalg.
- **B4:** Tallboksen for kritiske deler bruker egne tekster i entall når tallet er 1: «Kritisk del» og «Delen der planen ikke går opp.». Seksjonsmenyen, overskriften og de andre tallboksene er uendret.
- **Favicon:** En enkel SVG i `public/` som tegner logomerket fra appmenyen (avrundet kvadrat i `--accent` #0d5c6e med to hvite streker), lenket fra `index.html`.

Tekstene ligger i `src/tekster/nb.ts` (AD-9). Ingen nye avhengigheter.

</frozen-after-approval>

## Implementation Notes

- **A17, endret metode (avvik fra Approach i Intent):** Første forsøk fulgte Approach: minstebredder anslått per kolonne (tegn × em) på `<colgroup>` med `table-layout: fixed`. Kolonnene sto stille, men anslagene var for romslige: tabellen ble 891 px i et område på 754–766 px (1024 og 800 px vindu), så kolonnen Forfalt havnet utenfor og måtte rulles fram. På `main` passer tabellen. Byttet derfor til **målerader**: `malerader()` i `forslag-modell.ts` velger de bredeste forslagene blant *alle* (én per kolonne for tall, varenummer og art, fem for beskrivelse med markører og for forfalt), og de tegnes i en `<tfoot class="forslag-maal" aria-hidden="true">`. Innholdet i hver celle ligger i `.forslag-maal-innhold` (høyde 0, `overflow: hidden`, `visibility: hidden`), så raden har høyde 0, men bredden teller med i kolonnene. Knappen har `tabIndex={-1}`. Første utgave brukte `visibility: collapse` på raden. Det virket i Chromium, men Firefox tok ikke radene med i breddene (fanget av den utvidede e2e-testen for 04 og 05). Tabellen har vanlig oppsett som før, og breddene med «Alle uker» er nøyaktig som på `main` (målt ved 800, 1024 og 1366 px i Chromium og Firefox). Radene er skilt ut i `celler(f, maalerad)`, så målerade og listen har de samme cellene. Gruppen bør vite at Approach i Intent beskriver første forsøk.
- **B4:** `tittelEn` og `forklaringEn` på `tallbokser.kritiskeDeler` i `nb.ts`. `Tallbokser.tsx` bruker dem når tallet er 1 og boksen har dem (`'tittelEn' in tekst`). Andre bokser er uendret.
- **Favicon:** `public/favicon.svg` (logomerket fra `.appmeny-logo-merke`: 22 × 22, rx 5, `#0d5c6e`, to hvite streker) og `<link rel="icon" type="image/svg+xml" href="/favicon.svg">` i `index.html`. Bildet lastes fra appen selv, så CSP-en (`img-src 'self'`) er uendret.
- **Tester:** enhetstester for `malerader` og for `<tfoot>` i `tests/ui/bestillingsforslag.test.ts` (tre eldre tester teller nå bare radene i `<tbody>`), og entall i tallboksen i `tests/ui/resultat-toppen.test.ts`. E2e: kolonnene står stille for Alle uker, Uke 1, 2 og 3 (testeksempel 01), og for hver uke med forslag og ved rulling til bunnen i 01–05 og `ytelse-1000.xlsx`, der innholdet også får plass og radene har lik høyde, «1 Kritisk del» med 05, og favicon. Uten målerade feiler 14 av testene for A17. Med dem består alle.
- **Resultat:** vitest 1469/1469, `tsc`, lint og bygg uten feil, e2e 252 bestått i Chromium og Firefox.
- **Ordbank:** «Målerad» lagt inn under App og test, `updated` 2026-12-01.

## Review Triage Log

Blind Hunter (én gjennomgang, uten kontekst):
- Approach i Intent stemmer ikke med det som er bygd for A17: **low**, reell. Avviket står i Implementation Notes med begrunnelse. Intent er ikke endret (frosset), og gruppen får beskjed i PR-en.
- Spec-en er uferdig (notatene tomme, status in-progress): **false**. Gjennomgangen ble kjørt før notatene var skrevet. Status settes til done her.
- Avhenger av at `visibility: collapse` teller med i bredden: **high**, reell. Firefox gjorde det ikke for 04 og 05. **patch:** byttet til innhold med høyde 0 og `visibility: hidden` i vanlige rader, som virker i begge.
- Beskrivelsene rangeres bare på antall tegn (topp 5), og kolonnestabilitet er bare testet med 01: **medium**, reell. **patch:** e2e sjekker nå hver uke med forslag i 01–05 og `ytelse-1000.xlsx`. Rangeringen er beholdt. En sjette beskrivelse med brede bokstaver kan i teorien være bredere, men ingen av filene gir det.
- Stabilitet ved rulling i den virtualiserte listen er ikke testet: **medium**, reell. **patch:** testen ruller til bunnen og sammenligner breddene.
- Enhetstesten for forfalt kunne ikke feile: **low**, reell. **patch:** ny testdata der valget synes.
- Navnet `malerader` («male») stemmer ikke med `maal`: **low**, reell. **patch:** `maalerader`.
- «Målerad» mangler i ordbanken: **low**, reell. **patch:** lagt inn.
- Favicon har lys tema-farge og mangler PNG/ICO: **low**, avvist. Fanelinjen tegnes av nettleseren. En `<style>` med `prefers-color-scheme` inne i SVG-en kan stoppes av CSP-en (`style-src 'self'`), og alle nettleserne vi tester med, støtter SVG-favicon.
- Lik regex for radene i `<tbody>` to steder i enhetstestene: **low**, avvist (kosmetisk).
- Magisk tall 11 i e2e-sjekken av innhold i cellen: **low**, reell. **patch:** leser polstringen med `getComputedStyle`.
- Entall i `Tallbokser` avhenger av at nøkkelen `tittelEn` finnes: **false**. Testen «med ett forslag med forfalt mengde …» sjekker de andre boksene med 1, og bare «Kritiske deler» har et substantiv som bøyes.
- Dobbel tom linje og anslåtte konstanter i `forslag-modell.ts`: **low**. **patch:** den tomme linjen er fjernet. Konstantene brukes bare til å rangere og er avvist.
