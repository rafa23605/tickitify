<script setup lang="ts">
import logoUrl from '~/assets/logo.svg'

const t = useT()
const lang = useLang()
const toast = useToast()

const open = ref(false)

/* ——— main navigation ——— */
const mainLinks = computed(() => [
  { label: t('nav.dashboard'), icon: 'i-lucide-house', to: '/', exact: true },
  { label: t('nav.events'), icon: 'i-lucide-ticket', to: '/events' },
  { label: t('nav.series'), icon: 'i-lucide-layers', to: '/series' }
])

const secondaryLinks = computed(() => [
  { label: t('nav.storefront'), icon: 'i-lucide-store', to: '/s/cvf' }
])

/* ——— ⌘K search groups (prototype: static routes + live events/series) ——— */
const events = useAdminEvents()
const seriesList = useSeries()
const searchGroups = computed(() => [
  {
    id: 'pages',
    label: t('nav.dashboard'),
    items: [
      { label: t('nav.dashboard'), icon: 'i-lucide-house', to: '/' },
      { label: t('nav.events'), icon: 'i-lucide-ticket', to: '/events' },
      { label: t('nav.series'), icon: 'i-lucide-layers', to: '/series' },
      { label: t('nav.payouts'), icon: 'i-lucide-landmark', to: '/settings?tab=payouts' },
      { label: t('nav.accountSettings'), icon: 'i-lucide-settings-2', to: '/settings?tab=account' }
    ]
  },
  {
    id: 'events',
    label: t('nav.events'),
    items: events.value.map(ev => ({
      label: ev.title,
      suffix: `${ev.venue} · ${ev.city}`,
      icon: 'i-lucide-ticket',
      to: ev.status === 'draft'
        ? `/events/new?draft=${ev.slug}${ev.series ? `&series=${ev.series}` : ''}`
        : `/events/${ev.slug}`
    }))
  },
  {
    id: 'series',
    label: t('nav.series'),
    items: seriesList.value.map(s => ({
      label: s.name,
      suffix: `${s.venue} · ${s.city}`,
      icon: 'i-lucide-layers',
      to: `/series/${s.slug}`
    }))
  }
])

/* ——— footer user menu ——— */
function setLang(value: 'cs' | 'en') {
  lang.value = value
  toast.add({
    title: value === 'cs' ? 'Jazyk: Čeština' : 'Language: English',
    icon: 'i-lucide-languages',
    color: 'neutral'
  })
}

const userItems = computed(() => [
  [
    { label: t('nav.accountSettings'), icon: 'i-lucide-settings-2', to: '/settings?tab=account' },
    { label: t('nav.payouts'), icon: 'i-lucide-landmark', to: '/settings?tab=payouts' }
  ],
  [
    { label: t('nav.signOut'), icon: 'i-lucide-log-out', color: 'error' as const, onSelect: () => navigateTo('/login') }
  ]
])

/* ——— visible language switcher (sidebar footer) ——— */
const langItems = computed(() => [
  { label: 'Čeština', icon: 'i-lucide-check', type: 'checkbox' as const, checked: lang.value === 'cs', onUpdateChecked: () => setLang('cs') },
  { label: 'English', icon: 'i-lucide-check', type: 'checkbox' as const, checked: lang.value === 'en', onUpdateChecked: () => setLang('en') }
])
const langLabel = computed(() => (lang.value === 'cs' ? 'Čeština' : 'English'))
</script>

<template>
  <UDashboardGroup unit="rem">
    <UDashboardSidebar
      id="default"
      v-model:open="open"
      collapsible
      resizable
      :min-size="12"
      :default-size="15"
      :ui="{ footer: 'lg:border-t lg:border-default' }"
    >
      <template #header="{ collapsed }">
        <NuxtLink to="/" class="flex items-center" aria-label="Tickitify">
          <img v-if="!collapsed" :src="logoUrl" alt="Tickitify" class="h-[18px] w-auto">
          <UAvatar v-else text="T" size="2xs" class="bg-primary text-inverted font-bold" />
        </NuxtLink>
      </template>

      <template #default="{ collapsed }">
        <UDashboardSearchButton :collapsed="collapsed" :label="t('nav.search')" class="bg-transparent ring-default" />

        <UNavigationMenu
          :collapsed="collapsed"
          :items="mainLinks"
          orientation="vertical"
          tooltip
          popover
        />

        <UNavigationMenu
          :collapsed="collapsed"
          :items="secondaryLinks"
          orientation="vertical"
          tooltip
          class="mt-auto"
        />
      </template>

      <template #footer="{ collapsed }">
        <div class="flex flex-col gap-0.5 w-full">
          <UDropdownMenu :items="[langItems]" :content="{ align: 'center', collisionPadding: 12 }" :ui="{ content: 'w-48' }">
            <UButton
              v-bind="collapsed
                ? { icon: 'i-lucide-languages' }
                : { icon: 'i-lucide-languages', label: langLabel, trailingIcon: 'i-lucide-chevron-down' }"
              color="neutral"
              variant="ghost"
              block
              :square="collapsed"
              class="data-[state=open]:bg-elevated justify-start"
              :ui="{ trailingIcon: 'text-dimmed ms-auto' }"
              :aria-label="t('nav.changeLanguage')"
            />
          </UDropdownMenu>

          <UDropdownMenu :items="userItems" :content="{ align: 'center', collisionPadding: 12 }" :ui="{ content: collapsed ? 'w-48' : 'w-(--reka-dropdown-menu-trigger-width)' }">
          <UButton
            v-bind="collapsed
              ? { avatar: { text: 'VF' } }
              : { avatar: { text: 'VF' }, label: t('common.orgShort'), trailingIcon: 'i-lucide-chevrons-up-down' }"
            color="neutral"
            variant="ghost"
            block
            :square="collapsed"
            class="data-[state=open]:bg-elevated"
            :ui="{ trailingIcon: 'text-dimmed' }"
            :aria-label="t('nav.accountMenu')"
          />
          </UDropdownMenu>
        </div>
      </template>
    </UDashboardSidebar>

    <UDashboardSearch :groups="searchGroups" :placeholder="t('nav.search')" />

    <slot />
  </UDashboardGroup>
</template>
