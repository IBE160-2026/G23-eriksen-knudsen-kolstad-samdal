// Testeksempel 01 og 02, åpnet og lagret på nytt i Excel for Windows og Excel for macOS (NFR-11, AD-16, Story 4.5).
// Hver kopi kjøres gjennom det samme som worker-en gjør med en fil (kjorFil), og skal gi samme `Inndata`, samme
// resultat og samme kapasitet som originalen fra lag_testdata.py.
//
// Windows-kopiene lages av testdata/lag_excelfiler.ps1. macOS-kopiene er lagret for hånd i Excel for Mac (16.0),
// fordi COM bare finnes i Windows.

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

const KOPIER = ['01', '02'].flatMap((nr) => [
  { nr, excel: 'Windows', fil: `testeksempel-${nr}-excel-windows.xlsx` },
  { nr, excel: 'macOS', fil: `testeksempel-${nr}-excel-macos.xlsx` },
])

describe('testeksempel 01 og 02 lagret på nytt i Excel (NFR-11)', () => {
  it.each(KOPIER)('$fil (Excel for $excel) gir samme Inndata og resultat som testeksempel-$nr.xlsx', ({ nr, fil }) => {
    const original = svarFor(`testeksempel-${nr}.xlsx`)
    const kopi = svarFor(fil)
    expect(original.type).toBe('GYLDIG')
    expect(kopi.type).toBe('GYLDIG')
    if (original.type !== 'GYLDIG' || kopi.type !== 'GYLDIG') return
    expect(original.resultat).not.toBeNull()
    expect(kopi.inndata).toEqual(original.inndata)
    expect(kopi.resultat).toEqual(original.resultat)
    expect(kopi.kapasitet).toEqual(original.kapasitet)
  })

  it.each(KOPIER)('$fil er ikke den samme fila som originalen', ({ nr, fil }) => {
    // Ellers tester testen over ingenting: kopien skal være skrevet av Excel, ikke kopiert.
    expect(readFileSync(join(TESTDATA, fil)).equals(readFileSync(join(TESTDATA, `testeksempel-${nr}.xlsx`)))).toBe(false)
  })
})
