// Testeksempel 01 og 02, åpnet og lagret på nytt i Excel for Windows og Excel for macOS (NFR-11, AD-16, Story 4.5).
// Hver kopi kjøres gjennom det samme som worker-en gjør med en fil (kjorFil), og skal gi samme `Inndata` og samme
// resultat som originalen fra lag_testdata.py.
//
// Kapasiteten er null til Epic 5 er bygd (worker/kjor.ts), så den sammenlignes ikke ennå. Linjen for kapasiteten
// står likevel, så den sjekkes av seg selv når Epic 5 fyller den ut.
//
// Windows-kopiene lages av testdata/lag_excelfiler.ps1. macOS-kopiene er lagret for hånd i Excel for Mac 16.114.4
// (26110224), fordi COM bare finnes i Windows.

import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { kjorFil } from '../../src/worker/kjor.ts'
import type { WorkerSvar } from '../../src/worker/meldinger.ts'

const TESTDATA = join(import.meta.dirname, '..', '..', 'testdata')

function svarFor(navn: string): WorkerSvar {
  const bytes = readFileSync(join(TESTDATA, navn))
  const innhold = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer
  return kjorFil({ innhold, filnavn: navn, valg: 'BEGGE' })
}

// `original` er et eget felt, fordi «$nr.xlsx» i testnavnet blir lest som feltet xlsx i nr (og gir «undefined»).
const KOPIER = ['01', '02'].flatMap((nr) => [
  { nr, original: `testeksempel-${nr}.xlsx`, excel: 'Windows', fil: `testeksempel-${nr}-excel-windows.xlsx` },
  { nr, original: `testeksempel-${nr}.xlsx`, excel: 'macOS', fil: `testeksempel-${nr}-excel-macos.xlsx` },
])

describe('testeksempel 01 og 02 lagret på nytt i Excel (NFR-11)', () => {
  it.each(KOPIER)('$fil (Excel for $excel) gir samme Inndata og resultat som $original', ({ original: originalfil, fil }) => {
    const original = svarFor(originalfil)
    const kopi = svarFor(fil)
    expect(original.type).toBe('GYLDIG')
    expect(kopi.type).toBe('GYLDIG')
    if (original.type !== 'GYLDIG' || kopi.type !== 'GYLDIG') return
    expect(original.resultat).not.toBeNull()
    expect(kopi.inndata).toEqual(original.inndata)
    expect(kopi.resultat).toEqual(original.resultat)
    // Null til Epic 5 (se øverst).
    expect(kopi.kapasitet).toEqual(original.kapasitet)
  })

  it.each(KOPIER)('$fil er ikke den samme fila som $original', ({ original, fil }) => {
    // Ellers tester testen over ingenting: kopien skal være skrevet av Excel, ikke kopiert.
    expect(readFileSync(join(TESTDATA, fil)).equals(readFileSync(join(TESTDATA, original)))).toBe(false)
  })
})
