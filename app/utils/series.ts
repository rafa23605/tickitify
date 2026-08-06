/**
 * Event series & season memberships (abonementy) — mock data.
 *
 * A series groups recurring events at one venue. A membership assigns specific
 * seats to a season pass sold in its own sale window. Membership seats live
 * INDEPENDENTLY of event seat assignments (product decision): the organizer
 * still prices those seats in every event so a no-show abonent's seat can be
 * resold as a single ticket. Seats must not overlap BETWEEN memberships.
 * Proper nouns (sector names, venue) stay in the data layer, matching the
 * Královka Arena demo used by the wizard and edit screens (see eventConfig.ts).
 */

export interface MembershipOffer {
  id: string
  /** display name shown to organizer and buyers, e.g. 'Court Side A · řady A–B' */
  name: string
  sectorId: string
  sectorName: string
  /** 0-based row indices locked by this offer (whole rows) */
  rows: number[]
  seatsPerRow: number
  /** explicit seat keys (`${sectorId}:${row}:${seat}`) — set for offers created
   *  in the UI, where selection may cover only part of a row; when present it
   *  is the source of truth and rows/seatsPerRow are display hints only */
  seatKeys?: string[]
  /** season price per seat, CZK */
  price: number
  total: number
  sold: number
  /** buyer-facing description — what the pass includes beyond the seat (data, Czech) */
  description?: string
  /** sale window labels (cs-CZ formatted, data) */
  saleStartLabel?: string
  saleEndLabel?: string
}

export interface EventSeries {
  slug: string
  name: string
  venue: string
  city: string
  /** buyer-facing subtitle (data, Czech) */
  tagline: string
  eventSlugs: string[]
  memberships: MembershipOffer[]
}

export const EVENT_SERIES: EventSeries[] = [
  {
    slug: 'vnl-2026',
    name: 'VNL 2026 — domácí zápasy',
    venue: 'Královka Arena',
    city: 'Praha',
    tagline: 'Všechny domácí kvalifikační zápasy národního týmu na jedné hale.',
    eventSlugs: ['vnl-cze-ned', 'vnl-cze-pol', 'vnl-cze-fra', 'vnl-cze-ger'],
    memberships: [
      { id: 'm-side-a', name: 'SuperVIP · Court Side A · řady A–B', sectorId: 'kr-a', sectorName: 'Court Side A', rows: [0, 1], seatsPerRow: 14, price: 4900, total: 28, sold: 19, description: 'Místo přímo u kurtu na celou sezónu. V ceně klubová šála, přednostní vstup a program ke každému zápasu.', saleStartLabel: '1. 5. 2026', saleEndLabel: '20. 6. 2026' },
      { id: 'm-balc', name: 'Balcony · řada A', sectorId: 'kr-balc', sectorName: 'Balcony', rows: [0], seatsPerRow: 12, price: 2900, total: 12, sold: 5, description: 'Pohodlný výhled z balkónu za klubovou cenu.', saleStartLabel: '1. 5. 2026', saleEndLabel: '20. 6. 2026' }
    ]
  }
]

export const seriesBySlug = (slug: string) => EVENT_SERIES.find(s => s.slug === slug)

export const seriesForEvent = (eventSlug: string) =>
  EVENT_SERIES.find(s => s.eventSlugs.includes(eventSlug))

/** seat keys (`${sectorId}:${row}:${seat}`) already assigned to the series' memberships —
 *  used ONLY inside the membership picker so two offers never share a seat;
 *  event seat assignment is intentionally NOT restricted by memberships */
export const membershipLockedKeys = (series: EventSeries): Set<string> => {
  const keys = new Set<string>()
  for (const m of series.memberships) {
    if (m.seatKeys) {
      for (const k of m.seatKeys) keys.add(k)
      continue
    }
    for (const r of m.rows) {
      for (let s = 0; s < m.seatsPerRow; s++) keys.add(`${m.sectorId}:${r}:${s}`)
    }
  }
  return keys
}

export const membershipRevenue = (series: EventSeries) =>
  series.memberships.reduce((sum, m) => sum + m.sold * m.price, 0)

export const membershipsSold = (series: EventSeries) =>
  series.memberships.reduce((sum, m) => sum + m.sold, 0)

export const membershipsTotal = (series: EventSeries) =>
  series.memberships.reduce((sum, m) => sum + m.total, 0)

/** row index → letter label, matching the seat editor (A, B, C…) */
export const rowLetter = (r: number) => String.fromCharCode(65 + r)
