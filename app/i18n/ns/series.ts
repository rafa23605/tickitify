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
      description: 'Group recurring events at one venue and sell season memberships for its seats.',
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
      modalDesc: 'A series groups events at one venue. You can sell season memberships in it — even before the first event exists.',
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
      eventsDesc: 'Every event inherits the series venue.',
      newEventInSeries: 'New event in series',
      alsoInEvents: 'Events in a series also appear in the main Events list.',

      membershipsTitle: 'Memberships',
      membershipsDesc: 'Season passes for fixed seats, each sold in its own sale window.',
      newMembership: 'New membership',
      colName: 'Membership',
      colSeats: 'Seats',
      colPrice: 'Price / season',
      colSold: 'Sold',
      colRevenue: 'Revenue',
      colSaleWindow: 'Sale window',
      seatsValue: '{n} seats',
      membershipsEmpty: 'No memberships yet — create one and pick its seats.',
      lockNote: 'Membership seats are independent of event seat maps — if a pass holder skips a match, the organizer can still sell that seat as a single ticket.',

      // membership creation page
      memNewTitle: 'New membership',
      memNewDesc: 'Pick the seats, describe what the pass includes and set the sale window and season price.',
      memBreadcrumb: 'New membership',
      pickTitle: 'Seats',
      pickDesc: 'Select whole rows or individual seats for this membership. Seats from other memberships are unavailable.',
      configTitle: 'Membership',
      memNameLabel: 'Name',
      memNameHelp: 'Shown to buyers, e.g. the sector and rows.',
      memNamePlaceholder: 'Court Side A · rows A–B',
      priceLabel: 'Price per season',
      priceHelp: 'One seat for every event in the series.',
      memDescLabel: 'Description',
      memDescHelp: 'What the pass includes beyond the seat — e.g. VIP perks, a club scarf, refreshments.',
      memDescPlaceholder: 'Klubová šála a přednostní vstup v ceně…',
      saleWindowTitle: 'Sale window',
      saleStartLabel: 'Sale starts',
      saleEndLabel: 'Sale ends',
      saleWindowHelp: 'Memberships usually sell for a limited window before the season starts.',
      seatsSelected: '{n} seats selected',
      createMembership: 'Create membership',
      memCreatedToast: 'Membership created',
      memCreatedToastDesc: '{n} seats assigned to the membership.',

      // wizard integration
      wizardBadge: 'Series: {name}',
      wizardVenueLocked: 'The venue is set by the series and cannot be changed.',
      legendMembership: 'In another membership',
      membershipSeatToast: 'Seat already in a membership',
      membershipSeatToastDesc: "Two memberships can't share the same seat.",

      // series pages — additions
      noMapTitle: 'Seat map not available yet',
      noMapDesc: 'Seat layouts are managed by the Tickitify team. The layout for this venue is being prepared — memberships can be created once it is ready.',
      venuePlaceholder: 'Select a venue',
      eventsEmpty: 'No events in this series yet',
      eventsEmptyDesc: 'Create the first event — it inherits the series venue automatically.',
      legendFree: 'Free',
      legendSelected: 'Selected',
      evFilterUpcoming: 'Upcoming',
      evFilterDrafts: 'Drafts',
      evFilterPast: 'Past',
      evFilterAll: 'All',
      showAllEvents: 'Show all ({n})',
      notFoundTitle: 'Series not found',
      notFoundDesc: 'This series does not exist or was removed.',
      backToList: 'Back to series'
    }
  },
  cs: {
    series: {
      // list page
      title: 'Série událostí',
      description: 'Seskupte opakující se události na jedné hale a prodávejte abonementy na její místa.',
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
      modalDesc: 'Série seskupuje události na jedné hale. Abonementy v ní můžete prodávat hned — i před vytvořením první události.',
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
      eventsDesc: 'Každá událost přebírá halu série.',
      newEventInSeries: 'Nová událost v sérii',
      alsoInEvents: 'Události ze série se zobrazují i v hlavním seznamu Události.',

      membershipsTitle: 'Abonementy',
      membershipsDesc: 'Sezónní vstupenky na pevná místa, každý s vlastním prodejním oknem.',
      newMembership: 'Nový abonement',
      colName: 'Abonement',
      colSeats: 'Místa',
      colPrice: 'Cena / sezóna',
      colSold: 'Prodáno',
      colRevenue: 'Tržby',
      colSaleWindow: 'Prodej',
      seatsValue: '{n} míst',
      membershipsEmpty: 'Zatím žádné abonementy — vytvořte první a vyberte mu místa.',
      lockNote: 'Místa abonementů fungují nezávisle na rozsazení událostí — pokud abonent nedorazí, pořadatel může místo prodat i jako samostatnou vstupenku.',

      // membership creation page
      memNewTitle: 'Nový abonement',
      memNewDesc: 'Vyberte místa, popište co abonement obsahuje a nastavte prodejní okno a cenu za sezónu.',
      memBreadcrumb: 'Nový abonement',
      pickTitle: 'Místa',
      pickDesc: 'Vybírejte celé řady nebo jednotlivá místa tohoto abonementu. Místa z jiných abonementů nejsou k dispozici.',
      configTitle: 'Abonement',
      memNameLabel: 'Název',
      memNameHelp: 'Zobrazí se kupujícím, např. sektor a řady.',
      memNamePlaceholder: 'Court Side A · řady A–B',
      priceLabel: 'Cena za sezónu',
      priceHelp: 'Jedno místo na každou událost série.',
      memDescLabel: 'Popis',
      memDescHelp: 'Co abonement obsahuje nad rámec místa — např. VIP výhody, klubovou šálu, občerstvení.',
      memDescPlaceholder: 'Klubová šála a přednostní vstup v ceně…',
      saleWindowTitle: 'Prodejní okno',
      saleStartLabel: 'Začátek prodeje',
      saleEndLabel: 'Konec prodeje',
      saleWindowHelp: 'Abonementy se obvykle prodávají v omezeném okně před startem sezóny.',
      seatsSelected: '{n} vybraných míst',
      createMembership: 'Vytvořit abonement',
      memCreatedToast: 'Abonement vytvořen',
      memCreatedToastDesc: '{n} míst je přiřazeno k abonementu.',

      // wizard integration
      wizardBadge: 'Série: {name}',
      wizardVenueLocked: 'Místo konání určuje série a nelze ho změnit.',
      legendMembership: 'V jiném abonementu',
      membershipSeatToast: 'Místo už patří jinému abonementu',
      membershipSeatToastDesc: 'Dva abonementy nemohou sdílet stejné místo.',

      // series pages — additions
      noMapTitle: 'Mapa sedadel zatím není k dispozici',
      noMapDesc: 'Rozložení sedadel spravuje tým Ticketify. Mapa pro tuto halu se připravuje — abonementy půjde vytvořit, jakmile bude hotová.',
      venuePlaceholder: 'Vyberte místo konání',
      eventsEmpty: 'V sérii zatím nejsou žádné události',
      eventsEmptyDesc: 'Vytvořte první událost — místo konání převezme ze série automaticky.',
      legendFree: 'Volné',
      legendSelected: 'Vybrané',
      evFilterUpcoming: 'Nadcházející',
      evFilterDrafts: 'Koncepty',
      evFilterPast: 'Proběhlé',
      evFilterAll: 'Vše',
      showAllEvents: 'Zobrazit všechny ({n})',
      notFoundTitle: 'Série nenalezena',
      notFoundDesc: 'Tato série neexistuje nebo byla odstraněna.',
      backToList: 'Zpět na série'
    }
  }
}
