export interface AdminEvent {
  slug: string
  title: string
  venue: string
  city: string
  day: string
  month: string
  weekday: string
  time: string
  status: 'published' | 'draft' | 'completed' | 'cancelled'
  sold?: number
  capacity?: number
  revenue?: string
  note?: { k: string, n: number }
  /** slug of the event series this event belongs to */
  series?: string
}

/** Session-scoped admin events list — shared by the Events list and the draft wizard. */
export const useAdminEvents = () =>
  useState<AdminEvent[]>('admin-events', () => [
    { slug: 'vnl-cze-pol', title: 'CZE × POL — VNL Qualifier', venue: 'Královka Arena', city: 'Praha', day: '20', month: 'Jun', weekday: 'Sat', time: '19:00', status: 'published', sold: 1284, capacity: 3200, revenue: '391 080 Kč', series: 'vnl-2026' },
    { slug: 'cup-final-four', title: 'Czech Cup — Final Four', venue: 'Ostravar Aréna', city: 'Ostrava', day: '27', month: 'Jun', weekday: 'Sat', time: '17:30', status: 'published', sold: 4800, capacity: 4800, revenue: '1 824 000 Kč' },
    { slug: 'vnl-cze-fra', title: 'CZE × FRA — VNL Qualifier', venue: 'Královka Arena', city: 'Praha', day: '04', month: 'Jul', weekday: 'Sat', time: '19:00', status: 'draft', note: { k: 'updatedDaysAgo', n: 1 }, series: 'vnl-2026' },
    { slug: 'vnl-cze-ger', title: 'CZE × GER — VNL Qualifier', venue: 'Královka Arena', city: 'Praha', day: '11', month: 'Jul', weekday: 'Sat', time: '17:00', status: 'draft', note: { k: 'updatedDaysAgo', n: 1 }, series: 'vnl-2026' },
    { slug: 'u20-championship', title: 'U20 Youth Championship', venue: 'Hala Vodova', city: 'Brno', day: '12', month: 'Jul', weekday: 'Sun', time: '14:00', status: 'draft', note: { k: 'updatedDaysAgo', n: 2 } },
    { slug: 'beach-open-smichov', title: 'Beach Volleyball Open', venue: 'Smíchovská pláž', city: 'Praha', day: '01', month: 'Aug', weekday: 'Sat', time: '10:00', status: 'draft', note: { k: 'updatedDaysAgo', n: 5 } },
    { slug: 'vnl-cze-ned', title: 'CZE × NED — VNL Qualifier', venue: 'Královka Arena', city: 'Praha', day: '08', month: 'Jun', weekday: 'Mon', time: '19:00', status: 'completed', sold: 2850, capacity: 3200, revenue: '861 200 Kč', series: 'vnl-2026' },
    { slug: 'cze-svk-friendly', title: 'CZE × SVK — Friendly', venue: 'Královka Arena', city: 'Praha', day: '15', month: 'May', weekday: 'Fri', time: '18:00', status: 'completed', sold: 2911, capacity: 3000, revenue: '873 300 Kč' },
    { slug: 'legends-night', title: 'Legends Night — Exhibition', venue: 'Tipsport Arena', city: 'Praha', day: '05', month: 'Jun', weekday: 'Fri', time: '20:00', status: 'cancelled', note: { k: 'ticketsRefunded', n: 118 } }
  ])
