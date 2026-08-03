/**
 * Mock dataset for the admin home dashboard — stat tiles, a deterministic
 * daily revenue series covering the whole season (so the calendar range
 * picker can slice any window), and the recent-orders table. Pure data
 * layer: labels and values stay literal here, UI chrome lives in
 * i18n/ns/dashboard.ts.
 */

export interface RevenuePoint {
  /** ISO date, e.g. '2026-06-20' */
  date: string
  /** short czech date label, e.g. '20 čvn' */
  label: string
  /** revenue in Kč for the day (or aggregated week) */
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

/* ——— daily revenue series for the whole season ———
   The prototype's "today" is 1 Jul 2026; the season starts 15 Sep 2025.
   Values are deterministic (hash of the date, no runtime randomness) so
   SSR and client render identically and any calendar range can be sliced. */

export const SEASON_START = { year: 2025, month: 9, day: 15 }
export const SEASON_TODAY = { year: 2026, month: 7, day: 1 }

const CZ_MONTHS = ['led', 'úno', 'bře', 'dub', 'kvě', 'čvn', 'čvc', 'srp', 'zář', 'říj', 'lis', 'pro']

/** cheap deterministic 0..1 noise from the ISO date */
const noise = (iso: string) => {
  let h = 0
  for (let i = 0; i < iso.length; i++) h = (h * 31 + iso.charCodeAt(i)) % 997
  return h / 997
}

/** average daily gross per month (0-based index) — season curve:
    autumn extraliga → winter pause → March playoffs → quiet April → May friendlies → June VNL/Cup peak */
const MONTH_AMP: Record<number, number> = {
  8: 16000, 9: 15000, 10: 12000, 11: 14000,
  0: 14000, 1: 18000, 2: 24000, 3: 8000, 4: 19000, 5: 34000, 6: 22000
}

/** match-day / on-sale spikes (Kč added on top of the base) */
const SPIKES: Record<string, number> = {
  '2025-10-04': 52000,
  '2025-11-15': 48000,
  '2025-12-13': 56000,
  '2026-02-21': 64000,
  '2026-03-14': 92000,
  '2026-03-28': 88000,
  '2026-05-01': 42000,
  '2026-05-15': 74000,
  '2026-06-08': 60000,
  '2026-06-19': 36000,
  '2026-06-20': 96000,
  '2026-06-26': 42000,
  '2026-06-27': 98000
}

export const REVENUE_DAILY: RevenuePoint[] = (() => {
  const out: RevenuePoint[] = []
  const d = new Date(SEASON_START.year, SEASON_START.month - 1, SEASON_START.day)
  const end = new Date(SEASON_TODAY.year, SEASON_TODAY.month - 1, SEASON_TODAY.day)
  while (d <= end) {
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    const dow = d.getDay()
    const weekend = dow === 6 ? 1.5 : dow === 0 ? 1.25 : 1
    const base = (MONTH_AMP[d.getMonth()] ?? 12000) * weekend * (0.55 + noise(iso) * 0.9)
    const value = Math.round((base + (SPIKES[iso] ?? 0)) / 100) * 100
    out.push({ date: iso, label: `${d.getDate()} ${CZ_MONTHS[d.getMonth()]}`, value })
    d.setDate(d.getDate() + 1)
  }
  return out
})()

/** latest orders across all events on sale — incl. membership purchases */
export const RECENT_ORDERS: RecentOrder[] = [
  { id: '2406-1187', dateLabel: '1 čvc · 21:14', status: 'paid', event: 'Czech Cup — Final Four', email: 'tereza.dvorakova@gmail.com', amount: 1200 },
  { id: '2406-1186', dateLabel: '1 čvc · 19:02', status: 'paid', event: 'CZE × POL — VNL Qualifier', email: 'marek.svoboda@email.cz', amount: 800 },
  { id: '2406-1185', dateLabel: '1 čvc · 17:41', status: 'paid', event: 'VNL 2026 — domácí zápasy', email: 'jana.kralova@seznam.cz', amount: 4900 },
  { id: '2406-1184', dateLabel: '1 čvc · 16:20', status: 'failed', event: 'CZE × POL — VNL Qualifier', email: 'ondrej.fiala@centrum.cz', amount: 400 },
  { id: '2406-1183', dateLabel: '30 čvn · 22:05', status: 'paid', event: 'Czech Cup — Final Four', email: 'p•••@gmail.com', amount: 600 },
  { id: '2406-1182', dateLabel: '30 čvn · 20:47', status: 'paid', event: 'CZE × POL — VNL Qualifier', email: 'lucie.cerna@gmail.com', amount: 1600 },
  { id: '2406-1181', dateLabel: '30 čvn · 18:31', status: 'paid', event: 'VNL 2026 — domácí zápasy', email: 'petr.novak@gmail.com', amount: 2900 },
  { id: '2406-1180', dateLabel: '30 čvn · 16:09', status: 'paid', event: 'Czech Cup — Final Four', email: 'lenka.maresova@seznam.cz', amount: 900 }
]
