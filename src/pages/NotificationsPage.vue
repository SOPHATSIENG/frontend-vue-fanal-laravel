<script setup>
const notifications = [
  { title: 'Order ORD-1048 is in transit', time: 'Today', detail: 'Velocity Express picked up your package.' },
  { title: 'Flash sale is live', time: 'Yesterday', detail: 'Selected electronics are discounted in the mock catalog.' },
  { title: 'Profile updated', time: 'Jun 18', detail: 'Your account details were saved locally.' },
]
</script>

<template>
  <div class="mx-auto max-w-5xl space-y-6">
    <!-- Page Header -->
    <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-950/40">
      <h1 class="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">Notifications</h1>
      <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">Your recent notifications and updates.</p>
    </div>

    <!-- Notifications List -->
    <div class="space-y-3">
      <article
        v-for="item in notifications"
        :key="item.title"
        class="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-950/40"
      >
        <div class="flex justify-between gap-3">
          <h2 class="text-sm font-bold text-slate-900 dark:text-white">{{ item.title }}</h2>
          <span class="text-xs text-slate-500">{{ item.time }}</span>
        </div>
        <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">{{ item.detail }}</p>
      </article>
    </div>
  </div>
</template>
