# Rettelser i Story 2.4 (PR #46) etter Carmens gjennomgang

## 2026-11-27 kl. 09:00 — Idun-Samdal

### Oppgave
Behandle Carmens gjennomgang av PR #46 (Story 2.4, teksten til eksepsjonene): F1 (forklaringen av lagerbeholdning), F2 (ordet «horisonten» i «Hvorfor:») og F3 (sikkerhetslager), pluss regresjonstester.

### Plan
- F1: forklaringen må stemme også når fremskyndede mottak påvirker tallet i tabellen. F2: «Hvorfor:» uten «horisonten» (EXPERIENCE.md). F3: skille lager under 0 fra lager under sikkerhetslageret i Mottak forsinket.
- Regresjonstester med tallene fra fasitene, og mutasjonskontroll.

### Resultat
- F1: for 300-026 i testeksempel 04 viser tabellen −30, lavere enn disponibel −10, fordi mottaket på 30 er fremskyndet og ikke kommet. `Eksepsjon` har ikke tabellens tall, og et nytt felt krever en `typer.ts`-endring (AD-3). `eksepsjoner.melding(e, tabellverdi?)` tar derfor tabellens tall som valgfritt argument. Med det sier teksten høyere eller lavere og hvorfor (R = disponibel + forfalt − tabellverdi). Uten det påstår den verken høyere eller lavere, bare at tallet kan avvike.
- F2: «Hvorfor:» for Ledetid og Kanseller mottak bruker «planen» og «ukene planen viser». Melding for Ledetid sier «Eksepsjonen gjelder bare innenfor horisonten.» (kravet i AC). Testen sjekker at «Hvorfor:» aldri har «horisont» for noen eksepsjon og delstype.
- F3: Mottak forsinket sier «Lageret ville kommet under sikkerhetslageret på 10 …» eller «Lageret ville gått under 0 …».
- Tester: 1024/1024. Tabellforklaringen er testet mot tall skrevet av fra Fasittabell (Hjul, Armlene, Ryggtrekk, Låseskive, Skruesett M8). Mutasjonskontroll av de nye reglene: 13 mutasjoner, 12 fanget (første kjøring hadde ett ekte hull, «høyere, men delvis trukket fra», som fikk en test). Den ene som overlever er ekvivalent (`setning()` bruker ikke tabellverdien).
- Commit `c8fdb39`, vanlig push, svar postet, og Carmen er bedt om ny gjennomgang. Det gjelder også hennes merknad om fletting: #46 bygger på #38 og kolliderer med #39 og #42 i `nb.ts`. Konfliktene er kjente.

### Åpne punkter
- #46 venter på ny gjennomgang av Carmen. Den er stablet på #38.
- Den som kaller `melding` (Story 2.10 og forklaringspanelet i Epic 3) bør gi tabellens tall (`DelResultat.forventetLagerbeholdning[uke − 1]`), så forklaringen blir presis.
- Når #45 er flettet: legg inn en test som kjører meldingene for alle eksepsjonene i testeksempel 01–05 gjennom den ekte kjeden og sjekker tabellens tall automatisk.
