<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const breadcrumbs = computed(() => {
  const segments = route.path.split('/').filter(Boolean)
  if (!segments.length) return []

  // Build simple breadcrumb labels.
  return segments.map((seg, idx) => {
    const path = '/' + segments.slice(0, idx + 1).join('/')
    return {
      label: seg.replace(/-/g, ' '),
      path,
    }
  })
})
</script>

<template>
  <nav aria-label="Breadcrumb" class="text-sm">
    <ol class="flex flex-wrap items-center gap-2 text-slate-500">
      <li>
        <RouterLink to="/" class="text-primary hover:underline">Home</RouterLink>
      </li>
      <li v-if="breadcrumbs.length" class="text-slate-400">/</li>
      <li v-for="(b, i) in breadcrumbs" :key="b.path" class="flex items-center gap-2">
        <span v-if="i === breadcrumbs.length - 1" class="text-slate-700 dark:text-slate-200">{{
          b.label
        }}</span>
        <RouterLink v-else :to="b.path" class="hover:text-primary hover:underline">{{
          b.label
        }}</RouterLink>
        <span v-if="i !== breadcrumbs.length - 1" class="text-slate-400">/</span>
      </li>
    </ol>
  </nav>
</template>
