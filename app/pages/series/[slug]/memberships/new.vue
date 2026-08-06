<script setup lang="ts">
import { EDIT_SECTORS } from '~/utils/eventConfig'
import type { SeatLock } from '~/components/SeatMapEditor.vue'

definePageMeta({ layout: 'dashboard' })

const t = useT()
const route = useRoute()
const toast = useToast()
const slug = computed(() => String(route.params.slug))

const seriesList = useSeries()
const series = computed(() => seriesList.value.find(s => s.slug === slug.value))

useHead({ title: () => `${t('series.memNewTitle')} · Tickitify` })

/* ——— sector picker ———
   seat layouts are managed per venue by the Tickitify team; the prototype
   ships the Královka Arena layout only — other venues get an info state */
const hasSeatMap = computed(() => series.value?.venue === 'Královka Arena')
const sectorId = ref(EDIT_SECTORS[0]!.id)
const sectorItems = EDIT_SECTORS.map(s => ({ label: s.name, value: s.id }))
const sector = computed(() => EDIT_SECTORS.find(s => s.id === sectorId.value) ?? EDIT_SECTORS[0]!)

/* ——— seat selection (single sector at a time) ——— */
const selectedSeats = reactive<Record<string, true>>({})
const clearSelection = () => {
  for (const k of Object.keys(selectedSeats)) delete selectedSeats[k]
}
watch(sectorId, clearSelection)

/** seats already locked by the series' existing memberships */
const lockedKeys = computed(() => (series.value ? membershipLockedKeys(series.value) : new Set<string>()))
const isLocked = (key: string): SeatLock => (lockedKeys.value.has(key) ? 'membership' : null)

const toggleSeat = (key: string) => {
  if (selectedSeats[key]) delete selectedSeats[key]
  else selectedSeats[key] = true
}

const toggleRow = (rowIndex: number) => {
  const s = sector.value
  const keys = Array.from({ length: s.seats }, (_, i) => `${s.id}:${rowIndex}:${i}`)
    .filter(k => !lockedKeys.value.has(k))
  if (!keys.length) return
  const allSelected = keys.every(k => selectedSeats[k])
  for (const k of keys) {
    if (allSelected) delete selectedSeats[k]
    else selectedSeats[k] = true
  }
}

const onLockedClick = () => {
  toast.add({
    title: t('series.membershipSeatToast'),
    description: t('series.membershipSeatToastDesc'),
    icon: 'i-lucide-lock',
    color: 'warning'
  })
}

/* ——— membership config ——— */
const name = ref('')
const description = ref('')
const price = ref<number | null>(4900)
const saleStart = ref<any>(null)
const saleEnd = ref<any>(null)
const fmtDate = (d: any) => (d ? `${d.day}. ${d.month}. ${d.year}` : undefined)

const selCount = computed(() => Object.keys(selectedSeats).length)
const canCreate = computed(() => selCount.value > 0 && name.value.trim().length > 0 && (price.value ?? 0) > 0 && !!saleStart.value && !!saleEnd.value)

const create = () => {
  const s = series.value
  if (!s || !canCreate.value) return

  const perRow: Record<number, number> = {}
  for (const key of Object.keys(selectedSeats)) {
    const r = Number(key.split(':')[1])
    perRow[r] = (perRow[r] ?? 0) + 1
  }
  const rows = Object.keys(perRow).map(Number).sort((a, b) => a - b)
  const seatsPerRow = Math.max(...Object.values(perRow))

  s.memberships.push({
    id: `m-${Date.now()}`,
    name: name.value.trim(),
    sectorId: sector.value.id,
    sectorName: sector.value.name,
    rows,
    seatsPerRow,
    // выбор может покрывать часть ряда — явные ключи мест являются истиной
    seatKeys: Object.keys(selectedSeats),
    price: price.value ?? 0,
    total: selCount.value,
    sold: 0,
    description: description.value.trim() || undefined,
    saleStartLabel: fmtDate(saleStart.value),
    saleEndLabel: fmtDate(saleEnd.value)
  })

  toast.add({
    title: t('series.memCreatedToast'),
    description: t('series.memCreatedToastDesc', { n: selCount.value }),
    icon: 'i-lucide-check-circle',
    color: 'success'
  })
  navigateTo(`/series/${slug.value}`)
}

const notFoundActions = computed(() => [
  { label: t('series.backToList'), icon: 'i-lucide-arrow-left', color: 'neutral' as const, variant: 'outline' as const, to: '/series' }
])
</script>

