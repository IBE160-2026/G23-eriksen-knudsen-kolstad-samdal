// Ruller cellen med fokus inn i bildet (Story 2.9, WCAG 2.4.11, EXPERIENCE.md › Resultattabell: rulling og ytelse).
// Cellen skal aldri skjules bak de faste lagene: ukeoverskriften og venstrekolonnene i tabellområdet, og kjøringslinjen
// øverst på siden. `scrollIntoView` kjenner ikke igjen sticky-lagene (og ruller alle forfedre), så rullingen regnes ut her.
// Rullingen er alltid et hopp uten bevegelse, så `prefers-reduced-motion` er oppfylt.

/** Luften mellom cellen og kanten av det faste laget, i px. */
const LUFT = 4

/**
 * Under denne bredden er forklaringspanelet et ark nederst på skjermen (Story 3.2, D5: 1200 px og ikke 900 px, fordi
 * tabellen ellers ikke får plass til ukekolonnene ved siden av panelet). Samme grense som i sider.css.
 */
export const ARK_MEDIA = '(max-width: 1199.98px)'

/** Toppen av arket når forklaringspanelet er et ark nederst, ellers null. Cellen med fokus skal ikke skjules bak det. */
function arkTopp(): number | null {
  const panel = document.querySelector('.forklaringspanel')
  if (!(panel instanceof HTMLElement) || !window.matchMedia(ARK_MEDIA).matches) return null
  // Fra layouten og ikke fra getBoundingClientRect, som tar med glideanimasjonen (translateY) mens arket kommer inn.
  // Arket står fast nederst i vinduet.
  return window.innerHeight - panel.offsetHeight
}

/**
 * Med arket nederst (smal skjerm) er det lite plass mellom kjøringslinjen og arket. Står ikke cellen fritt der, legges
 * tabellområdet rett under kjøringslinjen (som etter et hopp fra kritiske deler), så ukeoverskriften synes og cellen kan
 * rulles fri av arket inne i området. Arket er aldri høyere enn at ukeoverskriften og én rad får plass (sider.css).
 */
function leggOmraadetOverArket(celle: HTMLElement, omraade: HTMLElement, ark: number): void {
  const linje = document.querySelector('.kjoringslinje')?.getBoundingClientRect().bottom ?? 0
  const oppe = omraade.querySelector('thead')?.getBoundingClientRect().height ?? 0
  const o = omraade.getBoundingClientRect()
  const c = celle.getBoundingClientRect()
  const fri = o.top >= linje && c.top >= o.top + oppe + LUFT && c.bottom <= ark - LUFT
  if (!fri) window.scrollBy(0, o.top - (linje + LUFT))
}

export function rullInnIBildet(celle: HTMLElement, omraade: HTMLElement): void {
  const ark = arkTopp()
  if (ark !== null) leggOmraadetOverArket(celle, omraade, ark)
  const ramme = omraade.getBoundingClientRect()
  // Rullefeltene (15 px og 14 px i Chrome på Windows) ligger inni rammen og må ikke regnes med: høyre- og nederkanten er der innholdet synes.
  const hoyre = ramme.left + omraade.clientLeft + omraade.clientWidth
  const omraadeBunn = ramme.top + omraade.clientTop + omraade.clientHeight
  // Med arket nederst er toppen av arket nederkanten der innholdet i området synes.
  const bunn = ark === null ? omraadeBunn : Math.min(omraadeBunn, ark)

  // Inne i området: under ukeoverskriften, og for ukecellene til høyre for de faste venstrekolonnene.
  // Radnavnet og delens felt er selv faste til venstre, så de rulles bare loddrett.
  const oppe = omraade.querySelector('thead')?.getBoundingClientRect().height ?? 0
  const venstre = celle.dataset.k !== undefined && Number(celle.dataset.k) >= 2
    ? (omraade.querySelector('.tabellhjorne')?.getBoundingClientRect().width ?? 0)
    : 0
  const celleRamme = celle.getBoundingClientRect()
  const toppKant = ramme.top + oppe + LUFT
  if (celleRamme.top < toppKant) omraade.scrollTop -= toppKant - celleRamme.top
  else if (celleRamme.bottom > bunn - LUFT) omraade.scrollTop += celleRamme.bottom - (bunn - LUFT)
  if (venstre > 0) {
    const venstreKant = ramme.left + venstre + LUFT
    if (celleRamme.left < venstreKant) omraade.scrollLeft -= venstreKant - celleRamme.left
    else if (celleRamme.right > hoyre - LUFT) omraade.scrollLeft += celleRamme.right - (hoyre - LUFT)
  }

  // På siden: under kjøringslinjen, som står fast øverst, og over nederkanten av vinduet.
  const linje = document.querySelector('.kjoringslinje')?.getBoundingClientRect().bottom ?? 0
  const etterRulling = celle.getBoundingClientRect()
  const sideToppKant = linje + LUFT
  // Nederkanten på siden er vinduet, eller toppen av arket når forklaringspanelet er et ark (WCAG 2.4.11).
  const sideBunn = Math.min(window.innerHeight, ark ?? Infinity)
  if (etterRulling.top < sideToppKant) window.scrollBy(0, etterRulling.top - sideToppKant)
  else if (etterRulling.bottom > sideBunn - LUFT) {
    let opp = etterRulling.bottom - (sideBunn - LUFT)
    // Med arket ruller siden aldri tabellområdet opp bak kjøringslinjen, så ukeoverskriften alltid synes (UX-DR22).
    // Området er aldri høyere enn plassen over arket (sider.css). Er cellen høyere enn plassen (delens felt ved høy
    // zoom), står toppen av den synlig.
    if (ark !== null) opp = Math.min(opp, Math.max(0, omraade.getBoundingClientRect().top - sideToppKant))
    if (opp > 0) window.scrollBy(0, opp)
  }
}

/**
 * Ruller tabellen til en del etter et hopp fra kritiske deler (Story 2.10): delen øverst i området rett under
 * ukeoverskriften, og området rett under kjøringslinjen, så Kari ser delen uten å rulle mer. Cellen som får fokus,
 * rulles bort fra de faste lagene etterpå med `rullInnIBildet`.
 */
export function rullTilDel(del: HTMLElement, omraade: HTMLElement): void {
  const oppe = omraade.querySelector('thead')?.getBoundingClientRect().height ?? 0
  omraade.scrollTop += del.getBoundingClientRect().top - (omraade.getBoundingClientRect().top + oppe + LUFT)
  const linje = document.querySelector('.kjoringslinje')?.getBoundingClientRect().bottom ?? 0
  window.scrollBy(0, omraade.getBoundingClientRect().top - (linje + LUFT))
}
