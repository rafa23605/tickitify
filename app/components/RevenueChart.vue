<script setup lang="ts">
import type { RevenuePoint } from '~/utils/dashboard'

/**
 * Custom-SVG area chart (chart exception, same as DonutChart.vue).
 * Smooth monotone line + gradient area drawn in a stretched viewBox,
 * crosshair/dot/tooltip rendered as an HTML overlay in % coordinates
 * so they stay undistorted.
 */
const props = defineProps<{ points: RevenuePoint[] }>()

const W = 600
const H = 240

const gradId = `rev-grad-${useId()}`

const maxValue = computed(() => Math.max(...props.points.map(p => p.value), 1))

/** point coords in viewBox space — 12px headroom at the top, baseline at H */
const coords = computed(() => {
  const n = props.points.length
  return props.points.map((p, i) => ({
    x: n <= 1 ? W / 2 : (i / (n - 1)) * W,
    y: H - (p.value / maxValue.value) * (H - 12)
  }))
})

/** monotone smoothing: horizontal bezier handles at 1/3 of each segment */
const linePath = computed(() => {
  const c = coords.value
  if (!c.length) return ''
  let d = `M ${c[0]!.x} ${c[0]!.y}`
  for (let i = 1; i < c.length; i++) {
    const p0 = c[i - 1]!
    const p1 = c[i]!
    const dx = (p1.x - p0.x) / 3
    d += ` C ${p0.x + dx} ${p0.y} ${p1.x - dx} ${p1.y} ${p1.x} ${p1.y}`
  }
  return d
})

const areaPath = computed(() => (linePath.value ? `${linePath.value} L ${W} ${H} L 0 ${H} Z` : ''))

/** evenly spread tick indices — first / every-nth / last */
const tickIndices = computed(() => {
  const n = props.points.length
  if (n <= 1) return [0]
  const count = Math.min(6, n)
  return Array.from({ length: count }, (_, i) => Math.round((i * (n - 1)) / (count - 1)))
})

const axisLabels = computed(() => tickIndices.value.map(i => props.points[i]!.label))

/** interior vertical gridlines (skip chart edges) */
const gridXs = computed(() =>
  tickIndices.value.slice(1, -1).map(i => coords.value[i]!.x)
)

/* ——— hover crosshair + tooltip ——— */
const hover = ref<number | null>(null)

const onMove = (e: MouseEvent) => {
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
  if (!rect.width || !props.points.length) return
  const frac = (e.clientX - rect.left) / rect.width
  const n = props.points.length
  hover.value = Math.min(n - 1, Math.max(0, Math.round(frac * (n - 1))))
}

const hoverPoint = computed(() => (hover.value === null ? null : props.points[hover.value] ?? null))
const hoverX = computed(() => (hover.value === null ? 0 : (coords.value[hover.value]!.x / W) * 100))
const hoverY = computed(() => (hover.value === null ? 0 : (coords.value[hover.value]!.y / H) * 100))
/** flip the tooltip under the dot near the top edge, clamp horizontally */
const tooltipBelow = computed(() => hoverY.value < 28)
const tooltipX = computed(() => Math.min(88, Math.max(12, hoverX.value)))
</script>

<template>
  <div class="w-full">
    <div
      class="relative h-64 sm:h-80 lg:h-96 w-full"
      @mousemove="onMove"
      @mouseleave="hover = null"
    >
      <svg
        :viewBox="`0 0 ${W} ${H}`"
        preserveAspectRatio="none"
        class="absolute inset-0 size-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient :id="gradId" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--ui-primary)" stop-opacity="0.16" />
            <stop offset="100%" stop-color="var(--ui-primary)" stop-opacity="0" />
          </linearGradient>
        </defs>

        <line
          v-for="x in gridXs"
          :key="x"
          :x1="x"
          y1="0"
          :x2="x"
          :y2="H"
          stroke="var(--ui-border)"
          stroke-width="1"
          vector-effect="non-scaling-stroke"
          opacity="0.6"
        />

        <path :d="areaPath" :fill="`url(#${gradId})`" />
        <path
          :d="linePath"
          fill="none"
          stroke="var(--ui-primary)"
          stroke-width="2"
          stroke-linejoin="round"
          stroke-linecap="round"
          vector-effect="non-scaling-stroke"
        />
      </svg>

      <template v-if="hoverPoint">
        <!-- crosshair -->
        <div
          class="absolute inset-y-0 w-px bg-accented pointer-events-none"
          :style="{ left: `${hoverX}%` }"
        />
        <!-- dot on the line -->
        <div
          class="absolute size-2 rounded-full bg-primary pointer-events-none -translate-x-1/2 -translate-y-1/2"
          :style="{ left: `${hoverX}%`, top: `${hoverY}%` }"
        />
        <!-- tooltip -->
        <div
          class="absolute pointer-events-none -translate-x-1/2"
          :class="tooltipBelow ? 'translate-y-2' : '-translate-y-full'"
          :style="{
            left: `${tooltipX}%`,
            top: tooltipBelow ? `${hoverY}%` : `calc(${hoverY}% - 10px)`
          }"
        >
          <div class="rounded-md bg-default ring ring-default shadow-md px-2.5 py-1.5 text-sm whitespace-nowrap">
            <span class="text-muted">{{ hoverPoint.label }}:</span>
            <span class="font-semibold text-highlighted tabular-nums ml-1">{{ hoverPoint.value.toLocaleString('cs-CZ') }} Kč</span>
          </div>
        </div>
      </template>
    </div>

    <!-- x-axis labels -->
    <div class="flex justify-between mt-2 pb-3 px-4 sm:px-6 text-xs text-dimmed tabular-nums">
      <span v-for="(l, i) in axisLabels" :key="`${l}-${i}`">{{ l }}</span>
    </div>
  </div>
</template>
