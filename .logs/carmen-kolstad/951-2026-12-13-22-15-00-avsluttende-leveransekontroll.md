# Avsluttende leveransekontroll 13.12

## 2026-12-13 kl. 22:35 — Carmen Kolstad

### Oppgave
Gruppen gjør den avsluttende testingen og leverer mandag 14.12 om kvelden. Carmen ville sikre at alle hennes bidrag som er relevante for leveringen, ligger på main. Kontrollen skulle omfatte:
- lokale brancher og worktrees
- commits som ikke er pushet, og endringer som ikke er committet
- logger som ikke er på main, og `issues.md`
- de fire lokale commitene på `logg/etter-fletting-124`, og Carmen/Branch

Kontrollen skulle skille mellom det som allerede er på main, det som skal inn før levering, og eldre arbeid som ikke skal inn. Etter godkjenning: lag logg 951 og 952, oppdater `issues.md`, commit, push og opprett én avsluttende logg-PR mot main med Idun som gjennomgåer. Ingenting skal slettes eller ryddes, og ingenting flettes før et annet gruppemedlem og Carmen har godkjent.

### Plan
- `git fetch`, deretter `git worktree list`, og sporingsstatus for alle lokale brancher.
- `git status` i alle worktrees.
- Sammenligne loggfilene byte for byte med `origin/main` (`4da1cde`), også loggene som har fått nytt nummer.
- Sjekke status for #136, #137 og #94 med `gh`, og README på main.
- Kontrollere nummerering og relative lenker før push.

### Resultat
**Allerede på main, så ingenting må sikres:**
- **Desktop-worktreen (Carmen/Branch):**
  - De ukommitterte loggene 981 og 985–988 er identiske med main.
  - Logg 980 avviker, men main har den nyeste versjonen, med en ekstra seksjon fra 25.11 kl. 23:40. Den lokale kopien er et eldre utdrag.
