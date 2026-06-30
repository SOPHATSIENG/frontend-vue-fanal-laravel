<template>
  <div class="mx-auto max-w-5xl space-y-6">
    <!-- Page Header -->
    <section class="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-950/40">
      <h1 class="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">About ShopVue</h1>
      <p class="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
        ShopVue is a mock e-commerce frontend built with Vue, Pinia, Vue Router, Tailwind, and
        reusable storefront patterns. It uses local mock data today and keeps service boundaries
        ready for a backend API.
      </p>
    </section>
    <section class="grid gap-4 sm:grid-cols-3">
      <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-950/40">
        <div class="text-2xl font-bold text-primary">5</div>
        <div class="mt-1 text-sm text-slate-600 dark:text-slate-300">Categories</div>
      </div>
      <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-950/40">
        <div class="text-2xl font-bold text-primary">30 days</div>
        <div class="mt-1 text-sm text-slate-600 dark:text-slate-300">Return window</div>
      </div>
      <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-950/40">
        <div class="text-2xl font-bold text-primary">API ready</div>
        <div class="mt-1 text-sm text-slate-600 dark:text-slate-300">Service layer</div>
      </div>
    </section>
  </div>
</template>
