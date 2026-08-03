<script setup lang="ts">
definePageMeta({ layout: 'dashboard' })

const t = useT()
useHead({ title: () => `${t('series.title')} · Tickitify` })

const toast = useToast()
const series = useSeries()
const adminEvents = useAdminEvents()

const fmtKc = (n: number) => `${n.toLocaleString('cs-CZ')} Kč`

const statsFor = (slug: string) => {
  const evs = adminEvents.value.filter(e => e.series === slug)
  return {
    total: evs.length,
    onSale: evs.filter(e => e.status === 'published').length,
    drafts: evs.filter(e => e.status === 'draft').length
  }
}

/* ——— new-series modal ——— */
const VENUES = [
  'Královka Arena · Praha',
  'O2 Arena · Praha',
  'Ostravar Aréna · Ostrava',
  'Hala Vodova · Brno'
]

const modalOpen = ref(false)
const draftName = ref('')
const draftVenue = ref<string | undefined>(undefined)

const canCreate = computed(() => draftName.value.trim().length > 0 && !!draftVenue.value)

const slugify = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')

const createSeries = () => {
  if (!canCreate.value) return
  const [venue = '', city = ''] = (draftVenue.value ?? '').split(' · ')
  const base = slugify(draftName.value) || 'series'
  let slug = base
  let i = 2
  while (series.value.some(s => s.slug === slug)) slug = `${base}-${i++}`

  series.value.push({
    slug,
    name: draftName.value.trim(),
    venue,
    city,
    tagline: '',
    eventSlugs: [],
    memberships: []
  })

  modalOpen.value = false
  draftName.value = ''
  draftVenue.value = undefined
  toast.add({
    title: t('series.createdToast'),
    description: t('series.createdToastDesc'),
    icon: 'i-lucide-check-circle',
    color: 'success'
  })
  navigateTo(`/series/${slug}`)
}

const emptyActions = computed(() => [
  { label: t('series.newSeries'), icon: 'i-lucide-plus', size: 'lg' as const, onClick: () => { modalOpen.value = true } }
])
</script>

<template>
  <UDashboardPanel id="series">
    <template #header>
      <UDashboardNavbar :title="t('series.title')">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>
        <template #right>
          <UButton
            :label="t('series.newSeries')"
            icon="i-lucide-plus"
            color="primary"
            @click="modalOpen = true"
          />
        </template>
      </UDashboardNavbar>
    </template>

    <template #body>
      <div class="mx-auto w-full max-w-4xl">
        <template v-if="series.length">
          <p class="text-sm text-muted">{{ t('series.description') }}</p>

          <div class="flex flex-col gap-3 mt-6">
            <UPageCard
              v-for="s in series"
              :key="s.slug"
              :to="`/series/${s.slug}`"
              variant="outline"
              :ui="{ container: 'p-4 sm:p-5' }"
            >
              <div class="flex items-center gap-4 w-full">
                <span class="size-10 shrink-0 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                  <UIcon name="i-lucide-layers" class="size-5" />
                </span>

                <div class="flex-1 min-w-0">
                  <p class="font-semibold text-highlighted truncate">{{ s.name }}</p>
                  <p class="flex items-center gap-1.5 text-sm text-muted truncate mt-0.5">
                    <UIcon name="i-lucide-map-pin" class="size-3.5 shrink-0 text-dimmed" />
                    {{ s.venue }} · {{ s.city }}
                  </p>
                  <p class="flex items-center gap-1.5 text-sm text-muted truncate mt-1.5 tabular-nums">
                    <UIcon name="i-lucide-ticket" class="size-3.5 shrink-0 text-dimmed" />
                    {{ t('series.membershipsSold', { sold: membershipsSold(s), total: membershipsTotal(s) }) }}
                    <span class="text-dimmed">·</span>
                    <span class="font-medium text-highlighted">{{ fmtKc(membershipRevenue(s)) }}</span>
                    <span class="text-dimmed">{{ t('series.seasonRevenue') }}</span>
                  </p>
                </div>

                <div class="hidden sm:flex flex-col items-end gap-1 shrink-0">
                  <UBadge
                    :label="t('series.eventsCount', { n: statsFor(s.slug).total })"
                    icon="i-lucide-calendar"
                    color="neutral"
                    variant="subtle"
                    size="sm"
                  />
                  <p class="text-xs text-dimmed tabular-nums">
                    {{ t('series.onSaleCount', { n: statsFor(s.slug).onSale }) }} · {{ t('series.draftsCount', { n: statsFor(s.slug).drafts }) }}
                  </p>
                </div>

                <UIcon name="i-lucide-chevron-right" class="size-4 shrink-0 text-dimmed" />
              </div>
            </UPageCard>
          </div>
        </template>

        <!-- empty state -->
        <UPageCard v-else variant="outline" :ui="{ container: 'py-12' }">
          <UEmpty
            icon="i-lucide-layers"
            :title="t('series.emptyTitle')"
            :description="t('series.emptyDesc')"
            size="lg"
            :actions="emptyActions"
          />
        </UPageCard>
      </div>

      <!-- ════ new-series modal ════ -->
      <UModal
        v-model:open="modalOpen"
        :title="t('series.modalTitle')"
        :description="t('series.modalDesc')"
      >
        <template #body>
          <div class="flex flex-col gap-4">
            <UFormField :label="t('series.nameLabel')" :help="t('series.nameHelp')">
              <UInput
                v-model="draftName"
                :placeholder="t('series.namePlaceholder')"
                class="w-full"
              />
            </UFormField>
            <UFormField :label="t('series.venueLabel')" :help="t('series.venueHelp')">
              <USelectMenu
                v-model="draftVenue"
                :items="VENUES"
                :placeholder="t('series.venuePlaceholder')"
                icon="i-lucide-map-pin"
                class="w-full"
              />
            </UFormField>
          </div>
        </template>
        <template #footer="{ close }">
          <div class="flex w-full justify-end gap-2">
            <UButton :label="t('series.cancel')" color="neutral" variant="ghost" @click="close" />
            <UButton
              :label="t('series.create')"
              icon="i-lucide-plus"
              color="primary"
              :disabled="!canCreate"
              @click="createSeries"
            />
          </div>
        </template>
      </UModal>
    </template>
  </UDashboardPanel>
</template>
