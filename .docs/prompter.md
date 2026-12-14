# Prompter og KI-styring

Et utvalg av prompter fra utviklingen av COSI - MRP, med hva de førte til. Sensorveiledningen ber om lagrede prompter og eksempler på at gruppen har presisert, avvist, rettet eller forbedret forslag fra KI. Fullstendigere spor av arbeidet ligger i [sesjonsloggene](../.logs/).

Promptene er gjengitt ordrett, med skrivefeil. «KI svarte» er et kort sammendrag.

## Slik legger du inn dine prompter

1. Hent siste versjon og lag en egen branch: `git fetch`, så `git switch -c docs/prompter-<navn> origin/main`.
2. Skriv bare under din egen overskrift, så unngår vi konflikter.
3. Bruk malen under. Kopier prompten ordrett, og lenk til en PR, commit eller fil som viser resultatet.
4. Sjekk at prompten ikke inneholder passord, nøkler eller private opplysninger.
5. Lag en pull request mot `main`. Fristen er 15.12 kl. 15:00.

```markdown
**1. Kort tittel** (dato)

> Prompten, ordrett

- **KI svarte:** kort sammendrag.
- **Vår styring:** hva du presiserte, avviste, rettet eller godtok.
- **Resultat:** lenke til PR, commit eller fil.

Skrevet til: verktøyet du brukte.
```

## Idun

Skrevet til Claude Code.

### Planlegging og beslutninger

**1. Felles arkitektur fra tre forslag** (22.11)

> Kan du lage en ny arkitektur bassert på sammenligningen. Der det er to arkitekturer som er like kan du velge der. Der det er 3 ulike så må vi bestemme det i gruppen. La oss også bruke React og SheetJS CE

- **KI svarte:** laget et utkast til felles arkitektur, med de uavklarte valgene som egne punkter til gruppen.
- **Vår styring:** regelen for hva KI kunne velge selv, og hva gruppen måtte avgjøre, ble satt i prompten. Jeg svarte på punktene E-1 til E-6 samme kveld.
- **Resultat:** [den vedtatte arkitekturen](planning-artifacts/architecture/architecture-COSI%20-%20MRP-2026-11-22-vedtatt/arkitektur.md), vedtatt 22.11.

**2. Utfordre et forslag før jeg godtar det** (23.11)

> 1. Hvis det gir samme svar i alle testeksemplene så ser jeg ikke noe grunn til å endre? Er det noen som forstår hvorfor den ikke har fått for det akseptkriteriet sier?
> 2. Hvor står A og B? Hvorfor bør slike filer avvises?
> 3. Endre PRD til å si tydelig at det er ritkig?

- **KI svarte:** forklarte at de to måtene å regne lavnivåkode på bare gir ulikt svar i et sjeldent tilfelle, og at akseptkriteriet da kunne gi feil plan uten at appen sa fra.
- **Vår styring:** jeg ba om begrunnelsen før jeg tok stilling, og svarte deretter «Behold lengste vei».
- **Resultat:** ny definisjon i arkitekturen (AD-6) og ordbanken, og skarpere tester, i [#26](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/26) (`dc2756d`, `7ea4d9f`).

**3. Rekkefølge og parallelt arbeid** (26.11)

> epic 2 hva rekkefølge kan ting lages i og hva kan lages paralelt?

- **KI svarte:** delte Epic 2 i et spor for beregningskjernen og et for skjermene, som møtes i Story 2.5.
- **Resultat:** skjermene ble bygd mot eksempeldata mens kjernen ble laget ([retrospektiven for Epic 2](implementation-artifacts/epic-2-retro-2026-12-01.md), funn F3).

**4. Gruppens regel foran KI sitt forslag** (1.12)

> Bruk Carmens regel, og rett alt, sett til ny kontroll for både carmen og oda

- **KI svarte:** skrev om dokumentet med Carmens regel, fjernet sitt eget forslag om at to av tre godkjenninger holder, og tok ut et punkt fordi forslaget var feil.
- **Resultat:** [#60](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/60), gruppens avklaringer for Epic 3.

### Kontroll og retting

**5. Spørre hvorfor KI gjorde noe jeg ikke ba om** (23.11)

> hvorfor er 1.8 laget ikke i min branch? den skulle kun lages der når jeg ba deg om det sist

- **KI svarte:** hadde ikke tilgang til den forrige økten, men viste fra git at arbeidet lå på en egen branch.
- **Vår styring:** jeg spurte, og git ble brukt til å kontrollere hva som faktisk var gjort.

**6. Kontrollere en påstand om at noe er ferdig** (3.12)

> er dette gjort?
>
> Rydd før testbygget: endringene som ble etterspurt i #48, favicon som gir 404, og småpunktene fra #53 (−20 og stor forbokstav i delnavn).

- **KI svarte:** to av tre var gjort. Småpunktene fra #53 sto bare som kjente punkter.
- **Resultat:** rettet i [#74](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/74).

**7. Korrigere KI med det jeg vet om eget arbeid** (8.12)

> radene for prd, arkitektur, epic, testing og readme er timme. har du jobbet med noen av dem og vil stå der må det føres inn. Vet du ikke det?

- **KI svarte:** undersøkte git-historikken og anbefalte at jeg sto på arkitektur og testing, med forbehold om at commits ikke viser hvem som har diskutert og bestemt.
- **Resultat:** ført inn i fremdriftsplanen etter at gruppen var enig ([#94](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/94) og [#144](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/144)).

**8. Godkjenne med forbehold** (8.12)

> ja, godkjenn #98 med forbehold om de to endringene og legg tekstene som forslag

- **KI svarte:** godkjente med de to tekstforslagene, og gjorde oppmerksom på at GitHub ikke håndhever et forbehold.
- **Resultat:** begge tekstene («Beregn» og «Varene kommer når ledetiden er gått») står i appen ([#98](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/98)).

**9. Min vurdering i brukertesten** (10.12)

> jeg mente 2 min og 59 seksunder. Satt F1 da jeg ikke føler testpersonen løste oppgaven.

- **KI svarte:** rettet kommentaren og notatene slik at min begrunnelse sto der, og lot utfallet stå som uavklart til gruppen hadde avgjort.
- **Vår styring:** KI skal ikke avgjøre vurderingen. Gruppen avgjorde senere at oppgaven var løst, og uenigheten min står i [resultatet fra brukertesten](brukertest/brukertest-resultat.md).
- **Resultat:** [#105](https://github.com/IBE160-2026/G23-eriksen-knudsen-kolstad-samdal/pull/105).

## Carmen

_Fylles ut av Carmen._

## Sebastian

_Fylles ut av Sebastian._

## Oda

_Fylles ut av Oda._
