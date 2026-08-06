<script setup lang="ts">
import { h, resolveComponent } from 'vue'
import type { TableColumn } from '@nuxt/ui'
import type { AdminEvent } from '~/composables/useAdminEvents'

/**
 * The one canonical events list — used on /events and inside a series detail.
 * Columns: date · event (+ series chip) · status · sold · revenue · chevron.
 */
const props = defineProps<{
  events: AdminEvent[]
  /** hide the series column (e.g. inside a series detail where it repeats the page title) */
  hideSeriesChip?: boolean
}>()

const t = useT()

const UBadge = resolveComponent('UBadge')
const UProgress = resolveComponent('UProgress')
const UIcon = resolveComponent('UIcon')

const seriesList = useSeries()
const seriesName = (slug?: string) => (slug ? seriesList.value.find(s => s.slug === slug)?.name : undefined)

const statusBadge = (ev: AdminEvent) => {
  switch (ev.status) {
    case 'published': return { label: t('events.status.published'), color: 'success' as const, variant: 'subtle' as const }
    case 'draft': return { label: t('events.status.draft'), color: 'neutral' as const, variant: 'subtle' as const }
    case 'completed': return { label: t('events.status.completed'), color: 'neutral' as const, variant: 'outline' as const }
    default: return { label: t('events.status.cancelled'), color: 'error' as const, variant: 'subtle' as const }
  }
}

const fmt = (n: number) => n.toLocaleString('cs-CZ')

const columns = computed<TableColumn<AdminEvent>[]>(() => [
  {
    accessorKey: 'day',
    header: t('events.colDate'),
    cell: ({ row }) => h('div', { class: 'flex flex-col items-center w-10 shrink-0' }, [
      h('span', { class: 'text-lg font-bold text-highlighted leading-none tabular-nums' }, row.original.day),
      h('span', { class: 'text-[11px] font-semibold uppercase text-muted mt-1' }, row.original.month)
    ])
  },
  {
    accessorKey: 'title',
    header: t('events.colEvent'),
    cell: ({ row }) => h('div', { class: 'min-w-0' }, [
      h('span', { class: 'font-medium text-highlighted' }, row.original.title),
      h('p', { class: 'text-sm text-muted mt-0.5 truncate' }, `${row.original.venue} · ${row.original.city} · ${row.original.weekday} ${row.original.time}`)
    ])
  },
  ...(props.hideSeriesChip
    ? []
    : [{
        id: 'series',
        header: t('events.colSeries'),
        cell: ({ row }: any) => {
          const series = seriesName(row.original.series)
          return series
            ? h(UBadge, { label: series, color: 'neutral', variant: 'outline', size: 'sm', icon: 'i-lucide-layers' })
            : h('span', { class: 'text-dimmed' }, '—')
        }
      } satisfies TableColumn<AdminEvent>]),
  {
    id: 'status',
    header: t('events.colStatus'),
    cell: ({ row }) => h(UBadge, { ...statusBadge(row.original), size: 'sm' })
  },
  {
    id: 'sold',
    header: t('events.colSold'),
    cell: ({ row }) => {
      const ev = row.original
      if (ev.status === 'published' || ev.status === 'completed') {
        return h('div', { class: 'w-40' }, [
          h('p', { class: 'text-sm tabular-nums' }, [
            h('span', { class: 'font-medium text-highlighted' }, fmt(ev.sold ?? 0)),
            h('span', { class: 'text-muted' }, ` / ${fmt(ev.capacity ?? 0)}`)
          ]),
          ev.status === 'published'
            ? h(UProgress, { modelValue: ev.sold, max: ev.capacity, size: 'sm', class: 'mt-1' })
            : null
        ])
      }
      if (ev.note?.k === 'ticketsRefunded') return h('span', { class: 'text-sm text-muted' }, t('events.ticketsRefunded', { n: ev.note.n }))
      if (ev.note?.k === 'updatedDaysAgo') return h('span', { class: 'text-sm text-dimmed' }, t('events.updatedDaysAgo', { n: ev.note.n }))
      return h('span', { class: 'text-dimmed' }, '—')
    }
  },
  {
    id: 'revenue',
    header: () => h('span', { class: 'block text-right' }, t('events.colRevenue')),
    cell: ({ row }) => {
      const ev = row.original
      if (ev.revenue) return h('span', { class: 'block text-right tabular-nums font-semibold text-highlighted' }, ev.revenue)
      if (ev.status === 'draft') return h('span', { class: 'block text-right text-sm text-primary font-medium' }, t('events.continueSetup'))
      return h('span', { class: 'block text-right text-dimmed' }, '—')
    }
  },
  {
    id: 'open',
    header: () => h('span', { class: 'sr-only' }, t('events.colEvent')),
    cell: () => h(UIcon, { name: 'i-lucide-chevron-right', class: 'size-4 text-dimmed block' })
  }
])

const openEvent = (_e: Event, row: any) => {
  const ev: AdminEvent = row.original
  if (ev.status === 'draft') {
    navigateTo(`/events/new?draft=${ev.slug}${ev.series ? `&series=${ev.series}` : ''}`)
  } else {
    navigateTo(`/events/${ev.slug}`)
  }
}
</script>

<template>
  <UTable
    :data="events"
    :columns="columns"
    :ui="{ td: 'py-3.5', tr: 'cursor-pointer hover:bg-elevated/40 transition-colors' }"
    @select="openEvent"
  />
</template>
