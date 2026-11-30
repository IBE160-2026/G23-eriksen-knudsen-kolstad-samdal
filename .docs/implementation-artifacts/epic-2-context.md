# Epic 2 Context: Kari ser bestillingsplanen og hva som krever handling

<!-- Compiled from planning artifacts. Edit freely. Regenerate with compile-epic-context if planning docs change. -->

## Goal

En gyldig Excel-fil gir en beregnet bestillingsplan på Resultat: kjøringslinje med seksjonsmeny, tallbokser, «Slik leser du resultatet», kritiske deler, bestillingsforslag med ukefilter og Resultattabell med eksepsjonsmarkører og filteret «Vis bare kritiske deler». Under ligger beregningskjernen (struktur, netting, beregning nivå for nivå, eksepsjoner) testet mot fasitene for testeksempel 01–04, og en ytelsesmåling med 1000 stykklisterader før tabellstrukturen låses. Epicet er trinn 1 og grunnlaget for forklaringspanelet i Epic 3, som må være klart før prøvetesten 5.12 og brukertesten 7.–10.12.

## Stories

- Story 2.1: Netting for én del
- Story 2.2: Beregning nivå for nivå
- Story 2.3: Eksepsjoner og kritiske deler
- Story 2.4: Eksepsjonsmeldinger
- Story 2.5: Beregningen i kjøringen
- Story 2.6: Toppen av Resultat
- Story 2.7: Resultattabell
- Story 2.8: Ytelse med 1000 rader
- Story 2.9: Tastatur i resultattabellen
- Story 2.10: Kritiske deler
- Story 2.11: Bestillingsforslag med ukefilter

## Requirements & Constraints

- **Beregning (lot-for-lot):** bruttobehov for nivå 0 er prognostiserte behov, ellers summen av overordnet dels planlagte ordrefrigivelse × antall. Felles del beregnes én gang med samlet bruttobehov, og lagerbeholdningen brukes én gang. disponibel(t) = beholdning(t−1) + planlagte mottak(t) − bruttobehov(t), nettobehov(t) = maks(0, SS − disponibel(t)). Ved nettobehov fremskyndes senere planlagte mottak helt, ett og ett. Frigivelse i t − L. t − L < 1 gir forfalt frigivelse i uke 1 med forfalt mengde som eget felt. Samme inndata gir alltid samme resultat.
- **Eksepsjoner:** de fem typene (Ledetid overskrider horisont, Bestilling forsinket, Bruk av sikkerhetslager, Mottak forsinket, Kanseller mottak) på alle nivåer, og ingen andre. En uke kan ikke få både Bestilling forsinket og Bruk av sikkerhetslager. En del med minst én eksepsjon er kritisk. Hver eksepsjon bærer alle opplysningene meldingen krever.
- **Fasit:** tall per del, uke og rad, bestillingsforslag og eksepsjonslisten (varenummer, uke, type) er identiske med fasit 01–04. Ordlyden sammenlignes ikke. Én endret regel skal få minst én test til å feile. Testeksempel 01: nøyaktig 300-003, 300-004, 300-005 og 300-006 er kritiske. Avvik mot fasit 05 meldes til gruppen.
- **Beregningen kan kjøres og testes alene**, uten Excel-lesing, lagring eller UI.
- **Ytelse (NFR-5):** 1000 stykklisterader, tre nivåer, felles deler og 12 uker gir synlig Resultattabell under 3 sekunder etter Beregn på en vanlig bærbar PC. Mål minst tre ganger i Chrome, med lesing og beregning i worker-en og tegningen av tabellen hver for seg. Målingen gjøres før tastaturstyringen låser tabellstrukturen. Nås ikke målet med noen av tiltakene (se under), tas en endring av NFR-5 med begrunnelse opp med gruppen.
- **Lesbarhet:** eksepsjoner og kritiske deler markeres aldri med farge alene. Varenummer, beskrivelse og radnavn står fast ved sidescroll.
- **Plan etter kuttmøtet 30.11:** trinn 4 (produksjonskapasitet) og 5 (fast partistørrelse) startes ikke i v1. Epic 2 skal være flettet til `main` 1.12, så Epic 3 kan bygges 2.–4.12. Tastatur- og NVDA-test 4.12, prøvetest 5.12, brukertest 7.–10.12 på frosset `brukertest`-branch, rettelser 11.–14.12, innlevering 15.12 kl. 15:00. En PR som har ventet mer enn ett døgn på ny gjennomgang etter forfatterens svar, kan godkjennes av hvem som helst andre i gruppen.

