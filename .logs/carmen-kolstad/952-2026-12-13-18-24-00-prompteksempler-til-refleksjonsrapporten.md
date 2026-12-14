# Prompteksempler til refleksjonsrapporten

## 2026-12-13 kl. 22:30 — Carmen Kolstad

### Oppgave
Carmen ba om et representativt utvalg av sine egne prompter gjennom hele COSI-MRP-prosjektet til bruk i refleksjonsrapporten. For hvert eksempel ville hun ha den ordrette prompten, dato og kilde, konteksten, hva Claude gjorde og hvordan hun fulgte opp. Promptene skulle ikke rekonstrueres, og ordrette prompter skulle holdes atskilt fra sammendrag i loggene. Etterpå ba hun om en kontroll av et utkast til avsnittet om utviklingsfasene og av hvordan ett av eksemplene var brukt i rapportteksten. Ingen filer skulle endres.

### Plan
- Hente ut promptene fra prompthistorikken til Claude Code (`~/.claude/history.jsonl`, med limt inn tekst fra `~/.claude/paste-cache/`), og bare for COSI-mappene.
- Hente Claudes svar fra samtaleutskriftene (`~/.claude/projects/…/*.jsonl`) der de finnes, og ellers fra sesjonsloggene og git-historikken.
- Velge eksempler fordelt over prosjektperioden, og merke tydelig hva som er ordrett og hva som er sammendrag.
- Kontrollere rapportteksten mot README, Sprint Change Proposal 11.12, loggene og samtaleutskriften fra 30.11.

### Resultat
- **Kildene og hullene:**
  - Prompthistorikken har omtrent 400 COSI-prompter fra 13.09 til 13.12.
  - Samtaleutskrifter med Claudes svar finnes bare fra 25.11. For september og oktober bygger «hva Claude gjorde» på commits og logger, eller på Carmens neste prompt, og det er merket i hvert eksempel.
  - 21 limte tekster er ikke bevart.
  - Fra UX- og arkitekturarbeidet 14.–24.11 finnes ingen ordrette prompter i historikken. Det arbeidet er bare dokumentert i loggene 985–993.
  - Samtaler i claude.ai og ChatGPT er ikke tilgjengelige herfra.
- **Utvalget:** 19 eksempler ble presentert i chatten, med disse temaene:
  - prosjektstart og Product Brief 13.09 (commits `75420a5` og `a022614`)
  - Success Criteria 01.10 og den faste arbeidsrammen 13.10
  - forutsetningen om mottak i øvingseksempelet 13.10 (`657768a`)
  - at gruppens brief gikk foran Carmens egen versjon, 23.10
  - at en commit ble stoppet, og at fasiten ble kontrollert for hånd (`abff349`)
  - claude.ai-siden som ble publisert ved et uhell 27.10 (logg [998](998-2026-10-28-00-44-07-prd-carmen-utkast.md))
  - sporbarheten i PRD-utkastet 28.10
  - flettekonfliktene 30.10, UX og arkitektur (logg [988](988-2026-11-21-14-52-55-arkitektur-ad1-ad8-og-spine.md)) og høydekravet 26.11
  - den kritiske gjennomgangen av reviewfunnene 30.11 og den manuelle tastaturtesten 03.12
  - den blinde B5-vurderingen 10.12, Correct Course 11.12 og beslutning 2, der Carmen gikk imot Claudes anbefaling
  - F11 12.–13.12 og konsistenskontrollen 12.12
- **Utviklingen i promptene:**
  - Median lengde var omtrent 320 tegn i september og omtrent 670 tegn i desember. Den lengste prompten Carmen skrev selv, var omtrent 3200 tegn.
  - Promptene gikk fra å be om tekst til å bygge inn godkjenningsporter.
  - Rettelsene gikk fra språket til det teksten påsto.
  - Carmen gikk fra å godta Claudes forslag til å vurdere selvstendig og gå imot anbefalingen når grunnlaget ikke holdt.
- **Kontroll av rapportteksten «2.4 Utviklingsfaser»** (bare råd i chatten, ingen filer endret):
  - Epics og stories bør komme etter arkitekturen, i samme rekkefølge som README beskriver BMAD.
  - Fase 2 manglet arkitekturen: tre individuelle arkitekturer og den felles arkitekturen vedtatt 22.11, med AD-1–AD-18.
  - Fase 4 må si at SM-3-målet ikke ble nådd, at endringene ikke er testet på nye testpersoner, og at T6 er holdt utenfor statistikken.
  - Sebastians sitat må han bekrefte selv.
  - Det ble foreslått språkrettelser, blant annet «etniske» → «etiske».
- **Rettelse av eksempelet fra 30.11:** Rapportteksten sa at kontrollen av de 11 avviste funnene avdekket feilen med ukeoverskriften. Samtaleutskriften viser noe annet:
  - Alle 11 avvisningene holdt.
  - Feilen ble funnet av testen av skjermstørrelser i den samme prompten (punkt 4), og var ny i Story 3.2.
  - En omskrevet tekst ble foreslått, med kilde i logg [976](976-2026-11-30-23-17-47-story-3-2-forklaringspanelet.md).
- Uttrekket ligger bare i en midlertidig scratchpad-mappe. Ingen filer i repoet ble endret i denne delen av økten.

### Åpne punkter
- Sebastians prompt i rapporten (fase 2) må bekreftes som ordrett av Sebastian, med dato og kilde.
- Kravene til refleksjonsrapporten står fortsatt åpne (se [leveringsstatus-13-12](953-2026-12-13-15-57-05-leveringsstatus-13-12.md)).
