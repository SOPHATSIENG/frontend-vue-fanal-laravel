<script setup>
import { faqs } from '@/mocks/appData'
</script>

<template>
  <div class="mx-auto max-w-5xl space-y-6">
    <!-- Page Header -->
    <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-950/40">
      <h1 class="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">FAQ</h1>
      <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">Common storefront questions.</p>
    </div>

    <!-- FAQ Items -->
    <div class="space-y-3">
      <details
        v-for="item in faqs"
        :key="item.question"
        class="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-950/40"
      >
        <summary class="cursor-pointer text-sm font-bold text-slate-900 dark:text-white">{{ item.question }}</summary>
        <p class="mt-3 text-sm text-slate-600 dark:text-slate-300">{{ item.answer }}</p>
      </details>
    </div>
  </div>
</template>
