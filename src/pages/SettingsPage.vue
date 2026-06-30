<script setup>
import { ref } from 'vue'

const emailDeals = ref(true)
const orderUpdates = ref(true)
const reducedMotion = ref(false)
const currency = ref('USD')
const theme = ref('system')
</script>

<template>
  <div class="mx-auto max-w-5xl space-y-6">
    <!-- Page Header -->
    <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-950/40">
      <h1 class="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">Settings</h1>
      <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">Manage storefront preferences.</p>
    </div>

    <section class="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-950/40">
      <h2 class="text-lg font-bold tracking-tight text-slate-950 dark:text-white">Notifications</h2>
      <div class="mt-4 space-y-3">
        <label class="flex items-center justify-between gap-4 rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-900/40">
          <span class="font-medium text-slate-700 dark:text-slate-300">Email deals</span>
          <input v-model="emailDeals" type="checkbox" class="rounded border-slate-300 text-primary focus:ring-primary" />
        </label>
        <label class="flex items-center justify-between gap-4 rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-900/40">
          <span class="font-medium text-slate-700 dark:text-slate-300">Order updates</span>
          <input v-model="orderUpdates" type="checkbox" class="rounded border-slate-300 text-primary focus:ring-primary" />
        </label>
      </div>
    </section>

    <section class="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-950/40">
      <h2 class="text-lg font-bold tracking-tight text-slate-950 dark:text-white">Display</h2>
      <div class="mt-4 grid gap-4 sm:grid-cols-3">
        <label class="grid gap-1 text-sm font-medium">
          <span class="text-slate-700 dark:text-slate-300">Currency</span>
          <select v-model="currency" class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-primary/60 focus:bg-white focus:ring-2 focus:ring-primary/20 dark:border-slate-800 dark:bg-slate-900 dark:focus:bg-slate-950">
            <option>USD</option>
            <option>EUR</option>
            <option>THB</option>
          </select>
        </label>
        <label class="grid gap-1 text-sm font-medium">
          <span class="text-slate-700 dark:text-slate-300">Theme</span>
          <select v-model="theme" class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-primary/60 focus:bg-white focus:ring-2 focus:ring-primary/20 dark:border-slate-800 dark:bg-slate-900 dark:focus:bg-slate-950">
            <option value="system">System</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>
        <label class="flex items-center justify-between gap-4 rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-900/40">
          <span class="font-medium text-slate-700 dark:text-slate-300">Reduced motion</span>
          <input v-model="reducedMotion" type="checkbox" class="rounded border-slate-300 text-primary focus:ring-primary" />
        </label>
      </div>
    </section>
  </div>
</template>
