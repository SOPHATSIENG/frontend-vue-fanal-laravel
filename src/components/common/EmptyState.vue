<script setup>
defineProps({
  title: { type: String, default: 'Nothing here yet' },
  description: { type: String, default: 'Try again later or browse more products.' },
})
</script>

<template>
  <div
    class="rounded-2xl border border-dashed border-slate-200 bg-white/70 p-8 text-center dark:border-slate-800 dark:bg-slate-950/40"
  >
    <div class="mx-auto max-w-md">
      <div class="text-lg font-semibold text-slate-900 dark:text-slate-100">{{ title }}</div>
      <div class="mt-2 text-sm text-slate-600 dark:text-slate-300">{{ description }}</div>
      <div class="mt-4">
        <slot />
      </div>
    </div>
  </div>
</template>
