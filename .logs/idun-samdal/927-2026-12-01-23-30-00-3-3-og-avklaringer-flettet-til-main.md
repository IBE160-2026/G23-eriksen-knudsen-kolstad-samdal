# Story 3.3 og avklaringene (#57, #60) flettet til main, og kontroll av #62 delegert

## 2026-12-01 kl. 23:30 — Idun-Samdal

### Oppgave
Sjekke Carmens siste kommentarer på #57 og #58, føre inn avklaringene i #60, pushe 3.3-koden, gjøre #57 klar til gjennomgang og flette #60 og #57 til main.

### Resultat
- **3.3-koden pushet** til `story/3.3-hopp-til-forklaringen` (`852cbf5`: `main` med #56 og de fem 3.3-commitene). Carmen fant at «har også» sto over cellens egne eksepsjonskort. Rettet (`60cb33c`): linjen står nå under kortene, med en enhetstest og en e2e-test på rekkefølgen. Også utdaterte kommentarer, `tidligste` omdøpt til `hoppmal`, og `hoppPlass` bruker `eksepsjonsplass(hoppEksepsjon(...))`. Tidligere samme dag: «Vis» for hele delen (Ledetid) fjerner en gammel valgt celle i samme del, og fokusring på `h3`. 1498 vitest, 345 e2e (en ustabil upload-test, `opplasting.spec.ts:360`, bestod 6 av 6 alene).
- **#57** gjort klar til gjennomgang (ikke lenger utkast, ny tittel og beskrivelse, med Playwright-testene for 300-003 Hjul). Carmen godkjente den formelt (APPROVED 22:22) med forbehold om at Oda bekrefter V1, V2, V7 og V10 i #60.
- **#58 (3.4):** rettet etter Carmen (A20 etter 3.5, valgfritt steg A25, tidsanslag 35–45 min, «Story 1.12» tilbake etter datofeilen, forbehold for 3.3-steg). Carmen tester del A.
- **#60:** D1, D5 og G1 avgjort 1. desember (Carmen, Idun, Oda i #56). K2/V1, V2, V7 og V10 ført inn som avgjort etter Iduns beskjed. T1 Sebastian (NVDA), T2 Carmen (tastatur), T3 Oda (funnlogg). Datoene er skrevet ut.
- **Flettet til main (squash, etter Iduns ønske):** #60 (`ca49dd1`) og #57 (`3996828`).
- **#62 (Odas T1):** lest og testet (1469 vitest, 252 e2e), review som kommentar. Manuell kontroll av A17 og B4 delegert til Sebastian med lenke og stegliste. Ikke flettet.

### Åpne punkter
- **Oda har ikke skrevet «ja» til K2/V1, V2, V7 og V10 i #60.** Det som står i dokumentet bygger på Iduns beskjed om at hun har godkjent. Jeg la inn et notat fra Idun på #60 og ba henne skrive selv. Carmen krevde Odas bekreftelse før fletting.
- #62: Sebastian må kontrollere A17 og B4 manuelt før den godkjennes og flettes.
- #58: Carmen godkjenner testplanen når «Story 1.12» er rettet (gjort), og formell APPROVED mangler. Del A og B må gjøres manuelt innen 4. desember (Carmen del A, Sebastian NVDA, Oda funnlogg).
- Navn mangler for B4 (prøvetest), B6 (testleder og notatfører) og B11 (forhåndsprøven) innen 3. desember.
- #61 (retrospektivet): Idun svarer på T1–T8 og godkjenner når Oda har rettet de fire punktene.
- B17 og «kjent punkt 5» i #58 er samordnet med V4 og V7 i teksten, men bør leses på nytt mot det som er flettet.
