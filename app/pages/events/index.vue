<script setup lang="ts">
definePageMeta({ layout: 'dashboard' })

const t = useT()
useHead({ title: () => `${t('events.title')} · Tickitify` })

/** Prototype-only switch between the two screen states */
const demoState = ref<'season' | 'empty'>('season')

const events = useAdminEvents()

/* ——— filters: status + series + search (customers-table pattern from the reference) ——— */
const route = useRoute()
const status = ref('all')
const search = ref('')
const seriesFilter = ref(route.query.series ? String(route.query.series) : 'all')
const seriesList = useSeries()
const seriesFilterItems = computed(() => [
  { label: t('events.filterSeriesAll'), value: 'all' },
  ...seriesList.value.map(s => ({ label: s.name, value: s.slug })),
  { label: t('events.filterSeriesNone'), value: 'none' }
])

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
  if (seriesFilter.value === 'none') list = list.filter(e => !e.series)
  else if (seriesFilter.value !== 'all') list = list.filter(e => e.series === seriesFilter.value)
  const q = search.value.trim().toLowerCase()
  if (q) list = list.filter(e => `${e.title} ${e.venue} ${e.city}`.toLowerCase().includes(q))
  return list
})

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
          <USelect
            v-model="seriesFilter"
            :items="seriesFilterItems"
            icon="i-lucide-layers"
            class="w-56"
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
        <EventsTable :events="visible" />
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
