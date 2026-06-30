<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from '@/components/common/AppHeader.vue'
import AppFooter from '@/components/common/AppFooter.vue'
import Breadcrumbs from '@/components/common/Breadcrumbs.vue'

const route = useRoute()

/**
 * Auth pages use a focused layout (no site chrome).
 * This is route-name based on router config.
 */
const isAuthPage = computed(() => {
  const authRoutes = new Set(['login', 'register', 'forgot-password', 'reset-password'])
  return route.name && authRoutes.has(route.name)
})

const showHeaderFooter = computed(() => !isAuthPage.value)
</script>


<template>
  <div class="min-h-dvh bg-background text-slate-900 dark:bg-slate-950 dark:text-slate-100 flex flex-col">
    <AppHeader v-if="showHeaderFooter" />

    <main 
      class="mx-auto w-full flex-1 flex flex-col"
      :class="[showHeaderFooter ? 'max-w-7xl px-4 py-4 sm:px-6 lg:px-8' : 'w-full px-4 py-0']"
    >
      <Breadcrumbs v-if="showHeaderFooter" class="mb-6" />

      <slot />
    </main>

    <AppFooter v-if="showHeaderFooter" />
  </div>
</template>
