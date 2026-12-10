---
title: 'Story 4.4: Lagrede kjøringer'
type: 'feature'
created: '2026-12-03'
status: 'done'
baseline_commit: '21126c4'
route: 'dispatch'
review_loop_iteration: 0
context:
  - '{project-root}/.docs/planning-artifacts/epics.md'
  - '{project-root}/.docs/implementation-artifacts/spec-4-1-husk-siste-kjoring.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Med 4.1 husker appen siste kjøring per ferdigprodukt, men Kari kan ikke se hvilke ferdigprodukter appen husker, og hun kan ikke starte på nytt uten sammenligning for ett produkt (FR-21, UJ-3 unntak). Siden Lagrede kjøringer er en plassholder fra Story 1.3.

**Approach:** Siden lister de lagrede kjøringene ved å gå gjennom nøklene med prefikset `cosi-mrp:kjoring:` (AD-10), med én linje per ferdigprodukt. «Slett» spør i linjen og fjerner bare nøkkelen for det ferdigproduktet. Lagringen får `lesAlleLagredeKjoringer` og `slettLagretKjoring`, og siden bruker dem gjennom `app/lagrede-kjoringer.ts`, siden `ui/` ikke kan bruke `lagring/` direkte.

## Åpne valg som gruppen må ta før koden skrives

| # | Valg | Forslag (brukt i koden) |
|---|---|---|
| L1 | Rekkefølgen på linjene. Ingen dokumenter sier noe | Nyeste kjøring øverst |
| L2 | Hvor går fokus når kjøringen er slettet? Linjen med «Slett» er borte | Til «Slett» i linjen som nå står på samme plass (eller linjen over), og til h1 når listen er tom. Meldingen «Lagret kjøring er slettet …» står øverst på siden og kunngjøres én gang, gjennom statusregionen (endret 4. desember, D1) |
| L3 | Et utdrag appen ikke forstår (ukjent versjon, ødelagt JSON) | Står ikke i listen, siden det regnes som om det ikke finnes (AD-10). Det blir erstattet ved neste kjøring for ferdigproduktet. Godtatt for v1, der bare versjon 1 finnes (D1) |
| L4 | Blokkert lagring | **Endret 4. desember (Carmens kontroll, avgjort av Idun):** siden viser «Nettleseren tillater ikke lagring. Lagrede kjøringer er derfor ikke tilgjengelige.» i stedet for «Ingen lagrede kjøringer ennå.», som kunne villede. `lesAlleLagredeKjoringer` gir `null` når lagringen er blokkert. Står i EXPERIENCE.md › Tilstander |
| L5 | Sletting som feiler (lagringen blokkert mellom visning og sletting) | «Den lagrede kjøringen kunne ikke slettes, fordi nettleseren ikke tillater det. Prøv igjen.» Listen er uendret, og fokus går tilbake til «Slett». Står i EXPERIENCE.md › Tilstander (D1) |
| L6 | Esc i bekreftelsen | Gjør det samme som «Avbryt» |
| L7 | Hva heter «Slett» for skjermleseren, når det står én per linje? | «Slett lagret kjøring for Kontorstol Basic (100-002)», både i linjen og i bekreftelsen |

## Boundaries & Constraints

