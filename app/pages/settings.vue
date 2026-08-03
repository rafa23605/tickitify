<script setup lang="ts">
definePageMeta({ layout: 'dashboard' })

const t = useT()

useHead({ title: () => `${t('settings.docTitle')} · Tickitify` })

const route = useRoute()

const tab = ref(route.query.tab === 'account' ? 'account' : 'payouts')
watch(() => route.query.tab, (q) => {
  if (q === 'account' || q === 'payouts') tab.value = q
})

const tabs = computed(() => [
  { label: t('settings.tabPayouts'), value: 'payouts' },
  { label: t('settings.tabAccount'), value: 'account' }
])
</script>

<template>
  <UDashboardPanel id="settings">
    <template #header>
      <UDashboardNavbar :title="t('settings.headerTitle')">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>
      </UDashboardNavbar>
    </template>

    <template #body>
      <div class="mx-auto w-full max-w-4xl">
        <p class="text-sm text-muted">{{ t('settings.headerDescription') }}</p>

        <UTabs
          v-model="tab"
          :items="tabs"
          :content="false"
          color="primary"
          variant="link"
          class="mt-4 mb-8"
        />

        <AccountPayouts v-if="tab === 'payouts'" />
        <AccountSettings v-else />
      </div>
    </template>
  </UDashboardPanel>
</template>
