---
title: 'Story 4.3: Endringer på Resultat'
type: 'feature'
created: '2026-12-03'
status: 'done'
baseline_commit: '21126c4'
route: 'dispatch'
review_loop_iteration: 0
context:
  - '{project-root}/.docs/planning-artifacts/epics.md'
  - '{project-root}/.docs/implementation-artifacts/spec-4-1-husk-siste-kjoring.md'
  - '{project-root}/.docs/implementation-artifacts/spec-4-2-sammenligning-i-kjernen.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Med 4.1 husker appen forrige kjøring, og med 4.2 kan den finne hva som er endret. Kari ser fortsatt ingenting av det: Resultat har ingen seksjon Endringer, og ved første kjøring sier ingenting at det ikke finnes noe å sammenligne med (FR-20, UJ-3, UX-DR20, UX-DR27).

**Approach:** `app/kjoring.ts` sammenligner det nye utdraget med det forrige (steg 4 i AD-12) og legger sammenligningen i `Kjoring`. Resultat får seksjonen **Endringer** etter Bestillingsforslag, en knapp i seksjonsmenyen, en femte tallboks og en linje i «Slik leser du resultatet», men bare når det finnes en sammenligning. Linjene for Nytt og Endret mengde (forslag) og Ny (eksepsjon) hopper til cellen og åpner forklaringspanelet, som en linje i kritiske deler. Ved første kjøring står en informasjonsboks.

## Åpne valg som gruppen må ta før koden skrives

