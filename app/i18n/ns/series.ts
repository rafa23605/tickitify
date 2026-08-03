/**
 * Series namespace — admin event-series pages, membership management and the
 * series-aware bits of the creation wizard. Merged in messages.ts.
 * Series names, sector names and prices stay in the data layer.
 */
export default {
  en: {
    series: {
      // list page
      title: 'Event series',
      description: 'Group recurring events at one venue and sell season memberships for locked seats.',
      newSeries: 'New series',
      emptyTitle: 'No series yet',
      emptyDesc: 'Create a series, add events at its venue and sell season memberships.',
      eventsCount: '{n} events',
      onSaleCount: '{n} on sale',
      draftsCount: '{n} drafts',
      membershipsSold: '{sold} of {total} memberships sold',
      seasonRevenue: 'membership revenue',

      // new-series modal
      modalTitle: 'New series',
      modalDesc: 'A series groups events at one venue. Memberships you create in it lock their seats in every event of the series.',
      nameLabel: 'Series name',
      nameHelp: 'Shown to buyers on the storefront.',
      namePlaceholder: 'Extraliga 2026/27 — home matches',
      venueLabel: 'Venue',
      venueHelp: 'Every event created in this series inherits this venue. It cannot be changed later.',
      cancel: 'Cancel',
      create: 'Create series',
      createdToast: 'Series created',
      createdToastDesc: 'Now add events and memberships.',

      // detail page
      breadcrumb: 'Event series',
      badgeVenue: 'Venue',
      eventsTitle: 'Events in this series',
      eventsDesc: 'Every event inherits the series venue. Membership seats are blocked automatically.',
      newEventInSeries: 'New event in series',
      alsoInEvents: 'Events in a series also appear in the main Events list.',

      membershipsTitle: 'Memberships',
      membershipsDesc: 'Season passes for fixed seats. A membership seat can never receive a ticket type in this series.',
      newMembership: 'New membership',
      colName: 'Membership',
      colSeats: 'Seats',
      colPrice: 'Price / season',
      colSold: 'Sold',
      colRevenue: 'Revenue',
      seatsValue: '{n} seats',
      membershipsEmpty: 'No memberships yet — create one and pick its seats.',
      lockNote: 'Membership seats are locked in every event of this series and never go on regular sale.',

      // membership creation page
      memNewTitle: 'New membership',
      memNewDesc: 'Pick the seats this membership locks for the whole series, then set the season price.',
      memBreadcrumb: 'New membership',
      pickTitle: 'Seats',
      pickDesc: 'Select whole rows or individual seats. Selected seats are removed from regular sale in every event of the series.',
      configTitle: 'Membership',
      memNameLabel: 'Name',
      memNameHelp: 'Shown to buyers, e.g. the sector and rows.',
      memNamePlaceholder: 'Court Side A · rows A–B',
      priceLabel: 'Price per season',
      priceHelp: 'One seat for every event in the series.',
      seatsSelected: '{n} seats selected',
      createMembership: 'Create membership',
      memCreatedToast: 'Membership created',
      memCreatedToastDesc: '{n} seats are now locked across the series.',

      // wizard integration
      wizardBadge: 'Series: {name}',
      wizardVenueLocked: 'The venue is set by the series and cannot be changed.',
      legendMembership: 'Membership',
      membershipSeatToast: 'Membership seat',
      membershipSeatToastDesc: 'This seat is locked by a season membership and cannot receive a ticket type.',

      // series pages — additions
      noMapTitle: 'Seat map not available yet',
      noMapDesc: 'Seat layouts are managed by the Tickitify team. The layout for this venue is being prepared — memberships can be created once it is ready.',
      venuePlaceholder: 'Select a venue',
      eventsEmpty: 'No events in this series yet',
      eventsEmptyDesc: 'Create the first event — it inherits the series venue automatically.',
      legendFree: 'Free',
      legendSelected: 'Selected',
      notFoundTitle: 'Series not found',
      notFoundDesc: 'This series does not exist or was removed.',
      backToList: 'Back to series'
    }
  },
  cs: {
    series: {
      // list page
      title: 'Série událostí',
      description: 'Seskupte opakující se události na jedné hale a prodávejte abonementy na zamčená místa.',
      newSeries: 'Nová série',
      emptyTitle: 'Zatím žádné série',
      emptyDesc: 'Vytvořte sérii, přidejte do ní události na její hale a prodávejte abonementy.',
      eventsCount: '{n} události',
      onSaleCount: '{n} v prodeji',
      draftsCount: '{n} koncepty',
      membershipsSold: 'Prodáno {sold} z {total} abonementů',
      seasonRevenue: 'tržby z abonementů',

      // new-series modal
      modalTitle: 'Nová série',
      modalDesc: 'Série seskupuje události na jedné hale. Abonementy v ní vytvořené zamknou svá místa v každé události série.',
      nameLabel: 'Název série',
      nameHelp: 'Zobrazí se kupujícím na prodejní stránce.',
      namePlaceholder: 'Extraliga 2026/27 — domácí zápasy',
      venueLabel: 'Místo konání',
      venueHelp: 'Každá událost vytvořená v této sérii přebírá tuto halu. Později ji nelze změnit.',
      cancel: 'Zrušit',
      create: 'Vytvořit sérii',
      createdToast: 'Série vytvořena',
      createdToastDesc: 'Nyní přidejte události a abonementy.',

      // detail page
      breadcrumb: 'Série událostí',
      badgeVenue: 'Místo konání',
      eventsTitle: 'Události v sérii',
      eventsDesc: 'Každá událost přebírá halu série. Místa abonementů se blokují automaticky.',
      newEventInSeries: 'Nová událost v sérii',
      alsoInEvents: 'Události ze série se zobrazují i v hlavním seznamu Události.',

      membershipsTitle: 'Abonementy',
      membershipsDesc: 'Sezónní vstupenky na pevná místa. Místo abonementu nikdy nedostane typ vstupenky v této sérii.',
      newMembership: 'Nový abonement',
      colName: 'Abonement',
      colSeats: 'Místa',
      colPrice: 'Cena / sezóna',
      colSold: 'Prodáno',
      colRevenue: 'Tržby',
      seatsValue: '{n} míst',
      membershipsEmpty: 'Zatím žádné abonementy — vytvořte první a vyberte mu místa.',
      lockNote: 'Místa abonementů jsou zamčená v každé události této série a nikdy nejdou do běžného prodeje.',

      // membership creation page
      memNewTitle: 'Nový abonement',
      memNewDesc: 'Vyberte místa, která abonement zamkne pro celou sérii, a nastavte cenu za sezónu.',
      memBreadcrumb: 'Nový abonement',
      pickTitle: 'Místa',
      pickDesc: 'Vybírejte celé řady nebo jednotlivá místa. Vybraná místa zmizí z běžného prodeje v každé události série.',
      configTitle: 'Abonement',
      memNameLabel: 'Název',
      memNameHelp: 'Zobrazí se kupujícím, např. sektor a řady.',
      memNamePlaceholder: 'Court Side A · řady A–B',
      priceLabel: 'Cena za sezónu',
      priceHelp: 'Jedno místo na každou událost série.',
      seatsSelected: '{n} vybraných míst',
      createMembership: 'Vytvořit abonement',
      memCreatedToast: 'Abonement vytvořen',
      memCreatedToastDesc: '{n} míst je nyní zamčeno napříč sérií.',

      // wizard integration
      wizardBadge: 'Série: {name}',
      wizardVenueLocked: 'Místo konání určuje série a nelze ho změnit.',
      legendMembership: 'Abonement',
      membershipSeatToast: 'Místo abonementu',
      membershipSeatToastDesc: 'Toto místo je zamčené sezónním abonementem a nemůže dostat typ vstupenky.',

      // series pages — additions
      noMapTitle: 'Mapa sedadel zatím není k dispozici',
      noMapDesc: 'Rozložení sedadel spravuje tým Ticketify. Mapa pro tuto halu se připravuje — abonementy půjde vytvořit, jakmile bude hotová.',
      venuePlaceholder: 'Vyberte místo konání',
      eventsEmpty: 'V sérii zatím nejsou žádné události',
      eventsEmptyDesc: 'Vytvořte první událost — místo konání převezme ze série automaticky.',
      legendFree: 'Volné',
      legendSelected: 'Vybrané',
      notFoundTitle: 'Série nenalezena',
      notFoundDesc: 'Tato série neexistuje nebo byla odstraněna.',
      backToList: 'Zpět na série'
    }
  }
}
