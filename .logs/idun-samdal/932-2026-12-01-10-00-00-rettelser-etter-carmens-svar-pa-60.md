# Rettelser etter Carmens svar på #60: hennes regel, forslag i stedet for avgjort, ny kontroll

## 2026-12-01 kl. 10:00 — Idun-Samdal

### Oppgave
Bruke Carmens regel i #60, rette alt hun listet, og sette Carmen og Oda til ny kontroll.

### Resultat
- **#60** (`0a9f3fc`): dokumentet skrevet om. Regelen er at en avgjørelse er tatt når de som skal godkjenne har sagt ja og det står med dato (D1, D5 og G1 krever Carmen, Idun og Oda). «To av tre holder» er fjernet. Frister: D/K 2.12, navn 3.12, del 4 4.12. A1 er tatt ut (min feil: kap. 12 har allerede «Godkjent av gruppen»). K2/V1, V2 og V10 står som forslag som endrer 2.10, med kantfargeregelen. B7 (ingen opptak, samtykke til å delta og anonyme notater), B8 (branch når 3.2, 3.3 og rettelser fra 3.4 er flettet), T1 (NVDA også i Edge) og navnebehov for T1–T3, B4, B6, B11 er ført inn. PR-beskrivelsen er byttet ut.
- **#57** (`bc6051a`): spec rettet (linjene om «som før», «merke»-formatet, V1/V2/V10 som forslag). **#59** (`7e2a65c`): B7 og B8, og EXPERIENCE.md linje 371 rettet likt.
- **Kode** (lokal, `tmp/3.3-pa-3.2`, `0487a5a`): felles `hoppEksepsjon` for hopp og kantfarge i kritiske deler (300-022 i 04 får kritisk kant, ikke lilla). 1497 vitest og 342 e2e grønne.
- Kommentar på #57, #59 og #60, og Carmen og Oda satt til ny kontroll på alle tre. #60 har også Sebastian som reviewer fra før.

### Åpne punkter
- Oda må svare på D1, D5, G1 og K2/V1 før #56 kan flettes. Idun må bekrefte D1, D5 og G1.
- Navn for T1–T3, B4, B6 og B11 innen 3.12.
- Koden til 3.3 pushes (rebase på main) etter at #56 er flettet.
