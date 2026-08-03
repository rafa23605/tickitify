/**
 * Mock dataset for the admin home dashboard — stat tiles, revenue series
 * per date range, and the recent-orders table. Pure data layer: labels and
 * values stay literal here, UI chrome strings live in i18n/ns/dashboard.ts.
 */

export type RangeKey = '14d' | '30d' | 'season'

export interface RevenuePoint {
  /** short czech date label, e.g. '20 čvn' */
  label: string
  /** revenue in Kč for the day (or week for the season range) */
  value: number
}

export interface StatTile {
  /** i18n key suffix inside the dashboard.* namespace */
  key: 'tileTickets' | 'tileRevenue' | 'tileOrders' | 'tileMemberships'
  icon: string
  value: string
  delta: string
  deltaColor: 'success' | 'error'
}

export interface RecentOrder {
  id: string
  dateLabel: string
  status: 'paid' | 'failed'
  event: string
  email: string
  amount: number
}

export const TILES: StatTile[] = [
  { key: 'tileTickets', icon: 'i-lucide-ticket', value: '6 084', delta: '+12 %', deltaColor: 'success' },
  { key: 'tileRevenue', icon: 'i-lucide-banknote', value: '2 215 080 Kč', delta: '+8 %', deltaColor: 'success' },
  { key: 'tileOrders', icon: 'i-lucide-shopping-cart', value: '3 812', delta: '+6 %', deltaColor: 'success' },
  { key: 'tileMemberships', icon: 'i-lucide-layers', value: '24', delta: '+4', deltaColor: 'success' }
]

/** last 14 days — daily points, spikes on match days 20 čvn (CZE × POL) and 27 čvn (Final Four) */
const LAST_14: RevenuePoint[] = [
  { label: '18 čvn', value: 24800 },
  { label: '19 čvn', value: 61200 },
  { label: '20 čvn', value: 118400 },
  { label: '21 čvn', value: 42300 },
  { label: '22 čvn', value: 18900 },
  { label: '23 čvn', value: 14200 },
  { label: '24 čvn', value: 16800 },
  { label: '25 čvn', value: 28400 },
  { label: '26 čvn', value: 68900 },
  { label: '27 čvn', value: 121600 },
  { label: '28 čvn', value: 39700 },
  { label: '29 čvn', value: 21500 },
  { label: '30 čvn', value: 17800 },
  { label: '1 čvc', value: 15200 }
]

/** last 30 days — quiet early-June on-sale period, then the same final two weeks */
const LAST_30: RevenuePoint[] = [
  { label: '2 čvn', value: 9800 },
  { label: '3 čvn', value: 12400 },
  { label: '4 čvn', value: 11200 },
  { label: '5 čvn', value: 14600 },
  { label: '6 čvn', value: 10900 },
  { label: '7 čvn', value: 8600 },
  { label: '8 čvn', value: 13400 },
  { label: '9 čvn', value: 15800 },
  { label: '10 čvn', value: 19600 },
  { label: '11 čvn', value: 23800 },
  { label: '12 čvn', value: 26400 },
  { label: '13 čvn', value: 12800 },
  { label: '14 čvn', value: 9400 },
  { label: '15 čvn', value: 11600 },
  { label: '16 čvn', value: 14800 },
  { label: '17 čvn', value: 18200 },
  ...LAST_14
]

/** whole season — one point per week, extraliga autumn → playoffs → VNL summer peak */
const SEASON: RevenuePoint[] = [
  { label: '15 zář', value: 46200 },
  { label: '22 zář', value: 58400 },
  { label: '29 zář', value: 52100 },
  { label: '6 říj', value: 61800 },
  { label: '13 říj', value: 74300 },
  { label: '20 říj', value: 68900 },
  { label: '27 říj', value: 81200 },
  { label: '3 lis', value: 76400 },
  { label: '10 lis', value: 92800 },
  { label: '17 lis', value: 88100 },
  { label: '24 lis', value: 79600 },
  { label: '1 pro', value: 98400 },
  { label: '8 pro', value: 112600 },
  { label: '15 pro', value: 104800 },
  { label: '22 pro', value: 64200 },
  { label: '29 pro', value: 41800 },
  { label: '5 led', value: 72400 },
  { label: '12 led', value: 86900 },
  { label: '19 led', value: 94200 },
  { label: '26 led', value: 89700 },
  { label: '2 úno', value: 102300 },
  { label: '9 úno', value: 118400 },
  { label: '16 úno', value: 96800 },
  { label: '23 úno', value: 91200 },
  { label: '2 bře', value: 124600 },
  { label: '9 bře', value: 148200 },
  { label: '16 bře', value: 176400 },
  { label: '23 bře', value: 152800 },
  { label: '30 bře', value: 138600 },
  { label: '6 dub', value: 118200 },
  { label: '13 dub', value: 96400 },
  { label: '20 dub', value: 84600 },
  { label: '27 dub', value: 92800 },
  { label: '4 kvě', value: 156400 },
  { label: '11 kvě', value: 214800 },
  { label: '18 kvě', value: 172300 },
  { label: '25 kvě', value: 98600 },
  { label: '1 čvn', value: 132400 },
  { label: '8 čvn', value: 118600 },
  { label: '15 čvn', value: 234800 },
  { label: '22 čvn', value: 438600 },
  { label: '29 čvn', value: 298400 }
]

export const REVENUE_SERIES: Record<RangeKey, RevenuePoint[]> = {
  '14d': LAST_14,
  '30d': LAST_30,
  'season': SEASON
}

/** latest orders across all events on sale — incl. one membership purchase */
export const RECENT_ORDERS: RecentOrder[] = [
  { id: '2406-1112', dateLabel: '12 Jun · 11:42', status: 'paid', event: 'CZE × POL — VNL Qualifier', email: 'lucie.cerna@gmail.com', amount: 800 },
  { id: '2406-1111', dateLabel: '12 Jun · 10:18', status: 'paid', event: 'Czech Cup — Final Four', email: 'jana.kralova@seznam.cz', amount: 1320 },
  { id: '2406-1110', dateLabel: '12 Jun · 09:36', status: 'paid', event: 'VNL 2026 — domácí zápasy', email: 'marek.svoboda@email.cz', amount: 4900 },
  { id: '2406-1109', dateLabel: '11 Jun · 21:54', status: 'failed', event: 'CZE × POL — VNL Qualifier', email: 'ondrej.fiala@centrum.cz', amount: 400 },
  { id: '2406-1108', dateLabel: '11 Jun · 20:12', status: 'paid', event: 'Czech Cup — Final Four', email: 'p•••@gmail.com', amount: 660 },
  { id: '2406-1107', dateLabel: '11 Jun · 18:47', status: 'paid', event: 'CZE × POL — VNL Qualifier', email: 'tereza.dvorakova@gmail.com', amount: 1200 },
  { id: '2406-1106', dateLabel: '11 Jun · 17:05', status: 'paid', event: 'Czech Cup — Final Four', email: 'eva.horakova@seznam.cz', amount: 990 },
  { id: '2406-1105', dateLabel: '10 Jun · 22:31', status: 'paid', event: 'CZE × POL — VNL Qualifier', email: 'jakub.prochazka@seznam.cz', amount: 800 }
]
