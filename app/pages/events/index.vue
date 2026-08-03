<script setup lang="ts">
import { h, resolveComponent } from 'vue'
import type { TableColumn } from '@nuxt/ui'
import type { AdminEvent } from '~/components/EventRow.vue'

definePageMeta({ layout: 'dashboard' })

const t = useT()
useHead({ title: () => `${t('events.title')} · Tickitify` })

const UBadge = resolveComponent('UBadge')
const UProgress = resolveComponent('UProgress')
const UIcon = resolveComponent('UIcon')

/** Prototype-only switch between the two screen states */
const demoState = ref<'season' | 'empty'>('season')

const events = useAdminEvents()

/* ——— filters: status select + search (customers-table pattern from the reference) ——— */
const status = ref('all')
const search = ref('')

const counts = computed(() => ({
  all: events.value.length,
  published: events.value.filter(e => e.status === 'published').length,
  drafts: events.value.filter(e => e.status === 'draft').length,
  completed: events.value.filter(e => e.status === 'completed').length,
  cancelled: events.value.filter(e => e.status === 'cancelled').length
}))

const statusItems = computed(() => [
  { label: `${t('events.tabs.all')} (${counts.value.all})`, value: 'all' },
  { label: `${t('events.tabs.published')} (${counts.value.published})`, value: 'published' },
  { label: `${t('events.tabs.drafts')} (${counts.value.drafts})`, value: 'drafts' },
  { label: `${t('events.tabs.completed')} (${counts.value.completed})`, value: 'completed' },
  { label: `${t('events.tabs.cancelled')} (${counts.value.cancelled})`, value: 'cancelled' }
])

const visible = computed(() => {
  let list = events.value
  switch (status.value) {
    case 'published': list = list.filter(e => e.status === 'published'); break
    case 'drafts': list = list.filter(e => e.status === 'draft'); break
    case 'completed': list = list.filter(e => e.status === 'completed'); break
    case 'cancelled': list = list.filter(e => e.status === 'cancelled'); break
  }
  const q = search.value.trim().toLowerCase()
  if (q) list = list.filter(e => `${e.title} ${e.venue} ${e.city}`.toLowerCase().includes(q))
  return list
})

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

/* ——— table: date · event (+series chip) · status · sold · revenue ——— */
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
    cell: ({ row }) => {
      const series = seriesName(row.original.series)
      return h('div', { class: 'min-w-0' }, [
        h('div', { class: 'flex items-center gap-2 flex-wrap' }, [
          h('span', { class: 'font-medium text-highlighted' }, row.original.title),
          series
            ? h(UBadge, { label: series, color: 'neutral', variant: 'outline', size: 'sm', icon: 'i-lucide-layers' })
            : null
        ]),
        h('p', { class: 'text-sm text-muted mt-0.5 truncate' }, `${row.original.venue} · ${row.original.city} · ${row.original.weekday} ${row.original.time}`)
      ])
    }
  },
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

const emptyActions = computed(() => [
  { label: t('events.createFirst'), icon: 'i-lucide-plus', size: 'lg' as const, to: '/events/new' }
])

const wizardSteps = computed(() => [
  { title: t('events.steps.detailsT'), description: t('events.steps.detailsD'), icon: 'i-lucide-file-text' },
  { title: t('events.steps.typesT'), description: t('events.steps.typesD'), icon: 'i-lucide-tags' },
  { title: t('events.steps.seatsT'), description: t('events.steps.seatsD'), icon: 'i-lucide-armchair' },
  { title: t('events.steps.publishT'), description: t('events.steps.publishD'), icon: 'i-lucide-rocket' }
])
</script>

<template>
  <UDashboardPanel id="events">
    <template #header>
      <UDashboardNavbar :title="t('events.title')">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>
        <template #right>
          <UButton
            :label="t('events.newEvent')"
            icon="i-lucide-plus"
            color="primary"
            to="/events/new"
          />
        </template>
      </UDashboardNavbar>

      <UDashboardToolbar v-if="demoState === 'season'">
        <template #left>
          <UInput
            v-model="search"
            icon="i-lucide-search"
            :placeholder="t('events.searchPlaceholder')"
            class="w-56"
          />
          <USelect
            v-model="status"
            :items="statusItems"
            class="w-44"
          />
        </template>
        <template #right>
          <p class="hidden sm:block text-sm text-muted shrink-0">{{ t('events.thisWeek', { n: 2 }) }}</p>
        </template>
      </UDashboardToolbar>
    </template>

    <template #body>
      <!-- ════ STATE A · active season — full-width table ════ -->
      <div v-if="demoState === 'season'" class="w-full">
        <UTable
          :data="visible"
          :columns="columns"
          :ui="{ td: 'py-3.5', tr: 'cursor-pointer hover:bg-elevated/40 transition-colors' }"
          @select="openEvent"
        />
      </div>

      <!-- ════ STATE B · first login, no events ════ -->
      <div v-else class="w-full">
        <UPageCard variant="outline" :ui="{ container: 'py-12' }">
          <UEmpty
            icon="i-lucide-calendar-plus"
            :title="t('events.emptyTitle')"
            :description="t('events.emptyDesc')"
            size="lg"
            :actions="emptyActions"
          />
        </UPageCard>

        <UPageCard
          variant="subtle"
          :title="t('events.stepsTitle')"
          :description="t('events.stepsDesc')"
          class="mt-6"
        >
          <UStepper
            :items="wizardSteps"
            disabled
            color="neutral"
            size="sm"
            class="w-full mt-2"
          />

          <USeparator class="mt-6 mb-4" />
          <p class="text-xs text-muted">
            {{ t('events.payoutNotePre') }}
            <ULink to="/settings" class="text-primary">{{ t('events.connectStripe') }}</ULink>
            {{ t('events.payoutNotePost') }}
          </p>
        </UPageCard>
      </div>

      <!-- prototype state switcher (not part of the design) -->
      <div class="fixed bottom-5 right-5 z-50">
        <UFieldGroup size="sm" class="shadow-lg">
          <UButton
            :label="t('events.demoFirst')"
            color="neutral"
            :variant="demoState === 'empty' ? 'solid' : 'outline'"
            @click="demoState = 'empty'"
          />
          <UButton
            :label="t('events.demoActive')"
            color="neutral"
            :variant="demoState === 'season' ? 'solid' : 'outline'"
            @click="demoState = 'season'"
          />
        </UFieldGroup>
      </div>
    </template>
  </UDashboardPanel>
</template>