| # | Valg | Forslag (brukt i koden) |
|---|---|---|
| E1 | **Tidspunktet for forrige kjøring.** Overskriften skal si «13.11 kl. 07:31 → 08:04», men `Sammenligning` har bare linjene, og `Kjoring` har bare det nye tidspunktet | **Løst i 4.2 (S5 i #67):** `Sammenligning` får `forrigeTidspunkt: string`, som `sammenlign` fyller ut fra det forrige utdraget. Typeendringen (AD-3) godkjennes der. 4.3 bruker den bare |
| E2 | Hvordan står overskriften når kjøringene er fra hver sin dag? EXPERIENCE.md har bare eksemplet for samme dag | Samme dag: «13.11 kl. 07:31 → 08:04». Ulike dager: «12.11 kl. 15:00 → 13.11 kl. 08:04» |
| E3 | Hva står på en linje? EXPERIENCE.md sier etiketten og «130 → 205 (+75)», men ikke resten | Forslag: «Endret mengde 300-004 Hjul, uke 1 130 → 205 (+75)», og «Nytt …, uke 1 30» / «Fjernet …, uke 2 40». Eksepsjon: «Ny 300-004 Hjul – Bruk av sikkerhetslager, uke 1», og «hele delen» uten uke. Del: «Ny 300-009 Nakkestøtte». En del som ikke er med i den nye kjøringen, står med bare varenummeret |
| E4 | Hva heter en linje som kan velges, for skjermleseren? | «Endret mengde: 300-004 Hjul, uke 1, 130 → 205 (+75). Se forklaring», som «Se forklaring» i kritiske deler |
| E5 | **Filteret «Vis bare kritiske deler»** er på, og linjen gjelder en del som filteret skjuler | Filteret slås av, og hoppet går til cellen. Kari har valgt linjen selv, og uten å slå av filteret kan ikke hoppet lande. Statusregionen sier «Vis bare kritiske deler er slått av, så delen kan vises.» (Carmens kontroll). Avviker fra G1, som Carmen, Idun og Oda avgjorde 1. desember, så Oda er bedt om å godkjenne i #68. Det er ulikt G1 (henvisninger i panelet er ren tekst), fordi endringslisten er en egen seksjon som Kari bruker for å finne delen |
| E6 | Når står informasjonsboksen «Første kjøring for …»? | Når det ikke finnes en sammenligning og lagringen virker (`LAGRET`) eller er full (`IKKE_LAGRET_FULL`). Ved blokkert lagring vet appen ikke om det er første kjøring, og ingenting står (EXPERIENCE.md: «Endringer vises aldri»). Boksen står der seksjonen ellers ville stått, etter Bestillingsforslag. Er lagringen full og det finnes en forrige kjøring, vises Endringer som vanlig, fordi den forrige ble lest før lagringen feilet. Kjøringslinjen sier at neste opplasting ikke kan sammenlignes (#137) |
| E7 | Teksten i den femte tallboksen og i «Slik leser du resultatet» | Tallboks: «Endringer», «Siden forrige kjøring for samme ferdigprodukt.», og ved 0: «Ingenting er endret i forslag, eksepsjoner eller deler.». «Slik leser du»: «Endringer viser hva som er nytt, endret eller borte siden forrige kjøring for samme ferdigprodukt.» |

## Boundaries & Constraints

**Always:**
- **Kjøringen (AD-12):** steg 3 leser forrige utdrag, steg 4 lager det nye utdraget og sammenligner (`sammenlign(forrige, ny)`), steg 6 lagrer. Uten forrige utdrag (første kjøring, blokkert lagring, ukjent versjon) er `Kjoring.sammenligning` `null`.
- **Seksjonen Endringer** står etter Bestillingsforslag (EXPERIENCE.md, U9), med h2 «Endringer». `SEKSJONER` får `endringer` i den rekkefølgen, og seksjonsmenyen, tallboksene, «Slik leser du» og markeringen av aktiv seksjon bruker bare seksjonene som vises.
- **Endringslisten (UX-DR20):** overskriften med de to tidspunktene (E2). Gruppene Bestillingsforslag, Eksepsjoner, Deler i den rekkefølgen, med antall i h3, og «ingen endringer» i en tom gruppe. Linjene i rekkefølgen fra `sammenlign`, uten ny sortering (AD-11). Etikettene Nytt / Endret mengde / Fjernet, Ny / Borte og Ny / Fjernet, med `change-tag-*` fra DESIGN.md: Nytt og Ny i `change-new`, Endret mengde i `exc-info`, Fjernet og Borte nøytrale og gjennomstreket. Rødt og grønt brukes aldri som motpar.
- **Hopp:** Nytt og Endret mengde (forslag) går til cellen for planlagte ordrefrigivelser i frigivelsesuka, Ny (eksepsjon) til cellen eksepsjonen er markert i (`eksepsjonsplass`, som «Vis» i 3.3). Hoppet åpner panelet, setter fokus i cellen og markerer delen, som et hopp fra kritiske deler. `Resultattabell` får `hoppTil(plass)`, og `hoppTilDel` bruker den.
- **Bare tekst:** Fjernet, Borte og alle linjene i gruppen Deler.
- **Et forslag som har flyttet uke** står som Fjernet og Nytt rett under hverandre, når delen ikke har andre endrede forslag i ukene mellom (linjene står i delens rekkefølge og så uke, S1 i 4.2). Forbeholdet står også i AC-en i `epics.md` (D2 i gjennomgangen av #67).
- **Linjene** (DESIGN.md › Endringsmerke og Eksepsjonsmerke): endringsmerket, delen og så mengden for et forslag eller eksepsjonsmerket (symbol, typenavn og uke) for en eksepsjon. Pilen i «130 → 205 (+75)» står i `ink-secondary`. Fjernet og Borte er gjennomstreket, også mengden og merket. Mengdene har tusenskille (AD-9).
- **Ingen endringer:** «Ingen endringer i bestillingsforslag, eksepsjoner eller deler siden forrige kjøring (‹tidspunkt›). Andre tall kan ha endret seg.» i en informasjonsboks i seksjonen.
- Alle tekstene står i `tekster/nb.ts` (AD-9).

**Ask First:**
- Ingen. Typeendringen i E1 hører til 4.2 (S5).

**Never:**
- Endringer på `brukertest`-branchen. Brukertestbygget skal ikke vise Endringer (EXPERIENCE.md › Brukertest, kontroll før oppgave 1).
- Siden Lagrede kjøringer (4.4) og eksporten (4.5).

## Rekkefølge og avhengigheter

4.3 trenger 4.1 (#66) og 4.2 (#67). Branchen `story/4.3-endringer` har begge slått inn, så PR-en viser også commitene fra #66 og #67 til de er flettet. Den skal flettes **etter** dem, og da henter jeg inn `main` så bare 4.3 står igjen.

## Tester (AD-16, AD-18: `test:e2e` kjøres, siden `ui/` og `app/` endres)

**Enhet:**
- `tests/app/kjoring.test.ts`: uten forrige utdrag er sammenligningen `null`. Med forrige utdrag er den laget, med `forrigeTidspunkt`.
- `tests/ui/endringer.test.ts`: seksjonene og antallet (`synligeSeksjoner`, `antallForSeksjon`), informasjonsboksen ved første kjøring og ikke ved blokkert lagring, seksjonen, knappen, den femte tallboksen og linjen i «Slik leser du», overskriften, gruppene med antall og «ingen endringer», «130 → 205 (+75)» og navnet på linjen, at bare Nytt, Endret mengde og Ny er knapper, at Fjernet og Borte er gjennomstreket, og «Ingen endringer …». Tekstene for fortegn, to dager, «hele delen» og en del uten beskrivelse.

**Playwright** (`e2e/endringer.spec.ts`):
- Første kjøring (02): informasjonsboksen, ingen seksjon, knapp eller femte tallboks.
- 02 og så 03 (UJ-3): seksjonen med «Bestillingsforslag (8)», «Eksepsjoner (3)», «Deler (0)», «Endret mengde» for 300-004 med «130 → 205 (+75)», «Nytt» 30 for 300-002 i uke 1, «Ny» Bruk av sikkerhetslager for 300-004, og for 200-002 Mottak forsinket «Borte» i uke 3 (gjennomstreket, ingen knapp) og «Ny» i uke 2. Knappen «Endringer 11» og fem tallbokser.
- Endret mengde går til planlagte ordrefrigivelser uke 1 for 300-004 og åpner panelet. Ny eksepsjon åpner panelet med eksepsjonen og markerer delen.
- Med filteret på: hopp til 300-001 (ingen eksepsjon i 03) slår av filteret (E5).
- Knappen i seksjonsmenyen setter fokus på h2.
- Samme fil to ganger: «Ingen endringer …» og «Endringer 0».
- X, så Y, så X (02, 01, 02): Y vises med informasjonsboksen og uten Endringer, og den tredje kjøringen sammenlignes med den første (ingen endringer).

## Spec Change Log

| Dato | Endring | Av |
|---|---|---|
| 2026-12-03 | Første utkast, med koden | Claude (for Idun) |
| 2026-12-04 | Sebastians gjennomgang av #68: E1–E7 godkjent av Sebastian og Idun (4. desember), med to endringer. E2: året står med når kjøringene er fra hvert sitt år. E5 står i EXPERIENCE.md › Filter for kritiske deler. Den femte tallboksen står på samme rad. Linjene har eksepsjonsmerket og pilen for seg, Fjernet og Borte er gjennomstreket også for mengden, og mengdene har tusenskille. Nye tester for hopp til akkurat eksepsjonens celle, gruppen Deler, Første kjøring ved full lagring og den femte tallboksen. Endringsmerke og Første kjøring står i ordbanken | Claude (for Idun) |
| 2026-12-04 | Carmens kontroll av #68: status `ready-for-dev`. E1–E7 er godkjent av Sebastian og Idun. E5 får en kunngjøring når filteret slås av, og Oda er bedt om å godkjenne E5, siden den avviker fra G1 (Carmen, Idun og Oda). Nye tester: hopp til hver av de to eksepsjonene i 300-022 (testeksempel 04), som har ulike mål, og den nøyaktige rekkefølgen på linjene mot arket Sammenligning i fasit 03, begge veier. Forbeholdet i AC-en i `epics.md` er godkjent av Idun i #67 | Claude (for Idun) |
| 2026-12-04 | Sebastians nye kontroll: eksepsjonsmerket på en Borte-linje var ikke gjennomstreket, fordi gjennomstreking ikke arves inn i et inline-flex-element. Merket har nå sin egen `text-decoration: line-through`, og e2e-testen sjekker merket. Oda har godkjent E5 (4. desember). `main` med 4.1, #78 og 4.2 er hentet inn | Claude (for Idun) |
| 2026-12-07 | Status `done`: storyen er flettet til `main` (#68, 4.12). Tiltak T1 i retroen for Epic 4 (`epic-4-retro-2026-12-07.md`) | Claude (for Sebastian) |
| 2026-12-13 | E6: Endringer vises også når lagringen er full og det finnes en forrige kjøring. Koden er uendret, og testen er lagt til i `tests/app/kjoring.test.ts`. Tiltak T3 i retroen for Epic 4, #137 | Claude (for Sebastian) |

</frozen-after-approval>
