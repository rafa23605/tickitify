<script setup lang="ts">
import { h } from 'vue'
import type { TableColumn } from '@nuxt/ui'
import { REVENUE_SERIES, TILES, RECENT_ORDERS } from '~/utils/dashboard'
import type { RangeKey, RevenuePoint, RecentOrder } from '~/utils/dashboard'

definePageMeta({ layout: 'dashboard' })

const UBadge = resolveComponent('UBadge')

const t = useT()
useHead({ title: () => `${t('dashboard.docTitle')} · Tickitify` })

/* ——— toolbar filters ——— */
const range = ref<RangeKey>('14d')
const period = ref<'daily' | 'weekly'>('daily')

const rangeItems = computed(() => [
  { label: t('dashboard.range14'), value: '14d' },
  { label: t('dashboard.range30'), value: '30d' },
  { label: t('dashboard.rangeSeason'), value: 'season' }
])

const periodItems = computed(() => [
  { label: t('dashboard.periodDaily'), value: 'daily' },
  { label: t('dashboard.periodWeekly'), value: 'weekly' }
])

/** range picks the series; weekly period sums consecutive 7-day chunks (season data is already weekly) */
const visiblePoints = computed<RevenuePoint[]>(() => {
  const pts = REVENUE_SERIES[range.value]
  if (period.value === 'weekly' && range.value !== 'season') {
    const grouped: RevenuePoint[] = []
    for (let i = 0; i < pts.length; i += 7) {
      const chunk = pts.slice(i, i + 7)
      grouped.push({ label: chunk[0]!.label, value: chunk.reduce((s, p) => s + p.value, 0) })
    }
    return grouped
  }
  return pts
})

const revenueTotal = computed(() => visiblePoints.value.reduce((s, p) => s + p.value, 0))

/* ——— recent orders table ——— */
const columns = computed<TableColumn<RecentOrder>[]>(() => [
  {
    accessorKey: 'id',
    header: t('dashboard.colOrder'),
    cell: ({ row }) => h('span', { class: 'font-medium text-highlighted tabular-nums' }, `#${row.original.id}`)
  },
  {
    accessorKey: 'dateLabel',
    header: t('dashboard.colDate'),
    cell: ({ row }) => h('span', { class: 'block tabular-nums text-muted' }, row.original.dateLabel)
  },
  {
    id: 'status',
    header: t('dashboard.colStatus'),
    cell: ({ row }) => h(UBadge, {
      label: row.original.status === 'paid' ? t('dashboard.statusPaid') : t('dashboard.statusFailed'),
      color: row.original.status === 'paid' ? 'success' : 'error',
      variant: 'subtle',
      size: 'sm'
    })
  },
  { accessorKey: 'event', header: t('dashboard.colEvent') },
  {
    accessorKey: 'email',
    header: t('dashboard.colBuyer'),
    cell: ({ row }) => h('span', { class: 'text-muted' }, row.original.email)
  },
  {
    accessorKey: 'amount',
    header: () => h('span', { class: 'block text-right' }, t('dashboard.colAmount')),
    cell: ({ row }) => h('span', { class: 'block text-right tabular-nums font-semibold text-highlighted' }, `${row.original.amount.toLocaleString('cs-CZ')} Kč`)
  }
])
</script>

<template>
  <UDashboardPanel id="home">
    <template #header>
      <UDashboardNavbar :title="t('dashboard.title')">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>
        <template #right>
          <UButton :label="t('dashboard.newEvent')" icon="i-lucide-plus" color="primary" to="/events/new" />
        </template>
      </UDashboardNavbar>

      <UDashboardToolbar>
        <template #left>
          <USelect
            v-model="range"
            :items="rangeItems"
            variant="ghost"
            icon="i-lucide-calendar"
            class="w-44"
          />
          <USelect
            v-model="period"
            :items="periodItems"
            variant="ghost"
            class="w-28"
          />
        </template>
      </UDashboardToolbar>
    </template>

    <template #body>
      <div class="mx-auto w-full max-w-5xl flex flex-col gap-6">
        <!-- stat tiles -->
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div
            v-for="tile in TILES"
            :key="tile.key"
            class="rounded-lg ring ring-default bg-default p-4"
          >
            <div class="flex items-center gap-2.5">
              <span class="rounded-full bg-primary/10 text-primary p-2">
                <UIcon :name="tile.icon" class="size-4 block" />
              </span>
              <p class="text-[11px] font-semibold uppercase tracking-wide text-muted">{{ t(`dashboard.${tile.key}`) }}</p>
            </div>
            <div class="flex items-baseline gap-2 mt-3">
              <p class="text-2xl font-semibold text-highlighted tabular-nums">{{ tile.value }}</p>
              <UBadge :label="tile.delta" :color="tile.deltaColor" variant="subtle" size="sm" />
            </div>
          </div>
        </div>

        <!-- revenue -->
        <div class="rounded-lg ring ring-default bg-default p-4 sm:p-6">
          <p class="text-[11px] font-semibold uppercase tracking-wide text-muted">{{ t('dashboard.revenueTitle') }}</p>
          <p class="text-3xl font-semibold text-highlighted tabular-nums mt-1">{{ revenueTotal.toLocaleString('cs-CZ') }} Kč</p>
          <RevenueChart :points="visiblePoints" class="mt-6" />
        </div>

        <!-- recent orders -->
        <UPageCard
          variant="outline"
          :title="t('dashboard.recentTitle')"
          :description="t('dashboard.recentDesc')"
        >
          <UTable
            :data="RECENT_ORDERS"
            :columns="columns"
            class="mt-2"
            :ui="{ td: 'py-3', th: 'py-2.5' }"
          />
        </UPageCard>
      </div>
    </template>
  </UDashboardPanel>
</template>
