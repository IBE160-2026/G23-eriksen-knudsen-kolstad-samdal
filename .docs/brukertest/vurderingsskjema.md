---
title: 'COSI - MRP: vurderingsskjema for brukertesten'
status: forslag, til godkjenning i gruppen innen 4.12 (PRD §9 nr. 4)
created: '2026-11-30'
updated: '2026-11-30'
language: nb
author: Sebastian (med Claude Code)
---

# Vurderingsskjema

Skjemaet skrives ut én gang per test. Fasiten skrives ut på et eget ark som testpersonen ikke ser.

## Skjema

**Kode:** T__ (prøvetest: P) **Dato:** ______ **Testleder:** ______

**Bakgrunn** (sett ring): innkjøp eller produksjonsplanlegging: ingen / noe / mye. Excel: lite / middels / mye. Fag: ______

| | Svar (ordrett) | Tid | Løst? | Hvor lette testpersonen? Fikk testpersonen hjelp? |
|---|---|---|---|---|
| **1** Kritisk del | | | ja / nei | |
| **2** Eksepsjon for hjul | | | vurderes etterpå | |
| **3** Rygg: antall og uke | | | ja / nei | |

**Annet testlederen la merke til** (også svar på spørsmålene etter oppgavene):

<div style="page-break-after: always"></div>

## Fasit (eget ark)

En oppgave er løst når svaret er riktig innen 3 minutter, uten hjelp (SM-3). Fasiten kommer fra `testdata/testeksempel-01-fasit.xlsx`.

| Oppgave | Riktig | Ikke riktig |
|---|---|---|
| 1 | Hjul, Armlene, Gassfjær eller Stolfot (navn eller varenummer) | Bare «fire kritiske deler». Kontorstol Basic. Trekk |
| 2 | Både A og B under | Se under |
| 3 | 25 rygger, uke 2 | Uke 3 (da kommer ryggene). Andre antall |

**Oppgave 2** vurderes etterpå av to gruppemedlemmer hver for seg, ut fra det ordrette svaret. Svaret er riktig når det dekker både A og B, med testpersonens egne ord:

- **A. Hva som er galt:** Kari er for sent ute med å bestille hjul, så det mangler hjul i uke 1.
- **B. Hva Kari bør gjøre:** bestille nå, be om raskere levering eller si fra at leveransen blir forsinket.

Ikke godkjent: «Leverandøren er sen», «Hjulene er ødelagt» eller bare en forklaring av bruttobehovet. Blir de to ikke enige, avgjør et tredje gruppemedlem.