**Always:**
- **Siden (`#/lagrede-kjoringer`, UX-DR30):** én linje per ferdigprodukt på `surface-raised` med beskrivelse, varenummer i `code` (Mono), tidspunkt i `ink-secondary` og «Slett». Uten lagrede kjøringer: «Ingen lagrede kjøringer ennå.» i en informasjonsboks.
- **Bekreftelsen** står i linjen: «Slette lagret kjøring for ‹beskrivelse› (‹varenummer›)? Neste opplasting vises uten sammenligning.» med «Slett» og «Avbryt», begge sekundærknapper (DESIGN.md › Sekundærknapp). Bekreftelsen er en gruppe (`role="group"`) med spørsmålet som navn, så skjermleseren leser det sammen med «Avbryt». Fokus starter på «Avbryt». «Avbryt» lukker bekreftelsen og setter fokus tilbake på «Slett». Aldri `confirm()` eller en modal.
- **Sletting:** fjerner nøkkelen `cosi-mrp:kjoring:<varenummer>` og ingenting annet. Meldingen «Lagret kjøring er slettet. Neste opplasting vises uten sammenligning.» står på siden og kunngjøres én gang i statusregionen, med den felles hjelperen `app/kunngjoring.ts`, så også en andre sletting i samme besøk blir lest opp. Det finnes ingen data om ferdigproduktet igjen i nettleseren (NFR-10). Vises den slettede kjøringen på Resultat, fjernes den derfra med handlingen `SLETTET_LAGRET_KJORING` (D2), og Resultat viser meldingen om at det ikke finnes noen kjøring. Listen hentes på nytt bare når slettingen lykkes.
- **En lagret kjøring kan forsvinne uten at Kari sletter den** (D2 i #66, Story 4.1): lykkes en ny kjøring for samme ferdigprodukt, men lagringen feiler (full eller blokkert), slettes det forrige utdraget. Da står ikke ferdigproduktet lenger i Lagrede kjøringer, og kjøringslinjen sier at kjøringen ikke ble lagret. Det er med vilje, så neste opplasting ikke sammenlignes med en eldre kjøring enn den Kari så (punkt 3 i #80).
- `lagring/lagrede-kjoringer.ts` er fortsatt den eneste fila som bruker `localStorage`. Hver lesing og sletting står i `try/catch`.
- Tekstene står i `tekster/nb.ts` (`lagringOgEksport.lagredeKjoringer`).

**Ask First:**
- En egen indeks over lagrede kjøringer (AD-10 sier at det ikke skal finnes en).

**Never:**
- `confirm()`, modal eller toast.
- Endringer på `brukertest`-branchen.

## Rekkefølge og avhengigheter

4.4 trenger 4.1 (#66) for lagringen. E2e-testen for «neste opplasting vises uten sammenligning» trenger 4.3 (#68), siden det er der informasjonsboksen «Første kjøring …» står. Branchen bygger derfor på `story/4.3-endringer`, og PR-en skal flettes etter #66, #67 og #68.

## Tester (AD-16, AD-18: `test:e2e` kjøres, siden `ui/` endres)

**Enhet:**
- `tests/lagring/lagrede-kjoringer-liste.test.ts`: listen finner bare nøklene med prefikset, et utdrag appen ikke forstår er ikke med, tom og blokkert lagring gir tom liste, sletting fjerner bare nøkkelen for ferdigproduktet, og blokkert lagring gir `false`.
- `tests/ui/lagrede-kjoringer.test.ts`: «Ingen lagrede kjøringer ennå.», og en linje med beskrivelse, varenummer i `code`, tidspunkt og «Slett» med eget navn.

**Playwright** (`e2e/lagrede-kjoringer.spec.ts`):
- Uten lagrede kjøringer: meldingen.
- Testeksempel 01 og 02: to linjer. «Slett» viser bekreftelsen med fokus på «Avbryt». «Avbryt» og Esc lukker den med fokus tilbake på «Slett». «Slett» i bekreftelsen fjerner bare 100-002, meldingen står og har fokus, statusregionen sier den, og ingen verdi i `localStorage` inneholder 100-002. Testeksempel 01 på nytt viser «Første kjøring for Kontorstol Basic» og ingen Endringer. Ingen nettleserdialog dukker opp.

## Spec Change Log

| Dato | Endring | Av |
|---|---|---|
| 2026-12-03 | Første utkast, med koden | Claude (for Idun) |
| 2026-12-04 | Sebastians gjennomgang av #69: L1–L7 godkjent av Sebastian og Idun (4. desember, D1 A) med endringer. L2: meldingen kunngjøres én gang, gjennom statusregionen, og fokus går til neste «Slett» eller h1. L5 står i EXPERIENCE.md. L3 godtas for v1. D2 A: en slettet kjøring som vises på Resultat, fjernes derfra (ny handling `SLETTET_LAGRET_KJORING`). Felles hjelper for kunngjøring (`app/kunngjoring.ts`), bekreftelsen er en gruppe med spørsmålet som navn, «Slett» i bekreftelsen er sekundærknapp med eget navn, og listen hentes på nytt bare ved vellykket sletting. Nye tester for nyeste øverst, sletting som feiler og sletting av kjøringen som vises | Claude (for Idun) |
| 2026-12-04 | Punkt 3 i #80 (Carmens godkjenning av #66): Always sier at en lagret kjøring kan forsvinne når neste lagring feiler (D2 i 4.1). Den nyeste 4.3 er hentet inn (med 4.1, #78 og 4.2 fra `main`). Sebastian har kontrollert rettelsene i `859de7d` uten nye merknader | Claude (for Idun) |
| 2026-12-04 | Carmens kontroll av #69: L4 endret (Idun, A). Blokkert lagring gir egen melding, og `lesAlleLagredeKjoringer` gir `null` når lagringen er blokkert, også når nøklene kan gås gjennom, men lesingen kaster. Tester i lagringen, UI-et og e2e. Status `ready-for-dev`. `main` med 4.3 er hentet inn (`sider.css`: stilene for 4.3 og 4.4 er begge med) | Claude (for Idun) |
| 2026-12-07 | Status `done`: storyen er flettet til `main` (#69, 4.12). Tiltak T1 i retroen for Epic 4 (`epic-4-retro-2026-12-07.md`) | Claude (for Sebastian) |

</frozen-after-approval>
