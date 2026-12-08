# Story 2.6: Toppen av Resultat

## 2026-11-26 kl. 20:32 — Idun-Samdal

### Oppgave
Planlegge rekkefølgen og det parallelle arbeidet i Epic 2, og så bygge Story 2.6 (Toppen av Resultat): seksjonsmeny, tallbokser, «Slik leser du resultatet» og de tre tomme seksjonene. Deretter sette den til kontroll hos Carmen.

### Plan
- Les Epic 2 i `.docs/planning-artifacts/epics.md`: beregningskjernen (2.1 → 2.4) og skjermene (2.6 → 2.11) er to spor, og de møtes i 2.5.
- Bygg 2.6 mot eksempeldata fra fasit 01 (`tests/domene/typer-eksempler.ts`), siden `kjoring.resultat` er `null` til 2.5.
- Følg DESIGN.md og EXPERIENCE.md (UX-DR14–UX-DR16, UX-DR2).
- `bmad-build` startet ikke (manglende konfigurasjonsverdi `communication_language`), så jeg gikk rett på koden uten spec-fil.
- Gren fra `origin/main` (ikke `Idun/Branch`, som ligger langt foran), én commit, PR med Carmen som reviewer.

### Resultat
- Nye filer i `src/ui/resultat/`: `Resultatside.tsx`, `Seksjonsmeny.tsx`, `Tallbokser.tsx`, `SlikLeserDu.tsx`, `seksjoner.ts`.
- Endret: `Resultat.tsx` (viser `Resultatside` når `kjoring.resultat` finnes, ellers den gamle meldingen), `Kjoringslinje.tsx` (tar imot `meny` og `ref`), `src/tekster/nb.ts` (tekster og `formaterTall` med hardt mellomrom og «−»), `src/ui/felles/sider.css`.
- Tester: `tests/ui/resultat-toppen.test.ts`, `tests/tekster/nb-tall.test.ts`, `e2e/resultat-toppen.spec.ts` (`test.fixme` til 2.5). `vitest` 980/980, `tsc`, `oxlint --deny-warnings` og `npm run build` uten feil. Playwright er ikke kjørt.
- Commit på `story/2.6-toppen-av-resultat`, pushet. PR: https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/38 (reviewer: carmenkolstad).
- Rekkefølge i Epic 2: A (kjerne) 2.1 → 2.2 → 2.3 → 2.4 → 2.5. B (skjerm) 2.6 → 2.7 → 2.8 → 2.9. 2.10 og 2.11 kan lages parallelt etter 2.6 og 2.7. 2.8 må gjøres før 2.9.

### Åpne punkter
- PR #38 venter på Carmen. Ikke flett før hun har godkjent.
- Skru på Playwright-testene i `e2e/resultat-toppen.spec.ts` (fjern `fixme`) når Story 2.5 er flettet inn, og godkjenn skjermen mot testeksempel 01. Rulling, fokus, `aria-current` og stilene er ikke prøvd i en nettleser.
- Kontroller tallboksene og seksjonsmenyen i mørk visning (`summary-*`-tokenene), og legg tekstparene i `tests/ui/tokens.test.ts`.
- Ordlyden i tallboksene og «Slik leser du resultatet» er mine forslag. Gruppen bør bekrefte den, helst i prøvetesten.
- `bmad-build` starter ikke: konfigurasjonen mangler `communication_language`.
