/**
 * StoreSeries namespace — buyer-facing membership (abonement) surfaces:
 * the organizer page section and the series purchase flow. Merged in messages.ts.
 * Series names, sector names and prices stay in the data layer.
 */
export default {
  en: {
    storeSeries: {
      // organizer page section
      sectionTitle: 'Season memberships',
      sectionDesc: 'One seat for the whole series — every event included.',
      eventsInSeries: '{n} events in the series',
      from: 'from',
      choose: 'Choose a seat',
      soldOut: 'Sold out',

      // series page
      membershipKicker: 'Season membership',
      includedTitle: 'Events in the series',
      includedDesc: 'Your seat is valid for every event below, including those added later.',
      onSaleBadge: 'On sale',
      plannedBadge: 'Planned',
      offersTitle: 'Choose your seat',
      offersHint: 'Tap a seat to select it. Grey = taken.',
      perSeason: '/ season',
      seatsLeft: '{n} seats left',
      continue: 'Continue',
      pcs: 'pcs',
      membershipItem: 'Membership',
      doneTitle: 'Membership secured',
      doneDesc: "We've sent the confirmation and your season pass to {email}.",
      naTitle: 'Series not available',
      naDesc: 'This series does not exist or is no longer on sale.',
      backToOrganizer: 'Back to organizer'
    }
  },
  cs: {
    storeSeries: {
      // organizer page section
      sectionTitle: 'Abonementy',
      sectionDesc: 'Jedno místo na celou sérii — všechny události v ceně.',
      eventsInSeries: '{n} události v sérii',
      from: 'od',
      choose: 'Vybrat místo',
      soldOut: 'Vyprodáno',

      // series page
      membershipKicker: 'Sezónní abonement',
      includedTitle: 'Události v sérii',
      includedDesc: 'Vaše místo platí pro všechny události níže, včetně později přidaných.',
      onSaleBadge: 'V prodeji',
      plannedBadge: 'Připravujeme',
      offersTitle: 'Vyberte si místo',
      offersHint: 'Klepnutím vyberte místo. Šedá = obsazeno.',
      perSeason: '/ sezóna',
      seatsLeft: 'Zbývá {n} míst',
      continue: 'Pokračovat',
      pcs: 'ks',
      membershipItem: 'Abonement',
      doneTitle: 'Abonement je váš',
      doneDesc: 'Potvrzení a sezónní vstupenku jsme poslali na {email}.',
      naTitle: 'Série není dostupná',
      naDesc: 'Tato série neexistuje nebo už není v prodeji.',
      backToOrganizer: 'Zpět na pořadatele'
    }
  }
}