<template>
  <UDashboardPanel id="membership-new">
    <template #header>
      <UDashboardNavbar :title="t('series.memNewTitle')">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>
        <template #right>
          <UButton
            v-if="series"
            :label="t('series.cancel')"
            color="neutral"
            variant="ghost"
            :to="`/series/${slug}`"
          />
        </template>
      </UDashboardNavbar>
    </template>

    <template #body>
      <div class="w-full">
        <template v-if="series">
          <UBreadcrumb
            :items="[
              { label: t('series.breadcrumb'), icon: 'i-lucide-layers', to: '/series' },
              { label: series.name, to: `/series/${slug}` },
              { label: t('series.memBreadcrumb') }
            ]"
          />
          <p class="text-sm text-muted mt-2">{{ t('series.memNewDesc') }}</p>

          <div class="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-6 items-start mt-6">
            <!-- seat picker -->
            <UPageCard
              variant="outline"
              :title="t('series.pickTitle')"
              :description="t('series.pickDesc')"
              class="min-w-0"
            >
              <UAlert
                v-if="!hasSeatMap"
                color="info"
                variant="subtle"
                icon="i-lucide-map"
                :title="t('series.noMapTitle')"
                :description="t('series.noMapDesc')"
                class="mt-2"
              />

              <template v-else>
                <UTabs
                  v-model="sectorId"
                  :items="sectorItems"
                  :content="false"
                  color="primary"
                  size="sm"
                  class="w-fit mt-2"
                />

                <div class="mt-6 flex justify-center">
                  <SeatMapEditor
                    :sector="sector"
                    :assignments="{}"
                    :styles="{}"
                    :selected="selectedSeats"
                    :is-locked="isLocked"
                    size="lg"
                    @toggle-seat="toggleSeat"
                    @toggle-row="toggleRow"
                    @locked-click="onLockedClick"
                  />
                </div>
              </template>

              <USeparator class="my-4" />

              <!-- legend -->
              <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-muted">
                <span class="flex items-center gap-1.5">
                  <span class="size-4 rounded bg-elevated" /> {{ t('series.legendFree') }}
                </span>
                <span class="flex items-center gap-1.5">
                  <span class="size-4 rounded bg-elevated ring-2 ring-primary ring-offset-1 ring-offset-(--ui-bg)" /> {{ t('series.legendSelected') }}
                </span>
                <span class="flex items-center gap-1.5">
                  <span class="size-4 rounded bg-primary/10 text-primary flex items-center justify-center text-[9px] font-semibold">A</span>
                  {{ t('series.legendMembership') }}
                </span>
              </div>
            </UPageCard>

            <!-- membership config -->
            <UPageCard
              variant="outline"
              :title="t('series.configTitle')"
              class="lg:sticky lg:top-4"
            >
              <div class="flex flex-col gap-4 mt-2">
                <UFormField :label="t('series.memNameLabel')" :help="t('series.memNameHelp')">
                  <UInput
                    v-model="name"
                    :placeholder="t('series.memNamePlaceholder')"
                    class="w-full"
                  />
                </UFormField>

                <UFormField :label="t('series.memDescLabel')" :help="t('series.memDescHelp')">
                  <UTextarea
                    v-model="description"
                    :rows="3"
                    :placeholder="t('series.memDescPlaceholder')"
                    class="w-full"
                  />
                </UFormField>

                <UFormField :label="t('series.priceLabel')" :help="t('series.priceHelp')">
                  <UInputNumber
                    v-model="price"
                    :min="0"
                    :step="100"
                    :format-options="{ maximumFractionDigits: 0 }"
                    class="w-full"
                  />
                </UFormField>

                <USeparator />

                <div>
                  <p class="text-sm font-medium text-highlighted">{{ t('series.saleWindowTitle') }}</p>
                  <p class="text-xs text-muted mt-0.5">{{ t('series.saleWindowHelp') }}</p>
                  <div class="grid grid-cols-2 gap-3 mt-3">
                    <UFormField :label="t('series.saleStartLabel')" required>
                      <UInputDate v-model="saleStart" locale="cs-CZ" class="w-full" />
                    </UFormField>
                    <UFormField :label="t('series.saleEndLabel')" required>
                      <UInputDate v-model="saleEnd" locale="cs-CZ" class="w-full" />
                    </UFormField>
                  </div>
                </div>

                <USeparator />

                <p
                  class="flex items-center gap-1.5 text-sm tabular-nums"
                  :class="selCount ? 'font-medium text-highlighted' : 'text-muted'"
                >
                  <UIcon
                    name="i-lucide-armchair"
                    class="size-4 shrink-0"
                    :class="selCount ? 'text-primary' : 'text-dimmed'"
                  />
                  {{ t('series.seatsSelected', { n: selCount }) }}
                </p>

                <UButton
                  :label="t('series.createMembership')"
                  icon="i-lucide-check"
                  color="primary"
                  block
                  :disabled="!canCreate"
                  @click="create"
                />
              </div>
            </UPageCard>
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
