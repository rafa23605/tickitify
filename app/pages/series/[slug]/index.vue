<script setup lang="ts">
import { h } from 'vue'
import type { TableColumn } from '@nuxt/ui'
import type { MembershipOffer } from '~/utils/series'

definePageMeta({ layout: 'dashboard' })

const t = useT()
const route = useRoute()
const slug = computed(() => String(route.params.slug))

const seriesList = useSeries()
const series = computed(() => seriesList.value.find(s => s.slug === slug.value))

useHead({ title: () => `${series.value?.name ?? t('series.title')} · Tickitify` })

const adminEvents = useAdminEvents()
const events = computed(() => adminEvents.value.filter(e => e.series === slug.value))

/* ——— series is a mini-workspace, same tab pattern as the event workspace ——— */
const tab = ref('overview')
const tabs = computed(() => [
  { label: t('series.tabOverview'), value: 'overview' },
  { label: t('series.tabEvents'), value: 'events', badge: events.value.length || undefined },
  { label: t('series.tabMemberships'), value: 'memberships', badge: series.value?.memberships.length || undefined }
])

/* ——— overview tab ——— */
const fmtKc = (n: number) => `${n.toLocaleString('cs-CZ')} Kč`
const soldTotal = computed(() => (series.value ? membershipsSold(series.value) : 0))
const capTotal = computed(() => (series.value ? membershipsTotal(series.value) : 0))
const revenueTotal = computed(() => (series.value ? membershipRevenue(series.value) : 0))
const nextEvent = computed(() => events.value.find(e => e.status === 'published'))

/* ——— events tab: lifecycle filter, the full list lives here, not on the overview ——— */
const evFilter = ref('all')
const evCounts = computed(() => ({
  upcoming: events.value.filter(e => e.status === 'published').length,
  drafts: events.value.filter(e => e.status === 'draft').length,
  past: events.value.filter(e => e.status === 'completed' || e.status === 'cancelled').length
}))
const evFilterItems = computed(() => [
  { label: `${t('series.evFilterAll')} (${events.value.length})`, value: 'all' },
  { label: `${t('series.evFilterUpcoming')} (${evCounts.value.upcoming})`, value: 'upcoming' },
  { label: `${t('series.evFilterDrafts')} (${evCounts.value.drafts})`, value: 'drafts' },
  { label: `${t('series.evFilterPast')} (${evCounts.value.past})`, value: 'past' }
])
const evFiltered = computed(() => {
  switch (evFilter.value) {
    case 'upcoming': return events.value.filter(e => e.status === 'published')
    case 'drafts': return events.value.filter(e => e.status === 'draft')
    case 'past': return events.value.filter(e => e.status === 'completed' || e.status === 'cancelled')
    default: return events.value
  }
})

/* ——— memberships tab ——— */
const UProgress = resolveComponent('UProgress')

const columns = computed<TableColumn<MembershipOffer>[]>(() => [
  {
    accessorKey: 'name',
    header: t('series.colName'),
    cell: ({ row }) => h('div', { class: 'min-w-0 max-w-72' }, [
      h('p', { class: 'font-medium text-highlighted' }, row.original.name),
      row.original.description
        ? h('p', { class: 'text-xs text-muted mt-0.5 line-clamp-2' }, row.original.description)
        : null
    ])
  },
  {
    id: 'seats',
    header: t('series.colSeats'),
    cell: ({ row }) => h('span', { class: 'tabular-nums' }, t('series.seatsValue', { n: row.original.total }))
  },
  {
    accessorKey: 'price',
    header: t('series.colPrice'),
    cell: ({ row }) => h('span', { class: 'tabular-nums' }, fmtKc(row.original.price))
  },
  {
    id: 'saleWindow',
    header: t('series.colSaleWindow'),
    cell: ({ row }) => (row.original.saleStartLabel
      ? h('span', { class: 'text-sm tabular-nums text-muted' }, `${row.original.saleStartLabel} – ${row.original.saleEndLabel}`)
      : h('span', { class: 'text-dimmed' }, '—'))
  },
  {
    id: 'sold',
    header: t('series.colSold'),
    cell: ({ row }) => h('div', { class: 'flex flex-col gap-1' }, [
      h('span', { class: 'text-sm tabular-nums' }, [
        h('span', { class: 'font-medium text-highlighted' }, row.original.sold.toLocaleString('cs-CZ')),
        h('span', { class: 'text-muted' }, ` / ${row.original.total.toLocaleString('cs-CZ')}`)
      ]),
      h(UProgress, { modelValue: row.original.sold, max: row.original.total, size: 'sm', class: 'w-24' })
    ])
  },
  {
    id: 'revenue',
    header: t('series.colRevenue'),
    meta: { class: { th: 'text-right', td: 'text-right' } },
    cell: ({ row }) => h('span', { class: 'block tabular-nums font-semibold text-highlighted' }, fmtKc(row.original.sold * row.original.price))
  }
])

const notFoundActions = computed(() => [
  { label: t('series.backToList'), icon: 'i-lucide-arrow-left', color: 'neutral' as const, variant: 'outline' as const, to: '/series' }
])
</script>

