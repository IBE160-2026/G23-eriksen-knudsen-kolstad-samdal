// Styringen av én kjøring (Story 1.10, AD-5, AD-12): starter worker-en, venter på svaret og gjør det om til
// en `Kjoring` eller en feil. Bare denne fila kjører en kjøring.
//
// - Én kjøring om gangen: et nytt kall mens en kjøring pågår, starter ingen ny (AD-12).
// - Har worker-en ikke svart innen 30 sekunder, stopper styringen den med `terminate()` og gir uventet feil (AD-5).
// - En worker som krasjer (`error` eller `messageerror`), og et svar styringen ikke forstår, gir uventet feil.
// - Ved gyldig svar lages `Kjoring`, den gis til tilstanden, og appen går til `#/resultat`. Tidspunktet settes her, ikke i kjernen (AD-2).
// - Alt utenfra (worker, tidtakere, klokke, tilstand og navigering) kommer inn som parametre, så fila kan testes
//   med en falsk worker og falske tidtakere.
//
// Statusmeldingene («Leser filen …» og «Beregner …») og feilmeldingene hører til Story 1.11. Denne fila gir
// feilene tilbake som en verdi, så skjermen kan vise dem.
//
// Lagringen (Story 4.1, AD-12 steg 3 og 6): med bestillingsplan leses forrige utdrag for ferdigproduktet, og det nye
// lagres som siste steg før kjøringen gis til tilstanden. Valideringsfeil, filfeil, uventet feil og tidsgrense lagrer
// ingenting (FR-4, NFR-9). Finnes et forrige utdrag, sammenlignes det med det nye (steg 4, Story 4.3).

import type { Dispatch } from 'react'
import type { Filfeil, Kjoring, LagretKjoring, Lagringsstatus, Sammenligning, Valg, Valideringsresultat } from '../domene/typer.ts'
import { sammenlign } from '../domene/sammenlign.ts'
import { lagUtdrag } from '../domene/utdrag.ts'
import { gjenopprettForrige, lagreKjoring, lesLagretKjoring, type Kjoringslager, type Lagringssvar } from '../lagring/lagrede-kjoringer.ts'
import { erWorkerSvar, type WorkerInn, type WorkerSvar } from '../worker/meldinger.ts'
import type { Handling } from './tilstand-handlinger.ts'

/** Tiden worker-en har på seg (AD-5). */
export const TIDSGRENSE_MS = 30_000

/** Adressen appen går til når en kjøring er ferdig (AD-13). */
export const RESULTAT_ADRESSE = '#/resultat'

/** Den delen av en `Worker` styringen bruker. En falsk worker i testene har de samme medlemmene. */
export interface WorkerGrensesnitt {
  onmessage: ((hendelse: { data: unknown }) => void) | null
  onerror: ((hendelse: unknown) => void) | null
  onmessageerror: ((hendelse: unknown) => void) | null
  postMessage(melding: WorkerInn, overfor: Transferable[]): void
  terminate(): void
}

export type KjoringAvhengigheter = {
  lagWorker: () => WorkerGrensesnitt
  /** `setTimeout` i nettleseren, en falsk tidtaker i testene. */
  settTidsgrense: (kall: () => void, millisekunder: number) => unknown
  fjernTidsgrense: (id: unknown) => void
  /** Tidspunktet nå som ISO 8601-tekst (AD-2, AD-4). */
  naa: () => string
  /** Gir handlinger til den felles tilstanden (AD-13). */
  send: Dispatch<Handling>
  /** Går til en adresse i appen. */
  gaTil: (adresse: string) => void
  /** Siste lagrede kjøring for ferdigproduktet, eller null (AD-10, steg 3). */
  lesForrige: (varenummer: string) => LagretKjoring | null
  /** Lagrer utdraget og gir lagringsstatusen (AD-10, steg 6). */
  lagre: (utdrag: LagretKjoring) => Lagringssvar
  /**
   * Setter lagringen tilbake som den var før kjøringen: skriver forrige utdrag tilbake, eller sletter nøkkelen hvis det ikke
   * fantes et. Brukes når noe feiler etter at `lagre` er kalt (D1 i gjennomgangen av #66, FR-19, NFR-9).
   */
  angreLagring: (varenummer: string, forrige: LagretKjoring | null) => void
}

