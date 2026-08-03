<script setup lang="ts">
import { h } from 'vue'
import { CalendarDate } from '@internationalized/date'
import type { TableColumn } from '@nuxt/ui'
import { REVENUE_DAILY, TILES, RECENT_ORDERS, SEASON_START, SEASON_TODAY } from '~/utils/dashboard'
import type { RevenuePoint, RecentOrder } from '~/utils/dashboard'

definePageMeta({ layout: 'dashboard' })

const UBadge = resolveComponent('UBadge')

const t = useT()
useHead({ title: () => `${t('dashboard.docTitle')} · Tickitify` })

/* ——— date range (calendar picker + presets) ——— */
const MIN_DATE = new CalendarDate(SEASON_START.year, SEASON_START.month, SEASON_START.day)
const MAX_DATE = new CalendarDate(SEASON_TODAY.year, SEASON_TODAY.month, SEASON_TODAY.day)

const range = shallowRef<{ start: CalendarDate, end: CalendarDate }>({
  start: MAX_DATE.subtract({ days: 13 }),
  end: MAX_DATE
})

const PRESETS = [
  { key: 'range7', days: 7 },
  { key: 'range14', days: 14 },
  { key: 'range30', days: 30 },
  { key: 'rangeSeason', days: null }
] as const

const applyPreset = (p: typeof PRESETS[number]) => {
  range.value = p.days
    ? { start: MAX_DATE.subtract({ days: p.days - 1 }), end: MAX_DATE }
    : { start: MIN_DATE, end: MAX_DATE }
}

const activePreset = computed(() => {
  const { start, end } = range.value
  if (!start || !end) return null
  for (const p of PRESETS) {
    const target = p.days
      ? { start: MAX_DATE.subtract({ days: p.days - 1 }), end: MAX_DATE }
      : { start: MIN_DATE, end: MAX_DATE }
    if (start.compare(target.start) === 0 && end.compare(target.end) === 0) return p.key
  }
  return null
})

const rangeLabel = computed(() => {
  const { start, end } = range.value
  if (!start || !end) return ''
  return `${start.day}. ${start.month}. – ${end.day}. ${end.month}. ${end.year}`
})

/* ——— period granularity ——— */
const period = ref<'daily' | 'weekly'>('daily')
const periodItems = computed(() => [
  { label: t('dashboard.periodDaily'), value: 'daily' },
  { label: t('dashboard.periodWeekly'), value: 'weekly' }
])

const toIso = (c: CalendarDate) => `${c.year}-${String(c.month).padStart(2, '0')}-${String(c.day).padStart(2, '0')}`

/** slice the season-long daily series by the picked range; weekly sums 7-day chunks */
const visiblePoints = computed<RevenuePoint[]>(() => {
  const { start, end } = range.value
  if (!start || !end) return []
  const a = toIso(start)
  const b = toIso(end)
  const pts = REVENUE_DAILY.filter(p => p.date >= a && p.date <= b)
  if (period.value === 'weekly') {
    const grouped: RevenuePoint[] = []
    for (let i = 0; i < pts.length; i += 7) {
      const chunk = pts.slice(i, i + 7)
      grouped.push({ date: chunk[0]!.date, label: chunk[0]!.label, value: chunk.reduce((s, p) => s + p.value, 0) })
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
          <UPopover :content="{ align: 'start', sideOffset: 8 }">
            <UButton
              icon="i-lucide-calendar"
              :label="rangeLabel"
              trailing-icon="i-lucide-chevron-down"
              color="neutral"
              variant="ghost"
              class="data-[state=open]:bg-elevated"
            />
            <template #content>
              <div class="flex items-stretch divide-x divide-default bg-default rounded-md">
                <div class="flex flex-col justify-center gap-0.5 p-2 min-w-40">
                  <UButton
                    v-for="p in PRESETS"
                    :key="p.key"
                    :label="t(`dashboard.${p.key}`)"
                    color="neutral"
                    :variant="activePreset === p.key ? 'soft' : 'ghost'"
                    class="justify-start"
                    @click="applyPreset(p)"
                  />
                </div>
                <UCalendar
                  v-model="range"
                  range
                  :number-of-months="2"
                  :min-value="MIN_DATE"
                  :max-value="MAX_DATE"
                  class="p-3"
                />
              </div>
            </template>
          </UPopover>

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
      <div class="w-full flex flex-col gap-4 sm:gap-6">
        <!-- stat tiles — one segmented card, like the reference -->
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-px rounded-lg ring ring-default bg-(--ui-border) overflow-hidden">
          <div
            v-for="tile in TILES"
            :key="tile.key"
            class="bg-default p-4 sm:p-5"
          >
            <span class="inline-flex rounded-full bg-primary/10 text-primary p-2.5">
              <UIcon :name="tile.icon" class="size-5 block" />
            </span>
            <p class="text-[11px] font-semibold uppercase tracking-wide text-muted mt-3">{{ t(`dashboard.${tile.key}`) }}</p>
            <div class="flex items-baseline gap-2 mt-1">
              <p class="text-2xl font-semibold text-highlighted tabular-nums">{{ tile.value }}</p>
              <UBadge :label="tile.delta" :color="tile.deltaColor" variant="subtle" size="sm" />
            </div>
          </div>
        </div>

        <!-- revenue — padded header, chart bleeding to the card edges -->
        <div class="rounded-lg ring ring-default bg-default overflow-hidden">
          <div class="px-4 sm:px-6 pt-4 sm:pt-6">
            <p class="text-[11px] font-semibold uppercase tracking-wide text-muted">{{ t('dashboard.revenueTitle') }}</p>
            <p class="text-3xl font-semibold text-highlighted tabular-nums mt-1">{{ revenueTotal.toLocaleString('cs-CZ') }} Kč</p>
          </div>
          <RevenueChart :points="visiblePoints" class="mt-4" />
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
