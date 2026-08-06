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

/* ——— events list: tab filter (all / upcoming / drafts / past) keeps long
   seasons scannable; long tabs collapse after a few rows ——— */
const EV_CAP = 8
const evTab = ref('all')
const evCounts = computed(() => ({
  upcoming: events.value.filter(e => e.status === 'published').length,
  drafts: events.value.filter(e => e.status === 'draft').length,
  past: events.value.filter(e => e.status === 'completed' || e.status === 'cancelled').length
}))
const evTabs = computed(() => [
  { label: t('series.evFilterAll'), value: 'all', badge: events.value.length || undefined },
  { label: t('series.evFilterUpcoming'), value: 'upcoming', badge: evCounts.value.upcoming || undefined },
  { label: t('series.evFilterDrafts'), value: 'drafts', badge: evCounts.value.drafts || undefined },
  { label: t('series.evFilterPast'), value: 'past', badge: evCounts.value.past || undefined }
])
const evFiltered = computed(() => {
  switch (evTab.value) {
    case 'upcoming': return events.value.filter(e => e.status === 'published')
    case 'drafts': return events.value.filter(e => e.status === 'draft')
    case 'past': return events.value.filter(e => e.status === 'completed' || e.status === 'cancelled')
    default: return events.value
  }
})
const evExpanded = ref(false)
watch(evTab, () => { evExpanded.value = false })
const evShown = computed(() => (evExpanded.value ? evFiltered.value : evFiltered.value.slice(0, EV_CAP)))
const evHidden = computed(() => evFiltered.value.length - evShown.value.length)

/* ——— memberships ——— */
const UProgress = resolveComponent('UProgress')

const fmtKc = (n: number) => `${n.toLocaleString('cs-CZ')} Kč`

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

          <div class="mt-4">
            <p class="flex items-center gap-1.5 text-sm text-muted">
              <UIcon name="i-lucide-map-pin" class="size-3.5 shrink-0 text-dimmed" />
              {{ series.venue }} · {{ series.city }}
              <template v-if="series.tagline">
                <span class="text-dimmed">·</span>
                {{ series.tagline }}
              </template>
            </p>
            <p class="flex items-center gap-1.5 text-xs text-dimmed mt-2">
              <UIcon name="i-lucide-info" class="size-3.5 shrink-0" />
              {{ t('series.alsoInEvents') }}
            </p>
          </div>

          <!-- events in this series — tabs filter the one canonical table -->
          <section class="mt-8" aria-label="Series events">
            <h2 class="font-semibold text-highlighted">{{ t('series.eventsTitle') }}</h2>
            <p class="text-sm text-muted mt-0.5">{{ t('series.eventsDesc') }}</p>

            <template v-if="events.length">
              <UTabs
                v-model="evTab"
                :items="evTabs"
                :content="false"
                color="primary"
                variant="link"
                size="sm"
                class="mt-3"
              />

              <EventsTable :events="evShown" hide-series-chip class="mt-2" />
              <div v-if="evHidden > 0" class="flex justify-center mt-2">
                <UButton
                  :label="t('series.showAllEvents', { n: evFiltered.length })"
                  color="neutral"
                  variant="ghost"
                  size="sm"
                  trailing-icon="i-lucide-chevron-down"
                  @click="evExpanded = true"
                />
              </div>
            </template>
            <UPageCard v-else variant="outline" :ui="{ container: 'py-8' }" class="mt-4">
              <UEmpty
                icon="i-lucide-calendar-plus"
                :title="t('series.eventsEmpty')"
                :description="t('series.eventsEmptyDesc')"
                :actions="[{ label: t('series.newEventInSeries'), icon: 'i-lucide-plus', to: `/events/new?series=${slug}` }]"
              />
            </UPageCard>
          </section>

          <!-- memberships -->
          <UPageCard variant="outline" class="mt-8">
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p class="font-semibold text-highlighted">{{ t('series.membershipsTitle') }}</p>
                <p class="text-sm text-muted mt-0.5">{{ t('series.membershipsDesc') }}</p>
              </div>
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
              class="mt-2"
              :ui="{ td: 'py-3', th: 'py-2.5' }"
            />
            <p v-else class="text-sm text-muted mt-4">{{ t('series.membershipsEmpty') }}</p>

            <p class="flex items-center gap-1.5 text-xs text-muted mt-3">
              <UIcon name="i-lucide-info" class="size-3.5 shrink-0" />
              {{ t('series.lockNote') }}
            </p>
          </UPageCard>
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
