---
title: 'COSI - MRP: brukertestpakken'
status: forslag, til godkjenning i gruppen innen 4.12
created: '2026-11-30'
updated: '2026-11-30'
language: nb
author: Sebastian (med Claude Code)
---

# Brukertestpakken

Alt arrangørene trenger til brukertesten (PRD SM-3 og §8.1). Innholdet bygger på EXPERIENCE.md › Brukertest og fasiten for testeksempel 01. **Alt er forslag** til gruppen har godkjent introduksjonen og oppgavene (PRD §9 nr. 4) innen fredag 4.12. Etter prøvetesten lørdag 5.12 endres de ikke.

Testpersonene er folk vi kjenner godt. Det blir ikke tatt opp film eller lyd, og det trengs ikke noe skriftlig samtykke. Testpersonene sier muntlig ja før testen.

## Start her

| Fil | Hva | Skrives ut |
|---|---|---|
| [forberedelser.md](forberedelser.md) | Stegene for arrangørene: før testuka, før hver test, under oppgavene og etterpå | Nei, testlederen har den åpen |
| [introduksjon.md](introduksjon.md) | Teksten testpersonen leser før oppgavene | 1 ark per test |
| [oppgavelapper.md](oppgavelapper.md) | De tre oppgavene, én lapp per oppgave | 1 sett per test |

## Til notatene og resultatet

| Fil | Hva | Skrives ut |
|---|---|---|
| [vurderingsskjema.md](vurderingsskjema.md) | Notatene per test, fasiten og vurderingen av oppgave 2 | Skjemaet per test. Fasiten på eget ark |
| [brukertest-resultat.md](brukertest-resultat.md) | Resultatet på én side: hvem som løste hva, og hva vi endret (PRD §8.1) | Nei, fylles ut i repoet |

## Datoer

| Når | Hva |
|---|---|
| Fr 4.12 | Introduksjonen og oppgavene godkjent. Testpersoner og tider avtalt |
| Lø 5.12 | Prøvetest og rettelser |
| 7.–10.12 | Brukertest med 4–8 testpersoner |
| 11.–14.12 | Oppgave 2 vurdert, `brukertest-resultat.md` ferdig og rettelser gjort |

## Anonymt i repoet

Navn skrives bare på papir hos testlederen. I repoet heter testpersonene T1–T8, og bakgrunnen føres i grove kategorier.

## Åpne punkter

1. Gruppen godkjenner introduksjonen og oppgavene innen 4.12 (PRD §9 nr. 4).
2. Hvem gjør prøvetesten: et gruppemedlem, som PRD §8.1 sier, eller en person utenfor gruppen (EXPERIENCE.md, spørsmål 2).
3. Forslag som ikke står i EXPERIENCE.md: et tredje gruppemedlem avgjør når de to som vurderer oppgave 2 er uenige, og de to spørsmålene etter oppgavene.
4. Gruppen godtar endringene i EXPERIENCE.md › Brukertest fra 30.11: ingen opptak og muntlig ja, testpersonen leser introduksjonen selv, introduksjonen står bare i `introduksjon.md`, og rapporten er forenklet til løst eller ikke løst med merknad.

## Senere (etter prøvetesten 5.12)

5. **Lås introduksjonen og oppgavene.** Kopier dem og rubrikken på nytt inn i `brukertest-resultat.md` › Introduksjonen og oppgavene hvis prøvetesten endret noe, og fyll inn datoen. Det er der PRD §8.1 og Story 3.5 krever at de står.
6. **Lukk PRD §9 nr. 4.** Henvis til `.docs/brukertest/introduksjon.md` (ikke EXPERIENCE.md), og flytt spørsmålet til addendum. Valgte gruppen en person utenfor gruppen til prøvetesten, rettes også PRD §8.1 (Story 3.5).
7. **PR til `main`** med `.docs/brukertest/` og endringene i EXPERIENCE.md og ordbanken, når gruppen har godkjent pakken.
