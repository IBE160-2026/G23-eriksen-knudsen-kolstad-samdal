# Rettelser i Story 2.6 (PR #38) etter Carmens gjennomgang

## 2026-11-27 kl. 10:00 — Idun-Samdal

### Oppgave
Behandle Carmens gjennomgang av PR #38 (Story 2.6, Toppen av Resultat). Hun fant ingen blokkerende feil og anbefalte fire forbedringer.

### Plan
- Test med forslag fordelt på flere uker, fjerne ubrukt `resultat.seksjonsknapp`, aktivere e2e-testene når 2.5 er flettet, og at 2.5 må bruke et resultat med eksepsjoner og kritiske deler.
- Kjøre `test:e2e` (AD-18), som jeg ikke hadde gjort for denne PR-en.

### Resultat
- To nye tester for tallboksene: forslag i uke 1, 2, 3, 6 og 10 (uke 1 er 2, i alt 7, forfalt 2), og forslag bare i senere uker (uke 1 er 0 med forklaring i ord, i alt 3). `seksjonsknapp` er fjernet. 982/982 vitest, `tsc`, lint og build.
- `e2e/resultat-toppen.spec.ts` startet på introduksjonssiden (`goto('/')`), så testene ville ikke funnet «Velg fil» da `fixme` ble fjernet. Rettet til `/#/ny-kjoring`. De er fortsatt `fixme` til #48 (2.5) er flettet.
- Hele `test:e2e` på grenen: 160 passerte, 8 hoppet over (de som venter på 2.5), ingen feil.
- 2.3-avhengigheten er dekket av #48, som bruker `leggTilEksepsjoner` fra #45, så tallboksen viser 4 kritiske deler for testeksempel 01.
- Commit `2503a03`, vanlig push, svar postet.

### Åpne punkter
- #38 venter på godkjenning og fletting av Carmen. Anbefalt rekkefølge: #45, #38, #48.
- Fjern `fixme` i `e2e/resultat-toppen.spec.ts` når #48 er flettet.
- Etter at #38 er flettet, er e2e-testen «Resultat sier at bestillingsplanen ikke er beregnet» i `opplasting.spec.ts` foreldet og må byttes ut i #48.
- #39–#44 har samme e2e-hull som #38 (`test:e2e` ikke kjørt, og `goto('/')` i `fixme`-testene) og funnene fra loggen 980 (Firefox-tabulatorstopp i #41, dobbel statusregion i #44, e2e-testen i #39, NFR-5). Disse er ikke rettet ennå.