/** Det som skal leses og beregnes. `innhold` overføres til worker-en, så det er tomt i styringen etterpå. */
export type FilTilKjoring = {
  innhold: ArrayBuffer
  filnavn: string
  valg: Valg
}

export type KjoringUtfall =
  | { type: 'FERDIG'; kjoring: Kjoring }
  | { type: 'VALIDERINGSFEIL'; feil: Valideringsresultat }
  | { type: 'FILFEIL'; feil: Filfeil }
  | { type: 'UVENTET_FEIL' }
  /** Et kall mens en kjøring pågår. Ingen ny kjøring er startet. */
  | { type: 'OPPTATT' }

export type Kjorer = {
  kjor(fil: FilTilKjoring): Promise<KjoringUtfall>
  /** Om en kjøring pågår nå. */
  pagar(): boolean
}

const UVENTET: KjoringUtfall = { type: 'UVENTET_FEIL' }

export function lagKjorer(av: KjoringAvhengigheter): Kjorer {
  let pagar = false

  function kjor({ innhold, filnavn, valg }: FilTilKjoring): Promise<KjoringUtfall> {
    if (pagar) return Promise.resolve({ type: 'OPPTATT' })
    pagar = true

    return new Promise<KjoringUtfall>((lever) => {
      let ferdig = false
      let worker: WorkerGrensesnitt | null = null
      let tidsgrense: unknown

      /** Avslutter kjøringen én gang: rydder opp og gir utfallet. Senere hendelser fra worker-en ignoreres. */
      const avslutt = (utfall: KjoringUtfall): void => {
        if (ferdig) return
        ferdig = true
        pagar = false
        av.fjernTidsgrense(tidsgrense)
        if (worker) {
          worker.onmessage = null
          worker.onerror = null
          worker.onmessageerror = null
          worker.terminate()
        }
        lever(utfall)
      }

      try {
        worker = av.lagWorker()
        tidsgrense = av.settTidsgrense(() => avslutt(UVENTET), TIDSGRENSE_MS)
        worker.onmessage = ({ data }) => avslutt(tilUtfall(data, { valg, filnavn }, av))
        worker.onerror = () => avslutt(UVENTET)
        worker.onmessageerror = () => avslutt(UVENTET)
        worker.postMessage({ innhold, filnavn, valg }, [innhold])
      } catch {
        // Worker-en kunne ikke lages eller få filen. Det er uventet, og siden skal ikke henge.
        avslutt(UVENTET)
      }
    })
  }

  return { kjor, pagar: () => pagar }
}

/**
 * Svaret fra worker-en som utfall. Ved gyldig svar lages `Kjoring`, den gis til tilstanden, og appen går til
 * Resultat. Et svar styringen ikke forstår, gir uventet feil, og det gjør også en feil under dette (AD-5).
 */
function tilUtfall(svar: unknown, fil: { valg: Valg; filnavn: string }, av: KjoringAvhengigheter): KjoringUtfall {
  if (!erWorkerSvar(svar)) return UVENTET
  return utfallFor(svar, fil, av)
}

