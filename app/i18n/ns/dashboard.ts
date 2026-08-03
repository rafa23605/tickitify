/**
 * Dashboard namespace — the admin home page (stat tiles, revenue chart,
 * recent orders). Merged into the i18n dictionary in messages.ts.
 * Numbers, event titles and dates stay in the data layer.
 */
export default {
  en: {
    dashboard: {
      title: 'Home',
      docTitle: 'Home',
      newEvent: 'New event',

      range7: 'Last 7 days',
      range14: 'Last 14 days',
      range30: 'Last 30 days',
      rangeSeason: 'Whole season',
      periodDaily: 'Daily',
      periodWeekly: 'Weekly',

      tileTickets: 'Tickets sold',
      tileRevenue: 'Revenue',
      tileOrders: 'Orders',
      tileMemberships: 'Memberships sold',

      revenueTitle: 'Revenue',

      recentTitle: 'Recent orders',
      recentDesc: 'The latest orders across all events on sale.',
      colOrder: 'Order',
      colDate: 'Date',
      colStatus: 'Status',
      colEvent: 'Event',
      colBuyer: 'Buyer',
      colAmount: 'Amount',
      statusPaid: 'Paid',
      statusFailed: 'Failed'
    }
  },
  cs: {
    dashboard: {
      title: 'Přehled',
      docTitle: 'Přehled',
      newEvent: 'Nová událost',

      range7: 'Posledních 7 dní',
      range14: 'Posledních 14 dní',
      range30: 'Posledních 30 dní',
      rangeSeason: 'Celá sezóna',
      periodDaily: 'Denně',
      periodWeekly: 'Týdně',

      tileTickets: 'Prodané vstupenky',
      tileRevenue: 'Tržby',
      tileOrders: 'Objednávky',
      tileMemberships: 'Prodané abonementy',

      revenueTitle: 'Tržby',

      recentTitle: 'Nedávné objednávky',
      recentDesc: 'Nejnovější objednávky napříč všemi událostmi v prodeji.',
      colOrder: 'Objednávka',
      colDate: 'Datum',
      colStatus: 'Stav',
      colEvent: 'Událost',
      colBuyer: 'Kupující',
      colAmount: 'Částka',
      statusPaid: 'Zaplaceno',
      statusFailed: 'Neúspěšné'
    }
  }
}
