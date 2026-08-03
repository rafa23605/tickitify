<script setup lang="ts">
import type { MembershipOffer } from '~/utils/series'

definePageMeta({ layout: 'storefront' })

const route = useRoute()
const t = useT()
const org = computed(() => String(route.params.org))
const slug = computed(() => String(route.params.slug))

const allSeries = useSeries()
const series = computed(() => allSeries.value.find(s => s.slug === slug.value) ?? null)
const organizerLink = computed(() => `/s/${org.value}`)

useHead({ title: () => (series.value ? `${series.value.name} · Tickitify` : 'Tickitify') })

const naActions = computed(() => [
  { label: t('storeSeries.backToOrganizer'), to: organizerLink.value, color: 'primary' as const }
])

/* ——— included events (data layer, buyer-facing Czech dates) ——— */
interface SeriesEventRow { weekday: string, day: string, month: string, time: string, title: string, onSale: boolean }
const SERIES_EVENT_ROWS: Record<string, SeriesEventRow> = {
  'vnl-cze-pol': { weekday: 'So', day: '20', month: 'čvn', time: '19:00', title: 'Česko — Polsko', onSale: true },
  'vnl-cze-fra': { weekday: 'So', day: '4', month: 'čvc', time: '19:00', title: 'Česko — Francie', onSale: false },
  'vnl-cze-ger': { weekday: 'So', day: '11', month: 'čvc', time: '17:00', title: 'Česko — Německo', onSale: false }
}
const includedEvents = computed(() =>
  (series.value?.eventSlugs ?? [])
    .map(s => SERIES_EVENT_ROWS[s])
    .filter((e): e is SeriesEventRow => !!e)
)

/* ——— seat picking ——— */
interface PickedSeat { offerId: string, row: number, seat: number, price: number, label: string }
const picked = ref<PickedSeat[]>([])

/** seats of one row of an offer — explicit seatKeys win over the rows × seatsPerRow rectangle */
const rowSeats = (offer: MembershipOffer, r: number): number[] => {
  if (offer.seatKeys) {
    return offer.seatKeys
      .filter(k => Number(k.split(':')[1]) === r)
      .map(k => Number(k.split(':')[2]))
      .sort((a, b) => a - b)
  }
  return Array.from({ length: offer.seatsPerRow }, (_, i) => i)
}

/** deterministic mock occupancy: exactly `sold` seats ranked by hash, so the map matches the badge */
const takenCache = new Map<string, Set<string>>()
const takenKeys = (offer: MembershipOffer) => {
  let set = takenCache.get(offer.id)
  if (!set) {
    const seats: { r: number, s: number, h: number }[] = []
    for (const r of offer.rows) for (const s of rowSeats(offer, r)) seats.push({ r, s, h: (r * 31 + s * 13) % 100 })
    seats.sort((a, b) => a.h - b.h || a.r - b.r || a.s - b.s)
    set = new Set(seats.slice(0, offer.sold).map(x => `${x.r}:${x.s}`))
    takenCache.set(offer.id, set)
  }
  return set
}
const isTaken = (offer: MembershipOffer, r: number, s: number) =>
  takenKeys(offer).has(`${r}:${s}`)

const isPicked = (offerId: string, r: number, s: number) =>
  picked.value.some(p => p.offerId === offerId && p.row === r && p.seat === s)

const toggleSeat = (offer: MembershipOffer, r: number, s: number) => {
  if (isTaken(offer, r, s)) return
  const i = picked.value.findIndex(p => p.offerId === offer.id && p.row === r && p.seat === s)
  if (i >= 0) picked.value.splice(i, 1)
  else picked.value.push({ offerId: offer.id, row: r, seat: s, price: offer.price, label: `řada ${rowLetter(r)} · místo ${s + 1}` })
}

const seatClass = (offer: MembershipOffer, r: number, s: number) => {
  if (isTaken(offer, r, s)) return 'bg-muted text-dimmed cursor-not-allowed'
  if (isPicked(offer.id, r, s)) return 'bg-primary text-inverted ring-2 ring-primary'
  return 'bg-primary/10 text-primary hover:ring hover:ring-primary'
}

const offerName = (id: string) => series.value?.memberships.find(m => m.id === id)?.name ?? ''

const count = computed(() => picked.value.length)
const subtotal = computed(() => picked.value.reduce((sum, p) => sum + p.price, 0))
/** membership service fee — 4.9 %, rounded like cartFee */
const fee = computed(() => Math.round(subtotal.value * 0.049))
const total = computed(() => subtotal.value + fee.value)

