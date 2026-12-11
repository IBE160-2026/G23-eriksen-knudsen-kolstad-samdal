# UX: samlet prototype og Design B etter gruppemøtet 16.11

## 2026-11-16 kl. 18:47 — Carmen Kolstad (etterdokumentert 2026-11-22)

> **Skrevet i ettertid 2026-11-22 kl. 22:06**, ut fra commits, README-filene i prototypemappene og filtidene. Det ble ikke skrevet sesjonslogg samme dag. Prompter, mellomsteg og hvilke forslag fra Claude Code som ble endret eller avvist, er ikke dokumentert og er derfor ikke tatt med.

### Oppgave
Ifølge README-filene og commit-meldingene ble det 16.11 laget tre UX-prototyper. Den første er ifølge commit-meldingen laget etter gruppemøtet samme dag. De tre er: et første forsøk på å slå sammen Carmens og Sebastians UX-forslag, en versjon av Carmens mørke Design B tilpasset PRD-en, og en Design B med «Ny kjøring» fra Odas prototype v2. Selve forespørslene til Claude Code er ikke lagret.

### Plan
Ikke dokumentert. README-filene viser fremgangsmåten i ettertid:
- Ta utgangspunkt i eksisterende prototyper og UX-utkast, og la originalene stå uendret.
- Bruke tall fra de håndkontrollerte fasitene (testeksempel 01–03) i stedet for ekte beregning.
- Legge uavklarte valg under «Prototypevalg» i stedet for å avgjøre dem (den samlede prototypen).

### Resultat
Tre commits på Carmen/Branch, alle med `Co-Authored-By: Claude Opus 5.5`:

| Commit | Tid | Mappe | Innhold ifølge commit og README |
|---|---|---|---|
| `c834a94` | 18:47 | `ux/samlet-prototype-2026-11-16/` | Samlet prototype fra Carmen og Sebastian. README: «På gruppemøtet 16.11.2026 besluttet gruppen å undersøke om Carmens og Sebastians UX-forslag kan slås sammen til én felles COSI-MRP-prototype.» Tabell over hva som er hentet fra hvem. Innlogging og bedriftskonto fjernet («punkt 10 fra møtet»). Fire uavklarte valg under Prototypevalg |
| `a0b49f5` | 19:29 | `ux/design-b-prd-2026-11-16/` | Kopi av den mørke Design B (`demo-2026-11-16/`), tilpasset PRD-en: én resultatside, samlet liste over bestillingsforslag med ukefilter, eksepsjoner i riktig celle, forklaringspanel ved tabellen, ukeplan som valgfri seksjon. README: «Carmen og Oda har foreslått at Carmens mørke Design B skal være grunnlaget for appen.» Originalen er ikke endret |
| `cb65aea` | 21:46 | `ux/COSI-MRP-UX-v3-Design-B/` | Design B med «Ny kjøring» i tre steg og «Hva vil du beregne?» fra Odas prototype v2 (FR-30). README: «Carmen har valgt denne versjonen som retningen videre. Den er ikke formelt godkjent av hele gruppen ennå.» |

- **Bare lokalt, ikke i Git:** `ux/design-b-v2-2026-11-16/` (filtid 16.11 kl. 21:35). README sier at den bygger på `design-b-prd-2026-11-16/` og Odas prototype v2 (`origin/Oda/Branch`, `4cfb393`). Den ser ut til å være et mellomsteg før `cb65aea`, men det er ikke dokumentert.
- **Status da:** alle tre er merket som forslag, ikke gruppevedtak. Simulerte resultater, ingen ekte lesing av Excel eller MRP-beregning.
- **Uavklart ifølge README-filene:** «Kritiske deler» eller «Krever oppfølging», typenavn eller vanlig språk først i eksepsjonene, mørk eller lys retning, ukefilterets startvalg, hvor Endringer skal stå, ukeplanen mot FR-17, og om introduksjonssiden og nye ord skal inn i PRD-en og ordbanken.

**Hva som skjedde senere (dokumentert andre steder):**
- Odas prototype v3 kom i main 19.11 (PR #15). 22.11 meldte Carmen at gruppen har valgt den som felles UX-grunnlag. Se [986](986-2026-11-19-21-35-09-nyeste-ux-oda-v3-med-design-b.md) og [985](985-2026-11-22-22-06-00-felles-arkitektur-og-ux-vedtak-22-11.md).
- Gruppen godkjente avklaringene 22.11 (Odas README på Oda/Branch): «Kritiske deler» (U3), typenavnet først (U2), lys som standard med mørk som valg (U7), «Alle uker» (U4) og ingen ukeplan (U5). PR #16 førte inn de som krevde endring i PRD, addendum og ordbank (blant annet U5 og U3).
- Felles EXPERIENCE.md og DESIGN.md ble lagt i main av Oda 22.11 (PR #17, `bce2413`). Ifølge `kilder.md` er grunnlaget Carmens UX-dokumenter fra 12.11 med Odas endringer 22.11, og de er lagt på main «etter Odas godkjenning».

### Åpne punkter
- Ingen nye. Punktene i README-filene er avgjort 22.11 (se over). Tilsvarende punkter i `issues.md` er ikke lukket i denne omgang.
