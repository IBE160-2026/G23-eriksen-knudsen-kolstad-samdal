# Vurdering-ledetid-hoppmal

## 2026-12-01 kl. 19:53 — Odawol

### Oppgave
Før kontrolltesten av Epic 2: vurdere punkt 6 i Sebastians gjennomgang av #42 (hoppet fra kritiske deler lander i delens felt når delen også har Ledetid overskrider horisont) og gi en anbefaling til gruppen.

### Plan
- Lese #42 (Sebastians punkt 6, Iduns svar, Odas godkjenning), punkt 8 i #44 («! N forfalt») og V1/V2 i spec-utkastet for 3.3 (#57).
- Se på koden for hoppmålet (`hoppPlass` i `src/ui/resultat/tabell-modell.ts`, venstrekanten i `KritiskeDeler.tsx`) og hva panelet i 3.2 viser for delens felt.

### Resultat
Anbefaling (ikke vedtatt, ingen kode endret):
- **Hoppet lander på første eksepsjon med en celle.** Ledetid overskrider horisont er målet bare når den er delens eneste eksepsjon. Sorteringen i arkitektur kap. 4 beholdes; bare valget av hoppmål endres.
- **Venstrekanten i kritiske deler følger hoppmålet**, så fargen viser det Kari lander på (rød for 300-022 i 04, ikke lilla).
- **«! N forfalt» lander på eksepsjonen med det forfalte** (Sebastians forslag i #44): `hoppTilDel` får en valgfri eksepsjon/kode.
- Begrunnelse: Ledetid er en advarsel om kjøringen (for kort horisont), ikke en handling for delen; den er fortsatt synlig som merke på linjen og i delens felt. Med kort horisont får mange deler Ledetid, og da ville alle hopp lande i delens felt. Panelet for delens felt viser Ledetid øverst, så 3.3 ville åpne med feil melding øverst.
- Endringen er liten (`hoppPlass`, kanten, ett nytt argument) og kan tas i 3.3, som uansett endrer `hoppTilDel`.

### Åpne punkter
- Gruppen vedtar anbefalingen (eller noe annet) for punkt 6 i #42, punkt 8 i #44 og V1/V2 i #57; svaret føres i alle tre PR-ene.
- Ved vedtak: oppdater epics.md (AK i Story 2.10 og 3.3 om «tidligste eksepsjon»), DESIGN.md (`edge` på linjen i kritiske deler), kommentaren i `hoppPlass` og testene for 300-022 i 04 og 300-005 i 02.
