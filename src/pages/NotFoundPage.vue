<script setup></script>

<template>
  <div class="mx-auto max-w-xl pt-10 text-center">
    <div class="text-6xl font-black text-primary">404</div>
    <h1 class="mt-4 text-2xl font-bold tracking-tight">Page not found</h1>
    <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">
      The page you’re looking for doesn’t exist.
    </p>
    <RouterLink
      to="/"
      class="mt-6 inline-flex items-center justify-center rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary/90"
    >
      Back to home
    </RouterLink>
  </div>
</template>
