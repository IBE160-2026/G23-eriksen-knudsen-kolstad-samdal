# Spec for Story 3.1 etter Sebastians kommentar (PR #53)

## 2026-11-30 kl. 23:50 — Idun-Samdal

### Oppgave
Se på SebbaMRs gjennomgang av spec-en for Story 3.1 (utkast-PR #53) og rette den.

### Resultat
- SebbaMR støtter V1–V3, V5 og V6 og endret V4. Jeg sjekket funnene hans mot `netting.ts`, og de stemmer. Alle sju punkter og småtingene er i spec-en og pushet (`43ff973`).
  1. **Forventet lagerbeholdning:** «disponibel beholdning» er verdien *før* mottaket fremskyndes (`netting.ts:126`), så Gassfjær uke 3 ga feil tall. Lag 2 bruker nå cellenes egne tall (forrige uke + planlagte mottak − bruttobehov + planlagt ordremottak), og alle fire tallene har en celle å lenke til. «Never» tillater regnestykket.
  2. **Nettobehov:** kjernens tall brukes, og tall som avviker fra cellene deles opp. Steget i uka mottaket fremskyndes til skrives ut, ett steg per mottak.
  3. **EXPERIENCE-teksten** for fremskyndet mottak er beholdt (med «Det forutsetter at leverandøren kan levere tidligere») og bare brukt for lag 1 i tre rader. V4 er omskrevet.
  4. **Bøying:** beskrivelsen settes inn som den står i Excel, bare uke/uker bøyes.
  5. **Testeksempel 04:** 300-028 uke 2 og 300-026 uke 1. Forfalt-teksten gjenbruker `tabellforklaring` fra 2.4.
  6. Ferdigproduktet: «Prognostiserte behov (arket MPS) er N i uke t».
  7. Forfalt frigivelse viser hvor 125 kommer fra, og den forfalte mengden lenker til ordremottaket.
- To av Odas rettelser fra 30.11 er erstattet av løsningen til Sebastian (`null` for disponibel beholdning og leddet «fremskyndede mottak som ikke er kommet»). Det er sagt i svaret og i endringsloggen. Endringsloggen står nå utenfor den frosne blokken.
- Eksemplene fra Sebastian (Gassfjær uke 4, 300-026) er ikke kontrollert av meg ennå. De kontrolleres i testene.
- SebbaMR er bedt om ny gjennomgang.

### Åpne punkter
- Spec-en er godkjent av Carmen og Oda (før Sebastians endringer). Sebastian må se på den, og Oda bør se at hennes rettelser er byttet ut.
- Når spec-en er godkjent: bygg `forklarCelle` og `forklarRad` med testene på `story/3.1-forklaringstekster` og gjør PR #53 om fra utkast. `tabellforklaring` må eksporteres fra `nb.ts`.
