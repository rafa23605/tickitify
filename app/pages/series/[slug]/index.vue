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

const UProgress = resolveComponent('UProgress')

const fmtKc = (n: number) => `${n.toLocaleString('cs-CZ')} Kč`

const columns = computed<TableColumn<MembershipOffer>[]>(() => [
  {
    accessorKey: 'name',
    header: t('series.colName'),
    cell: ({ row }) => h('span', { class: 'font-medium text-highlighted' }, row.original.name)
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
      <div class="mx-auto w-full max-w-4xl">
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

          <!-- events in this series -->
          <section class="mt-8" aria-label="Series events">
            <h2 class="font-semibold text-highlighted">{{ t('series.eventsTitle') }}</h2>
            <p class="text-sm text-muted mt-0.5">{{ t('series.eventsDesc') }}</p>

            <div v-if="events.length" class="flex flex-col gap-3 mt-4">
              <EventRow v-for="ev in events" :key="ev.slug" :event="ev" />
            </div>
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
              <UIcon name="i-lucide-lock" class="size-3.5 shrink-0" />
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