function utfallFor(svar: WorkerSvar, { valg, filnavn }: { valg: Valg; filnavn: string }, av: KjoringAvhengigheter): KjoringUtfall {
  switch (svar.type) {
    case 'VALIDERINGSFEIL':
      return { type: 'VALIDERINGSFEIL', feil: svar.feil }
    case 'FILFEIL':
      return { type: 'FILFEIL', feil: svar.feil }
    case 'UVENTET_FEIL':
      return UVENTET
    case 'GYLDIG': {
      const ferdigprodukt = svar.inndata.stykkliste[0]
      if (!ferdigprodukt) return UVENTET
      // Settes når `lagre` er kalt, så en feil etterpå kan sette lagringen tilbake (D1).
      let angre: (() => void) | null = null
      try {
        const tidspunkt = av.naa()
        const navn = { varenummer: ferdigprodukt.varenummer, beskrivelse: ferdigprodukt.beskrivelse }
        // En kjøring med bare produksjonskapasitet lagres ikke (FR-30).
        let lagring: Lagringsstatus = 'IKKE_LAGRET_BARE_KAPASITET'
        let sammenligning: Sammenligning | null = null
        if (valg !== 'PRODUKSJONSKAPASITET') {
          // Bestillingsplanen er valgt, så worker-en skal ha gitt et resultat. Mangler det, er svaret ikke til å stole på.
          if (svar.resultat === null) return UVENTET
          // Steg 3: forrige utdrag for ferdigproduktet, eller null ved første kjøring og blokkert lagring. Det brukes også til å
          // angre lagringen hvis noe feiler etterpå (D1).
          const forrige = av.lesForrige(navn.varenummer)
          // Steg 4: utdraget av den nye kjøringen, sammenlignet med det forrige (Story 4.3, FR-20).
          const utdrag = lagUtdrag({ ferdigprodukt: navn, tidspunkt, resultat: svar.resultat })
          sammenligning = forrige === null ? null : sammenlign(forrige, utdrag)
          // Steg 6: utdraget lagres som siste steg før kjøringen vises, når alt annet har gått bra.
          lagring = av.lagre(utdrag)
          // Uansett svar: feiler skrivingen, er det forrige utdraget slettet (D2), og det skal også skrives tilbake.
          angre = () => av.angreLagring(navn.varenummer, forrige)
        }
        const kjoring: Kjoring = {
          valg,
          filnavn,
          tidspunkt,
          ferdigprodukt: navn,
          horisont: svar.inndata.horisont,
          resultat: svar.resultat,
          kapasitet: svar.kapasitet,
          sammenligning,
          lagring,
        }
        av.send({ type: 'VIS_KJORING', kjoring })
        av.gaTil(RESULTAT_ADRESSE)
        return { type: 'FERDIG', kjoring }
      } catch {
        // «Ingenting er vist eller lagret» (EXPERIENCE.md): lagringen settes tilbake som den var (D1).
        try {
          angre?.()
        } catch {
          // Lagringen kunne ikke settes tilbake. Kjøringen vises uansett ikke.
        }
        return UVENTET
      }
    }
  }
}

/**
 * Koblingen mellom styringen og lagringen (AD-10). Uten `lager` brukes `localStorage`. Testene gir en falsk lagring.
 */
export function lagringsavhengigheter(
  lager?: Kjoringslager & Pick<Storage, 'getItem'>,
): Pick<KjoringAvhengigheter, 'lesForrige' | 'lagre' | 'angreLagring'> {
  return {
    lesForrige: (varenummer) => lesLagretKjoring(varenummer, lager),
    lagre: (utdrag) => lagreKjoring(utdrag, lager),
    angreLagring: (varenummer, forrige) => gjenopprettForrige(varenummer, forrige, lager),
  }
}

/**
 * Styringen med den ekte worker-en, klokken og tidtakerne i nettleseren. `send` er `send` fra
 * `useTilstand()`. `new Worker(new URL(…))` er formen Vite bundler som en egen fil, som CSP-en tillater (`worker-src 'self'`).
 */
export function lagStandardKjorer(send: Dispatch<Handling>): Kjorer {
  return lagKjorer({
    lagWorker: () =>
      new Worker(new URL('../worker/beregning.worker.ts', import.meta.url), { type: 'module' }) as unknown as WorkerGrensesnitt,
    settTidsgrense: (kall, millisekunder) => setTimeout(kall, millisekunder),
    fjernTidsgrense: (id) => clearTimeout(id as ReturnType<typeof setTimeout>),
    naa: () => new Date().toISOString(),
    send,
    gaTil: (adresse) => {
      window.location.hash = adresse
    },
    ...lagringsavhengigheter(),
  })
}