## Technical Decisions

- **Ren kjerne i `src/domene/`:** ingen React, SheetJS, DOM, `localStorage`, `Date`/`Math.random`. Bare `struktur.ts` bygger `Struktur`, og delene beregnes etter stigende lavnivåkode, så stykklisterekkefølge. All netting for én del ligger i `netting.ts` med ett innstillingsobjekt (plass til kapasitet og fast partistørrelse uten ny signatur). `eksepsjoner.ts` finner eksepsjonene etterpå. Kanseller mottak kjører nettingen én gang til uten mottaket og uten annen fremskynding.
- **Beregningen gir alt skjermen viser:** hvert `DelResultat` har de seks radene og en `Utregning` per uke (beholdning forrige uke, mottak, bruttobehov fordelt på overordnede deler, disponibel før og etter fremskynding, SS, nettobehov, fremskyndede mottak, forfalt mengde). `Resultat` har bestillingsforslag, eksepsjoner og kritiske deler ferdig sortert. UI formaterer bare.
- **Koder i kjernen, tekst i `tekster/nb.ts`:** eksepsjonskodene `LEDETID_OVERSKRIDER_HORISONT`, `BESTILLING_FORSINKET`, `BRUK_AV_SIKKERHETSLAGER`, `MOTTAK_FORSINKET`, `KANSELLER_MOTTAK`. Tall med `Intl.NumberFormat('nb-NO')`, hardt mellomrom og ekte minus «−».
- **Data:** varenummer og nivå er trimmet tekst. Uker er lister med lengde H (plass i = uke i + 1, aldri uke 0). Planlagte mottak er enkeltlinjer med Excel-rad.
- **Sortering:** deler i stykklisterekkefølge (felles del der den står første gang). Bestillingsforslag på frigivelsesuke, så stykklisterekkefølge. Eksepsjoner på stykklisterekkefølge, uke (hele delen først) og type i fast rekkefølge.
- **Worker (AD-12):** `worker/beregning.worker.ts` får `ArrayBuffer` (overført) og valget, kjører les → valider → struktur → beregn → eksepsjoner og svarer med én melding. Ingen tilstand, ingen DOM, ingen `localStorage`. Uventet feil gir `UVENTET_FEIL` og aldri halvt resultat. Bare `app/kjoring.ts` styrer kjøringen, med tidsgrense 30 s og `terminate()`, og nytt klikk på Beregn under kjøring starter ingen ny.
- **Resultat og tabell (AD-14):** fast rekkefølge (kjøringslinje med seksjonsmeny, tallbokser, «Slik leser du resultatet», kritiske deler, bestillingsforslag, endringer, Resultattabell). Resultattabellen er én semantisk `<table>` med én memoisert `<tbody>` per del. Valgt celle, ukefilter og «Vis bare kritiske deler» er lokal tilstand og endrer aldri `Resultat`. Seksjonsmenyen bruker `scrollIntoView`, ikke `href="#…"`.
- **Ytelsestiltak, i denne rekkefølgen (UX-DR35):** 1) `content-visibility: auto` per `<tbody>`, 2) virtualisering per del med `aria-rowcount` og `aria-rowindex` (cellen med fokus må tåle å bli tatt ut av siden), 3) sist sammenslått visning (én linje per del med «Fold ut alle» / «Fold sammen alle», hopp fra kritiske deler folder ut delen). Tiltaket som tas i bruk og målingene før og etter føres i PR-en og i arkitekturens endringslogg (kap. 12).
- **Ytelsesfil:** `testdata/ytelse-1000.xlsx` lages med et nytt valg i `testdata/lag_testdata.py` og beskrives i `testdata/README.md`. Skriptet importeres aldri i appen.
- **Tester og fletting:** fasittester leser `testdata/*-fasit.xlsx` via `tests/hjelpere/fasit-leser.ts` (eneste SheetJS-unntak i `tests/`). `npm test`, `npm run lint`, `npm run build` grønne, og `npm run test:e2e` (Chromium og Firefox, med CSP-vakten) når `ui/`, `worker/` eller `excel/` endres.

## UX & Interaction Patterns

