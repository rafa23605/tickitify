import type { EventSeries } from '~/utils/series'

/** Session-scoped event series list — shared by the series pages and the wizard. */
export const useSeries = () =>
  useState<EventSeries[]>('event-series', () => [...EVENT_SERIES])
