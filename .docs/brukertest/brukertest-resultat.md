---
title: 'COSI - MRP: resultat av brukertesten'
status: mal, fylles ut fra prøvetesten 5.12
created: '2026-11-30'
updated: '2026-11-30'
language: nb
author: Sebastian (med Claude Code)
---

# Resultat av brukertesten (SM-3)

Dokumentasjonen som PRD §8.1 krever: introduksjonen, oppgavene, resultatet per testperson (anonymisert) og endringene testen førte til. Prosedyren står i [introduksjon.md](introduksjon.md), og fasiten og rubrikken i [vurderingsskjema.md](vurderingsskjema.md).

**Mål (SM-3):** alle testpersonene løser alle de tre oppgavene. En oppgave er løst når svaret er riktig innen 3 minutter, uten hjelp. **Regel:** feiler to eller flere testpersoner på samme oppgave, endres teksten eller layouten.

**Status:** _ikke startet_

## 1. Introduksjonen og oppgavene

Godkjent av gruppen: _dato_ (PRD §9 nr. 4). Låst etter prøvetesten: _dato_.

**Introduksjonen, slik den ble lest:**

> _Lim inn den endelige teksten fra introduksjon.md etter prøvetesten._

**Oppgavene:**

| # | Tekst på lappen | Riktig svar |
|---|---|---|
| 1 | Finn en kritisk del i planen. Si hvilken del det er. | 300-003 Hjul, 300-004 Armlene, 300-005 Gassfjær eller 300-006 Stolfot |
| 2 | Appen har funnet en eksepsjon for hjul. Forklar med dine egne ord hva som er galt, og hva Kari bør gjøre. | Bestilling forsinket i uke 1 for hjul. A og B i rubrikken dekket |
| 3 | Appen foreslår å bestille rygger. Finn det første bestillingsforslaget for Rygg (det med tidligst uke). Hvor mange rygger gjelder det? I hvilken uke må Kari sende bestillingen til leverandøren? | 25 rygger, frigivelse i uke 2 |

_Rett tabellen hvis prøvetesten endret lappene._

## 2. Testbygget

| | |
|---|---|
| Adresse | _fast adresse for branchen `brukertest`_ |
| Commit | _kort hash_ |
| Frosset | 7.–10.12 (AD-17, Story 3.5) |
| SM-1 og SM-2 for testeksempel 01 bekreftet på adressen | _dato, hvem_ |
| `testeksempel-01.xlsx` på testmaskinen er samme fil som appen deler ut | _ja / nei_ |
| Nettleser | _Chrome eller Edge, versjon_ |

## 3. Prøvetesten 5.12

Teller ikke med i resultatet (PRD §8.1).

| | |
|---|---|
| Dato | 5.12.2026 |
| Prøvetestperson | _gruppemedlem eller person utenfor gruppen (EXPERIENCE.md, spørsmål 2)_ |
| Testleder | |

| Oppgave | Svar | Tid | Løst / feilet | Merknad |
|---|---|---|---|---|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |

**Endringer etter prøvetesten:**

| Hva fungerte ikke | Endring | Hvor (PR eller `issues.md`) |
|---|---|---|
| | | |

## 4. Testpersonene

Anonymisert. Bakgrunnen i grove kategorier (vurderingsskjema.md › Del 1).

| Kode | Dato | Testleder | Innkjøp eller produksjonsplanlegging | Excel | Fagbakgrunn | Opptak |
|---|---|---|---|---|---|---|
| T1 | | | | | | |
| T2 | | | | | | |
| T3 | | | | | | |
| T4 | | | | | | |
| T5 | | | | | | |
| T6 | | | | | | |
| T7 | | | | | | |
| T8 | | | | | | |

## 5. Resultat per oppgave

Løst = ✓, feilet = ✗. Tid i mm:ss. Feiltype og vei med ord fra vurderingsskjemaet.

### Oppgave 1: Finn en kritisk del

| Kode | Svar | Tid | Løst | Vei | Feiltype |
|---|---|---|---|---|---|
| T1 | | | | | |
| T2 | | | | | |
| T3 | | | | | |
| T4 | | | | | |

### Oppgave 2: Forklar en eksepsjon med egne ord

| Kode | Svar (kort) | Tid | A | B | Vurderer 1 | Vurderer 2 | Løst | Vei | Feiltype |
|---|---|---|---|---|---|---|---|---|---|
| T1 | | | | | | | | | |
| T2 | | | | | | | | | |
| T3 | | | | | | | | | |
| T4 | | | | | | | | | |

### Oppgave 3: Les av mengden og frigivelsesuken

| Kode | Mengde | Uke | Tid | Løst | Vei | Feiltype |
|---|---|---|---|---|---|---|
| T1 | | | | | | |
| T2 | | | | | | |
| T3 | | | | | | |
| T4 | | | | | | |

_Legg til rader for T5–T8._

### Samlet

| Oppgave | Løst | Feilet | Median tid | To eller flere feilet? |
|---|---|---|---|---|
| 1 | _/_ | | | |
| 2 | _/_ | | | |
| 3 | _/_ | | | |

**SM-3 nådd:** _ja / nei, og hvilke oppgaver_

## 6. Funn og endringer

Fra notatene, spørsmålene etter oppgavene og opptakene. Regelen fra SM-3 gjelder: to eller flere feil på samme oppgave gir en endring i tekst eller layout.

| # | Funn | Hvor mange | Endring | Status (PR, `issues.md` eller ikke rettet med begrunnelse) |
|---|---|---|---|---|
| 1 | | | | |

## 7. Avvik fra prosedyren

Hjelp som ble gitt, tekniske problemer, feil oppsett og annet som kan ha påvirket resultatet.

| Kode | Avvik | Betydning for resultatet |
|---|---|---|
| | | |

## 8. Opptakene

| Kode | Slettet dato | Av |
|---|---|---|
| | | |

Alle opptak slettet senest 15.12.2026: _ja / nei_