- **Resultattabell, oppbygging:** `<caption>` med ferdigprodukt og horisont, `<th scope="col">` for uker, `<th scope="row">` for radnavn, `<th scope="rowgroup">` for delens felt (nivåmerke, varenummer i Mono, beskrivelse, type, lager, SS, L, antall per overordnet del, 12 px innrykk per nivå, «● Kritisk del»). Radhøyde 32 px, nuller i `ink-secondary`, negative i `exc-critical`, uke 1-kolonnen i `accent-soft`. Egen rulleregion (`role="region"` med `aria-labelledby`) med fast ukeoverskrift og faste venstrekolonner med ugjennomsiktig bakgrunn. Tegnforklaring over tabellen.
- **Eksepsjonsmarkør:** symbol (20 × 20 px: `!`, `S`, `M`, `K`, `⧗`) og lys bakgrunn, tilgjengelig navn «‹type›, uke N», flere side om side. Plassering: Nettobehov uke t (Bestilling forsinket, Bruk av sikkerhetslager), Nettobehov i uka mottaket fremskyndes til (Mottak forsinket), Planlagte mottak i mottaksuka (Kanseller mottak), delens felt (Ledetid overskrider horisont).
- **Tastatur i Resultattabellen:** WAI-ARIA grid på den ekte `<table>` med roving tabindex og én tabulatorstopp. Piler stopper ved kanten, Home/End i raden, Ctrl+Home/Ctrl+End, PgUp/PgDn til samme rad i forrige/neste synlige del, venstre fra radnavn til delens felt, opp/ned fra delens felt til forrige/neste del. Enter/mellomrom velger cellen (forklaringen kommer i Epic 3). Cellen med fokus rulles alltid inn i bildet og skjules aldri bak faste lag (WCAG 2.4.11), også på 1366 × 768. Skjermleser leser del, rad, uke og verdi. Peking gjør bare en liten endring i ramme eller bakgrunn.
- **Kritiske deler:** én linje per kritisk del, hele linjen én knapp med tilgjengelig navn. Aktivering ruller til delen og flytter fokus til cellen med tidligste eksepsjon. 4 px venstrekant i fargen til tidligste eksepsjon. Uten kritiske deler bare «Ingen kritiske deler. Planen går opp for alle delene.»
- **Bestillingsforslag:** liste med fast høyde og egen rulling, uke 1-rader i `accent-soft`, knappen «! 50 forfalt» gjør det samme som linjen i kritiske deler. Ukefilter «Alle uker» og Uke 1–H med antall, «Viser X av Y forslag · Vis alle uker». Gjelder bare listen.
- **Filtre og tallbokser:** «Vis bare kritiske deler» er av ved start og skjult uten kritiske deler, viser «Viser X av Y deler · Vis alle deler» og nullstiller valgt celle i skjult del. Tallboksene påvirkes aldri av filtre. Bare kritiske deler (●) og forfalt mengde (!) har farge, og 0 forklares i ord.
- **Ingen** verktøytips ved peking, toast, overlegg, spinner eller modaler. Statusregionen kunngjør «Kjøringen er ferdig: N bestillingsforslag, M kritiske deler.» Under 900 px stables tallboksene, og myk rulling blir hopp med `prefers-reduced-motion`.

## Cross-Story Dependencies

- Bygger på Epic 1: delte typer (`typer.ts`, endres bare i egen PR godkjent av koordinatoren Idun), `struktur.ts` (1.7), worker og styring (1.10), opplasting og Beregn (1.11).
- Kjernen 2.1 → 2.2 → 2.3 → 2.4 → 2.5 og skjermene 2.6 → 2.11 kan bygges samtidig. Skjermene bygges mot eksempeldata fra fasit 01 og godkjennes med testeksempel 01 når 2.5 er flettet.
- 2.7 kommer før 2.10 og 2.11, fordi hoppene derfra lander i tabellen. 2.8 måles før 2.9 låser tabellstrukturen. 2.10, 3.2 og 3.3 bygger på tastaturstyringen i 2.9.
- Epic 3 (forklaringspanelet) bruker `Utregning`, valgt celle og hoppene fra 2.7–2.11. Epic 4 (lagring, sammenligning, eksport) bygger på `Resultat` og legger seksjonen Endringer inn mellom bestillingsforslag og Resultattabell.
