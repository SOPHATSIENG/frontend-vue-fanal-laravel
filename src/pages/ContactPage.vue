<script setup>
import { reactive, ref } from 'vue'

const sent = ref(false)
const form = reactive({ name: '', email: '', topic: 'Order support', message: '' })

function submit() {
  sent.value = true
}
</script>

<template>
  <div class="mx-auto max-w-5xl space-y-6">
    <!-- Page Header -->
    <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-950/40">
      <h1 class="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">Contact</h1>
      <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">Send a mock support request.</p>
    </div>

    <!-- Contact Form -->
    <form class="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-950/40" @submit.prevent="submit">
      <div class="grid gap-4 sm:grid-cols-2">
        <label class="grid gap-1 text-sm font-medium">
          <span class="text-slate-700 dark:text-slate-300">Name</span>
          <input v-model="form.name" required class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-primary/60 focus:bg-white focus:ring-2 focus:ring-primary/20 dark:border-slate-800 dark:bg-slate-900 dark:focus:bg-slate-950" />
        </label>
        <label class="grid gap-1 text-sm font-medium">
          <span class="text-slate-700 dark:text-slate-300">Email</span>
          <input v-model="form.email" required type="email" class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-primary/60 focus:bg-white focus:ring-2 focus:ring-primary/20 dark:border-slate-800 dark:bg-slate-900 dark:focus:bg-slate-950" />
        </label>
        <label class="grid gap-1 text-sm font-medium sm:col-span-2">
          <span class="text-slate-700 dark:text-slate-300">Topic</span>
          <select v-model="form.topic" class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-primary/60 focus:bg-white focus:ring-2 focus:ring-primary/20 dark:border-slate-800 dark:bg-slate-900 dark:focus:bg-slate-950">
            <option>Order support</option>
            <option>Returns</option>
            <option>Product question</option>
          </select>
        </label>
        <label class="grid gap-1 text-sm font-medium sm:col-span-2">
          <span class="text-slate-700 dark:text-slate-300">Message</span>
          <textarea v-model="form.message" required rows="5" class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-primary/60 focus:bg-white focus:ring-2 focus:ring-primary/20 dark:border-slate-800 dark:bg-slate-900 dark:focus:bg-slate-950" />
        </label>
      </div>
      <button class="mt-5 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white hover:opacity-90 shadow-soft" type="submit">
        Send message
      </button>
      <p v-if="sent" class="mt-3 text-sm font-semibold text-emerald-600">Message saved in the mock UI.</p>
    </form>
  </div>
</template>
