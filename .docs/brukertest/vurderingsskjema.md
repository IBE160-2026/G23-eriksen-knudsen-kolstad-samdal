---
title: 'COSI - MRP: vurderingsskjema for brukertesten'
status: forslag, til godkjenning i gruppen innen 4.12 (PRD §9 nr. 4)
created: '2026-11-30'
updated: '2026-11-30'
language: nb
author: Sebastian (med Claude Code)
---

# Vurderingsskjema

Skriv ut del 1 én gang per testperson. Del 2 (fasiten) og del 3 (rubrikken) ligger hos testlederen og skrives ut én gang. En oppgave er løst når svaret er riktig innen 3 minutter, uten hjelp (SM-3).

## Del 1: Skjema per testperson

**Kode:** T__ (prøvetest: P) **Dato:** ______ **Testleder:** ______

**Bakgrunn** (sett ring):

| | | | |
|---|---|---|---|
| Erfaring med innkjøp eller produksjonsplanlegging | ingen | noe | mye |
| Excel | lite | middels | avansert |
| Fagbakgrunn | logistikk eller økonomi | IT | annet |
| Har sett COSI - MRP før | nei | ja | |

**Kontroll før oppgave 1:** kjøringslinjen viser «Kontorstol Basic (100-002)» og «Horisont: 10 uker», ingen statusmelding, Endringer ikke i seksjonsmenyen. ☐ ok ☐ avvik: ______

### Oppgave 1: Finn en kritisk del

| | |
|---|---|
| Svar ordrett | |
| Tid (mm:ss) | |
| Vei (sett kryss) | ☐ tallboksene ☐ seksjonsmenyen ☐ Kritiske deler ☐ rulling ☐ resultattabellen ☐ forklaringspanelet ☐ annet: |
| Hjelp eller avvik | |
| Løst / feilet | |
| Feiltype ved feilet | ☐ feil del ☐ bare type eller antall ☐ over 3:00 ☐ fikk hjelp ☐ teknisk |

### Oppgave 2: Forklar en eksepsjon med egne ord

| | |
|---|---|
| Svar ordrett | |
| Tid (mm:ss) | |
| Vei (sett kryss) | ☐ tallboksene ☐ seksjonsmenyen ☐ Kritiske deler ☐ rulling ☐ resultattabellen ☐ forklaringspanelet ☐ annet: |
| Hjelp eller avvik | |
| Løst / feilet | Vurderes etterpå med rubrikken (del 3) |
| Feiltype ved feilet | ☐ mangler A ☐ mangler B ☐ feil forklaring ☐ over 3:00 ☐ fikk hjelp ☐ teknisk |

### Oppgave 3: Les av mengden og frigivelsesuken

| | |
|---|---|
| Svar ordrett, mengde | |
| Svar ordrett, uke | |
| Tid (mm:ss) | |
| Vei (sett kryss) | ☐ tallboksene ☐ seksjonsmenyen ☐ Bestillingsforslag ☐ ukefilteret ☐ rulling ☐ resultattabellen ☐ forklaringspanelet ☐ annet: |
| Hjelp eller avvik | |
| Løst / feilet | |
| Feiltype ved feilet | ☐ feil mengde ☐ mottaksuke (uke 3) ☐ annen feil uke ☐ feil del ☐ over 3:00 ☐ fikk hjelp ☐ teknisk |

### Etter oppgavene (teller ikke)

| | |
|---|---|
| Vanskelig å forstå | |
| Ord eller tekst testpersonen stoppet ved | |
| Annet testlederen la merke til | |

<div style="page-break-after: always"></div>

## Del 2: Fasit (bare hos testlederen)

Fra `testdata/testeksempel-01-fasit.xlsx`, arkene Eksepsjoner og Bestillingsforslag.

| Oppgave | Riktig svar | Ikke riktig |
|---|---|---|
| 1 | Én av de fire kritiske delene: **300-003 Hjul**, **300-004 Armlene**, **300-005 Gassfjær** eller **300-006 Stolfot**. Navnet eller varenummeret holder | Bare eksepsjonstypen eller antallet («fire kritiske deler»). Kjente feilsvar som noteres: 100-002 Kontorstol Basic og 300-008 Trekk |
| 2 | Hjul har «Bestilling forsinket» i uke 1. Løst når både A og B i rubrikken er dekket (del 3) | Se rubrikken |
| 3 | **25 rygger**, frigivelse i **uke 2** (300-002 Rygg). Begge må være riktige | Uke 3, som er uka ryggene kommer. Andre mengder fra senere uker (20, 35 …) |

Meldingen i appen for hjul: «Lager blir -20 i uke 1. Bestillingen på 50 måtte vært frigitt i uke 0, før horisonten. De 50 er forfalt og tatt med i frigivelsen på 175 i uke 1, men kommer tidligst i uke 2. Leveranse til kunde blir forsinket.»

## Del 3: Rubrikk for oppgave 2

Vurderes av to gruppemedlemmer hver for seg, ut fra det ordrette svaret i skjemaet. Skriv derfor svaret så ordrett som mulig. Ingen av dem er testlederen for den testpersonen, hvis det lar seg gjøre.

| Del | Må være med (med egne ord) | Eksempler på godkjent |
|---|---|---|
| **A. Hva som er galt** | Kari er for sent ute med å bestille hjul, så det mangler hjul i uke 1 | «Hjulene skulle vært bestilt før, så det blir for lite i uke 1.» «Lageret går i minus fordi bestillingen kommer for sent.» |
| **B. Hva Kari bør gjøre** | Bestille nå, be om raskere levering eller si fra at leveransen blir forsinket | «Bestille hjul med en gang.» «Ringe leverandøren og få dem fortere.» «Si til kunden at stolene kommer senere.» |

**Ikke godkjent:**

- «Leverandøren er sen.» (Det er Kari som er sen, ikke leverandøren.)
- «Hjulene er ødelagt.»
- En forklaring av bruttobehovet alene.

**Uenighet:** blir de to vurdererne ikke enige etter en kort samtale, avgjør et tredje gruppemedlem. Forslag, ikke avgjort.

| Kode | Vurderer 1: A / B / løst | Vurderer 2: A / B / løst | Enige? | Endelig |
|---|---|---|---|---|
| T1 | | | | |
| T2 | | | | |
| T3 | | | | |
| T4 | | | | |
| T5 | | | | |
| T6 | | | | |
| T7 | | | | |
| T8 | | | | |