<template>
  <UDashboardPanel id="series-detail">
    <template #header>
      <UDashboardNavbar :title="series?.name ?? t('series.title')">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>
        <template #right>
          <UButton
            v-if="series"
            :label="t('series.newEventInSeries')"
            icon="i-lucide-plus"
            color="primary"
            :to="`/events/new?series=${slug}`"
          />
        </template>
      </UDashboardNavbar>
    </template>

    <template #body>
      <div class="w-full pb-24">
        <template v-if="series">
          <!-- header block -->
          <UBreadcrumb
            :items="[
              { label: t('series.breadcrumb'), icon: 'i-lucide-layers', to: '/series' },
              { label: series.name }
            ]"
          />

          <p class="flex items-center gap-1.5 text-sm text-muted mt-4">
            <UIcon name="i-lucide-map-pin" class="size-3.5 shrink-0 text-dimmed" />
            {{ series.venue }} · {{ series.city }}
            <template v-if="series.tagline">
              <span class="text-dimmed">·</span>
              {{ series.tagline }}
            </template>
          </p>

          <UTabs
            v-model="tab"
            :items="tabs"
            :content="false"
            color="primary"
            variant="link"
            class="mt-6 mb-8"
          />

          <!-- ════ Přehled ════ -->
          <div v-if="tab === 'overview'" class="flex flex-col gap-6">
            <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <div class="rounded-lg ring ring-default bg-default p-4">
                <p class="text-[11px] font-semibold uppercase tracking-wide text-muted">{{ t('series.tileSold') }}</p>
                <p class="text-2xl font-semibold text-highlighted tabular-nums mt-2">
                  {{ soldTotal.toLocaleString('cs-CZ') }}<span class="text-muted text-base font-normal"> / {{ capTotal.toLocaleString('cs-CZ') }}</span>
                </p>
                <UProgress :model-value="soldTotal" :max="capTotal" size="sm" class="mt-2" />
              </div>
              <div class="rounded-lg ring ring-default bg-default p-4">
                <p class="text-[11px] font-semibold uppercase tracking-wide text-muted">{{ t('series.tileRevenue') }}</p>
                <p class="text-2xl font-semibold text-highlighted tabular-nums mt-2">{{ fmtKc(revenueTotal) }}</p>
                <p class="text-xs text-muted mt-1">{{ t('series.membershipsSold', { sold: soldTotal, total: capTotal }) }}</p>
              </div>
              <div class="rounded-lg ring ring-default bg-default p-4">
                <p class="text-[11px] font-semibold uppercase tracking-wide text-muted">{{ t('series.tileEvents') }}</p>
                <p class="text-2xl font-semibold text-highlighted tabular-nums mt-2">{{ events.length }}</p>
                <p class="text-xs text-muted mt-1">
                  {{ t('series.onSaleCount', { n: evCounts.upcoming }) }} · {{ t('series.draftsCount', { n: evCounts.drafts }) }}
                </p>
              </div>
            </div>

            <!-- next event — the only event row outside the Events tab -->
            <div>
              <h3 class="text-[11px] font-semibold uppercase tracking-wide text-muted">{{ t('series.evNextTitle') }}</h3>
              <EventsTable v-if="nextEvent" :events="[nextEvent]" hide-series-chip class="mt-1" />
              <p v-else class="text-sm text-muted mt-2">{{ t('series.evNoUpcoming') }}</p>
            </div>

            <p class="flex items-center gap-1.5 text-xs text-dimmed">
              <UIcon name="i-lucide-info" class="size-3.5 shrink-0" />
              {{ t('series.alsoInEvents') }}
            </p>
          </div>

          <!-- ════ Události ════ -->
          <div v-else-if="tab === 'events'" class="flex flex-col gap-4">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <p class="text-sm text-muted">{{ t('series.eventsDesc') }}</p>
              <USelect
                v-model="evFilter"
                :items="evFilterItems"
                size="sm"
                class="w-44"
              />
            </div>

            <EventsTable v-if="evFiltered.length" :events="evFiltered" hide-series-chip />
            <UPageCard v-else-if="!events.length" variant="outline" :ui="{ container: 'py-8' }">
              <UEmpty
                icon="i-lucide-calendar-plus"
                :title="t('series.eventsEmpty')"
                :description="t('series.eventsEmptyDesc')"
                :actions="[{ label: t('series.newEventInSeries'), icon: 'i-lucide-plus', to: `/events/new?series=${slug}` }]"
              />
            </UPageCard>
          </div>

          <!-- ════ Abonementy ════ -->
          <div v-else class="flex flex-col gap-4">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <p class="text-sm text-muted">{{ t('series.membershipsDesc') }}</p>
              <UButton
                :label="t('series.newMembership')"
                icon="i-lucide-plus"
                color="neutral"
                variant="outline"
                size="sm"
                :to="`/series/${slug}/memberships/new`"
              />
            </div>

            <UTable
              v-if="series.memberships.length"
              :data="series.memberships"
              :columns="columns"
              :ui="{ td: 'py-3', th: 'py-2.5' }"
            />
            <p v-else class="text-sm text-muted">{{ t('series.membershipsEmpty') }}</p>

            <p class="flex items-center gap-1.5 text-xs text-muted">
              <UIcon name="i-lucide-info" class="size-3.5 shrink-0" />
              {{ t('series.lockNote') }}
            </p>
          </div>
        </template>

        <!-- unknown slug -->
        <UEmpty
          v-else
          icon="i-lucide-layers"
          :title="t('series.notFoundTitle')"
          :description="t('series.notFoundDesc')"
          :actions="notFoundActions"
          class="py-16"
        />
      </div>
    </template>
  </UDashboardPanel>
</template>