- **`G23-logg-carmen-epic-3`:** de ukommitterte loggene 972–975 er identiske med main.
- **Carmen/Branch, 6 commits som ikke er pushet:**
  - Fem av dem er flettinger fra main (#15 og #16).
  - Den sjette, `9189ea4` (logg 979), ligger på main som [971](971-2026-12-10-19-12-00-brukertest-t2-t6-vurderinger.md). Innholdet er det samme, med en merknad om nytt nummer.
- **`logg/correct-course-sm3`:** logg 975 ligger på main som [970](970-2026-12-11-14-53-30-correct-course-sm3.md).
- **`sikkerhet/carmen-for-main-2026-11-22`:** main har en nyere versjon av logg 988, med et tillegg fra 22.11.
- **`logg/fletting-11-12` og `docs/logg-carmen-samling`:** alle loggene er på main (#117 og #124).
- **`issue/29-en-test-per-excelfil`:** flettet som #30, og issue #29 er lukket.
- **`issues.md` i Carmen/Branch og `G23-story-2.2`:** eldre versjoner. Den gjeldende ligger på denne branchen.

**Ikke inn på main, og hvorfor:**
- **Endringer i Carmen/Branch som ikke er committet:**
  - Hva det er: `prd-carmen-utkast.md`, `technology.md`, Carmens UX-arbeid (EXPERIENCE.md, `.memlog.md` og konsept 3), `beslutningsgrunnlag-felles-arkitektur-2026-11-22.md`, `epics-…-carmen/`, `party-mode/` og to mapper med UX-versjoner.
  - Hvorfor: Dette er individuelle utkast og arbeidsmateriale. Main inneholder bare dokumenter gruppen har vedtatt, som arkitekturen fra 22.11 og den felles PRD-en. Å legge inn utkastene ville blande individuelt arbeid med vedtatte, styrende dokumenter.
  - De beholdes lokalt og på `origin/Carmen/Branch`.
- **`epic-3-context.md` i `G23-story-3.2`:**
  - Hva det er: et internt planleggingsnotat på 50 linjer, holdt utenfor #56 med vilje.
  - Hvorfor ikke: Det er ikke et krav. Main har tilsvarende filer for Epic 1 og 2, så det er en liten inkonsekvens, men den påvirker ikke leveransen.
- **To stasher med brief-arbeid fra 23.10:** erstattet av briefen gruppen godkjente.
- **Midlertidige kopier i scratchpad** (`pr125` og `pr126`) og **sikkerhetskopien** `~/Utvikling/G23-logg-backup-2026-12-11/`: beholdes. Ingenting er slettet eller ryddet.

**Inn med denne PR-en:**
- `18118b6`: logg [954](954-2026-12-13-00-02-19-fletting-pr124.md)
- `1a26bb5`: tillegg i [958](958-2026-12-12-19-45-55-gjennomgang-pr125-retro-epic-3-og-f11.md)
- `0a4f2b7` og `da18723`: logg [953](953-2026-12-13-15-57-05-leveringsstatus-13-12.md)
- logg [952](952-2026-12-13-18-24-00-prompteksempler-til-refleksjonsrapporten.md), denne loggen og `issues.md`

**`issues.md`:**
- **Lukket:** #136 og #137, som begge er flettet.
- **Lukket som kontrollert:** logg 980, og de seks commitene på Carmen/Branch.
- **Fått merknad:** `epic-3-context.md`, og ryddingen av de ukommitterte kopiene.
- **Står åpne:**
  - SM-6, med Oda som ansvarlig
  - README-statusen fra Idun (README har fortsatt «Status 12. desember»)
  - fremdriftsplanen, hos Sebastian
  - kravene til refleksjonsrapporten
  - den private claude.ai-siden
  - ryddingen, som skal gjøres etter levering

**Samsvar med kravene:**
- **Sensorveiledningen for del 1:** Sensor bruker siste commit på main før 15.12 kl. 15:00. PR-en må altså flettes før det.
- **PRD og gruppevedtakene:** PR-en endrer bare `.logs/carmen-kolstad/`, ingen PRD, epics eller andre styrende dokumenter. SM-3 er ikke nådd, F11 står som kjent begrensning, og SM-6 er ikke verifisert. Ingen av dem er omtalt som oppfylt.
- **AD-18:** Et annet gruppemedlem gjennomgår før fletting.
- **Leveringsplanen 13.12:** Dette er den ene avsluttende logg-PR-en før levering mandag kveld.

### Åpne punkter
- Logg-PR-en må godkjennes av Idun eller et annet gruppemedlem, og Carmen må gi uttrykkelig godkjenning, før den flettes. Den må flettes før 15.12 kl. 15:00.
- Ryddingen av gamle worktrees, brancher, stasher og sikkerhetskopier gjøres tidligst etter levering, én og én, etter kontroll mot main.

## 2026-12-13 kl. 22:36 — Carmen Kolstad

### Oppgave
Idun har godkjent #143. Før fletting skulle følgende kontrolleres: at reviewen gjelder `1afa498`, at kommentarene er ivaretatt, at kontrollene er grønne, at det ikke er konflikter, og at PR-en bare har de seks filene. Deretter skulle PR-en squash-flettes, og main skulle verifiseres. Ingenting skulle slettes.

### Plan
- Sjekke review, filer, kommentarer og kontroller med `gh`.
- Squash-flette med `--match-head-commit`, uten å slette branchen.
- Sammenligne `.logs/carmen-kolstad/` på main med `1afa498`, og kontrollere nummerering og lenker.

### Resultat
- **Før fletting:**
  - Iduns review: APPROVED på `1afa498` kl. 22:30. Merknaden hennes: «Jeg har ikke kontrollert begrunnelsen for hvert lukket punkt». Den stopper ikke flettingen, og ingen endringer ble bedt om.
  - Ingen kommentarer på enkeltlinjer.
  - Tre Vercel-kontroller er grønne, og PR-en er MERGEABLE/CLEAN.
  - PR-en har seks filer, alle i `.logs/carmen-kolstad/`.
- **Flettingen:** Squash-flettet som `74cdd6d` kl. 22:33 av Carmen. Branchen `logg/etter-fletting-124` er beholdt.
- **Etter fletting:**
  - `.logs/carmen-kolstad/` på main er identisk med `1afa498`.
  - Mappen har 49 logger (951–999) uten doble nummer.
  - Ingen av de 228 relative lenkene er brutt.
  - `issues.md` på main har 26 åpne og 133 lukkede punkter.
- **Lokalt innhold:** Utenom denne seksjonen og `issues.md`, der logg-PR-punktet nå er lukket, er det ikke noe innhold som bare ligger lokalt og er relevant for leveringen. Alt annet lokalt er kontrollert i seksjonen over.
- Ingen brancher, worktrees, stasher eller sikkerhetskopier er slettet.

### Åpne punkter
- Ingen nye. Ryddingen etter levering og punktene som ligger hos andre (SM-6, README-statusen, fremdriftsplanen og kravene til rapporten) står fortsatt åpne i `issues.md`.