/* ——— one-page flow: pick → checkout → done ——— */
const state = ref<'pick' | 'checkout' | 'done'>('pick')
const toTop = () => { if (import.meta.client) window.scrollTo({ top: 0 }) }
const goCheckout = () => {
  if (!count.value) return
  state.value = 'checkout'
  toTop()
}
const backToPick = () => {
  state.value = 'pick'
  toTop()
}

/* ——— buyer form (shared storefront buyer) ——— */
const buyer = useStoreBuyer()
const toast = useToast()
const consent = ref(false)
const emailValid = computed(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(buyer.value.email.trim()))
const canPay = computed(() =>
  !!buyer.value.firstName.trim()
  && !!buyer.value.lastName.trim()
  && emailValid.value
  && !!buyer.value.phone.trim()
  && consent.value
)
const pay = () => {
  if (!canPay.value) return
  toast.add({
    title: t('store.checkout.payToastTitle'),
    description: t('store.checkout.payToastDesc'),
    icon: 'i-lucide-lock',
    color: 'primary'
  })
  state.value = 'done'
  toTop()
}
</script>

<template>
  <!-- series not available -->
  <div v-if="!series" class="px-6 py-24">
    <UEmpty
      icon="i-lucide-layers"
      :title="t('storeSeries.naTitle')"
      :description="t('storeSeries.naDesc')"
      size="lg"
      :actions="naActions"
    />
  </div>

  <!-- STATE: pick -->
  <div v-else-if="state === 'pick'" class="pb-24 lg:pb-28">
    <!-- hero (typographic, like the event page) -->
    <section class="border-b border-default bg-muted/50">
      <div class="mx-auto max-w-6xl px-4 py-6 lg:py-12">
        <p class="text-xs uppercase tracking-wide text-primary font-semibold">{{ t('storeSeries.membershipKicker') }}</p>
        <h1 class="text-3xl lg:text-5xl font-bold text-highlighted leading-tight mt-2">{{ series.name }}</h1>
        <p class="text-[15px] lg:text-xl text-toned mt-1.5 lg:mt-3">{{ series.tagline }}</p>
        <div class="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4 text-sm text-muted">
          <span class="flex items-center gap-2"><UIcon name="i-lucide-map-pin" class="size-4 text-dimmed" />{{ series.venue }} · {{ series.city }}</span>
        </div>
      </div>
    </section>

    <!-- included events -->
    <section class="mx-auto max-w-6xl px-4 pt-6 lg:pt-10">
      <div class="lg:max-w-4xl">
        <h2 class="text-base lg:text-lg font-semibold text-highlighted">{{ t('storeSeries.includedTitle') }}</h2>
        <p class="text-sm text-muted mt-1">{{ t('storeSeries.includedDesc') }}</p>
        <div class="ring ring-default rounded-xl divide-y divide-default mt-4">
          <div v-for="ev in includedEvents" :key="ev.title" class="flex items-center gap-3 p-3.5">
            <div class="w-12 shrink-0 text-center">
              <p class="text-[11px] uppercase text-muted leading-none">{{ ev.weekday }}</p>
              <p class="text-lg font-bold text-highlighted leading-tight tabular-nums">{{ ev.day }}</p>
              <p class="text-[11px] text-muted leading-none">{{ ev.month }}</p>
            </div>
            <div class="flex-1 min-w-0">
              <p class="font-medium text-highlighted truncate">{{ ev.title }}</p>
              <p class="text-xs text-muted mt-0.5">{{ ev.time }}</p>
            </div>
            <UBadge
              v-if="ev.onSale"
              :label="t('storeSeries.onSaleBadge')"
              color="success"
              variant="subtle"
              size="sm"
              class="shrink-0"
            />
            <UBadge
              v-else
              :label="t('storeSeries.plannedBadge')"
              color="neutral"
              variant="outline"
              size="sm"
              class="shrink-0"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- seat choice -->
    <section class="mx-auto max-w-6xl px-4 pt-8 lg:pt-10">
      <div class="lg:max-w-4xl">
        <h2 class="text-base lg:text-lg font-semibold text-highlighted">{{ t('storeSeries.offersTitle') }}</h2>
        <p class="text-xs text-muted mt-1">{{ t('storeSeries.offersHint') }}</p>
        <div class="flex flex-col gap-4 mt-4">
          <UPageCard
            v-for="offer in series.memberships"
            :key="offer.id"
            variant="outline"
            :ui="{ container: 'p-4 sm:p-4 gap-0 min-w-0' }"
          >
            <div class="flex flex-wrap items-start justify-between gap-x-3 gap-y-1.5">
              <div class="min-w-0">
                <p class="font-semibold text-highlighted">{{ offer.name }}</p>
                <UBadge
                  :label="t('storeSeries.seatsLeft', { n: offer.total - offer.sold })"
                  color="neutral"
                  variant="subtle"
                  size="sm"
                  class="mt-1.5"
                />
              </div>
              <div class="text-right shrink-0">
                <p class="text-base font-bold text-highlighted tabular-nums">{{ fmtCzk(offer.price) }}</p>
                <p class="text-xs text-muted">{{ t('storeSeries.perSeason') }}</p>
              </div>
            </div>

            <div class="overflow-x-auto min-w-0 w-full mt-4 -mx-1 px-1 pb-1">
              <div class="flex flex-col gap-1.5 w-max">
                <div v-for="r in offer.rows" :key="r" class="flex items-center gap-1.5">
                  <span class="w-5 text-xs font-medium text-muted text-center shrink-0">{{ rowLetter(r) }}</span>
                  <button
                    v-for="s in rowSeats(offer, r)"
                    :key="s"
                    type="button"
                    class="size-7 rounded-md text-[10px] font-medium tabular-nums transition"
                    :class="seatClass(offer, r, s)"
                    :disabled="isTaken(offer, r, s)"
                    @click="toggleSeat(offer, r, s)"
                  >{{ isTaken(offer, r, s) ? '·' : s + 1 }}</button>
                </div>
              </div>
            </div>
          </UPageCard>
        </div>
      </div>
    </section>

    <!-- sticky bottom bar -->
    <div class="fixed bottom-0 inset-x-0 z-40 border-t border-default bg-default/90 backdrop-blur">
      <div class="mx-auto max-w-md lg:max-w-4xl px-4 py-3 flex items-center gap-3">
        <div class="shrink-0">
          <p class="text-[11px] text-muted leading-none">{{ count }} {{ t('storeSeries.pcs') }}</p>
          <p class="text-base font-bold text-highlighted tabular-nums mt-0.5">{{ fmtCzk(subtotal) }}</p>
        </div>
        <UButton
          class="flex-1 justify-center"
          size="lg"
          color="primary"
          :label="t('storeSeries.continue')"
          :disabled="!count"
          @click="goCheckout"
        />
      </div>
    </div>
  </div>

  <!-- STATE: checkout -->
  <div v-else-if="state === 'checkout'" class="mx-auto max-w-md lg:max-w-2xl pb-24">
    <!-- back to seat picking -->
    <div class="px-4 pt-4">
      <button
        type="button"
        class="inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-highlighted transition-colors"
        @click="backToPick"
      >
        <UIcon name="i-lucide-chevron-left" class="size-4" />
        {{ t('storeSeries.offersTitle') }}
      </button>
    </div>

    <!-- order summary -->
    <section class="px-4 pt-4">
      <UPageCard variant="outline" :ui="{ container: 'p-4 sm:p-4' }">
        <p class="text-sm font-semibold text-highlighted">{{ series.name }}</p>
        <p class="text-xs text-muted mt-0.5">{{ t('storeSeries.membershipKicker') }} · {{ series.venue }} · {{ series.city }}</p>

        <div class="flex flex-col gap-2.5 mt-4">
          <div v-for="p in picked" :key="`${p.offerId}:${p.row}:${p.seat}`" class="flex items-start justify-between gap-3 text-sm">
            <div class="min-w-0">
              <p class="text-toned">{{ offerName(p.offerId) }}</p>
              <p class="text-xs text-muted">{{ p.label }}</p>
            </div>
            <span class="text-highlighted tabular-nums shrink-0">{{ fmtCzk(p.price) }}</span>
          </div>
        </div>

        <USeparator class="my-4" />

        <div class="flex flex-col gap-2 text-sm">
          <div class="flex items-center justify-between">
            <span class="text-muted">{{ t('store.checkout.subtotal') }}</span>
            <span class="text-toned tabular-nums">{{ fmtCzk(subtotal) }}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-muted">{{ t('store.checkout.fee') }}</span>
            <span class="text-toned tabular-nums">{{ fmtCzk(fee) }}</span>
          </div>
        </div>

        <USeparator class="my-4" />

        <div class="flex items-center justify-between">
          <span class="text-sm font-semibold text-highlighted">{{ t('store.checkout.total') }}</span>
          <span class="text-base font-bold text-highlighted tabular-nums">{{ fmtCzk(total) }}</span>
        </div>
      </UPageCard>
    </section>

    <!-- buyer form -->
    <section class="px-4 pt-6">
      <h2 class="text-base font-semibold text-highlighted">{{ t('store.checkout.buyer') }}</h2>
      <div class="flex flex-col gap-4 mt-3">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <UFormField :label="t('store.checkout.firstName')" required>
            <UInput v-model="buyer.firstName" class="w-full" placeholder="Jan" autocomplete="given-name" />
          </UFormField>
          <UFormField :label="t('store.checkout.lastName')" required>
            <UInput v-model="buyer.lastName" class="w-full" placeholder="Novák" autocomplete="family-name" />
          </UFormField>
        </div>
        <UFormField :label="t('store.checkout.email')" required :error="buyer.email && !emailValid ? t('store.checkout.emailErr') : undefined">
          <UInput v-model="buyer.email" type="email" class="w-full" placeholder="jan@email.cz" autocomplete="email" />
        </UFormField>
        <UFormField :label="t('store.checkout.phone')" required>
          <UInput v-model="buyer.phone" type="tel" class="w-full" placeholder="+420 777 123 456" autocomplete="tel" />
        </UFormField>
      </div>

      <p class="text-xs text-muted mt-3">{{ t('store.checkout.accountNote') }}</p>
      <div class="mt-4">
        <UCheckbox v-model="consent" required :label="t('store.checkout.consent')" />
      </div>
    </section>

    <!-- sticky pay bar -->
    <div class="fixed bottom-0 inset-x-0 z-40 border-t border-default bg-default/90 backdrop-blur">
      <div class="mx-auto max-w-md lg:max-w-2xl px-4 py-3">
        <UButton
          block
          size="lg"
          color="primary"
          :disabled="!canPay"
          :label="`${t('store.checkout.pay')} ${fmtCzk(total)}`"
          @click="pay"
        />
        <p class="text-xs text-muted text-center mt-2">{{ t('store.checkout.stripeNote') }}</p>
      </div>
    </div>
  </div>

  <!-- STATE: done -->
  <div v-else class="mx-auto max-w-md lg:max-w-xl px-4 pt-10 lg:pt-16 pb-12">
    <div class="text-center">
      <div class="mx-auto flex size-12 items-center justify-center rounded-full bg-success/10 text-success">
        <UIcon name="i-lucide-check" class="size-6" />
      </div>
      <h1 class="text-xl font-bold text-highlighted mt-4">{{ t('storeSeries.doneTitle') }}</h1>
      <p class="text-sm text-muted mt-1.5">{{ t('storeSeries.doneDesc', { email: buyer.email }) }}</p>
    </div>

    <!-- recap -->
    <UPageCard variant="outline" class="mt-8" :ui="{ container: 'p-4 sm:p-4' }">
      <p class="text-sm font-semibold text-highlighted">{{ series.name }}</p>
      <p class="text-xs text-muted mt-0.5">{{ t('storeSeries.membershipKicker') }} · {{ series.venue }} · {{ series.city }}</p>

      <USeparator class="my-3" />

      <ul class="flex flex-col gap-2">
        <li v-for="p in picked" :key="`${p.offerId}:${p.row}:${p.seat}`" class="flex items-start justify-between gap-3 text-sm">
          <div class="min-w-0">
            <p class="text-toned truncate">{{ offerName(p.offerId) }} · {{ p.label }}</p>
          </div>
          <span class="text-muted tabular-nums shrink-0">{{ fmtCzk(p.price) }}</span>
        </li>
      </ul>

      <USeparator class="my-3" />

      <div class="flex items-center justify-between">
        <span class="text-sm text-muted">{{ t('store.checkout.total') }}</span>
        <span class="text-base font-bold text-highlighted tabular-nums">{{ fmtCzk(total) }}</span>
      </div>
    </UPageCard>

    <UButton
      :to="organizerLink"
      block
      class="mt-8"
      color="primary"
      :label="t('storeSeries.backToOrganizer')"
    />
  </div>
</template>
