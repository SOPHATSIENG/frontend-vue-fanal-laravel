<script setup></script>

<template>
  <footer class="bg-white border-t border-slate-100 dark:bg-slate-950 dark:border-slate-800 transition-colors">
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
        <div class="space-y-6">
          <div class="flex items-center gap-2">
             <div class="h-8 w-8 bg-slate-900 dark:bg-primary rounded flex items-center justify-center text-white">
                <svg class="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
             </div>
             <span class="font-black text-lg tracking-tighter uppercase text-slate-900 dark:text-white">Vitesse</span>
          </div>
          <p class="text-sm font-medium text-slate-400 leading-relaxed">
            Curating the finest technology and essentials for the modern professional. Built on precision, delivered with speed.
          </p>
        </div>

        <div>
          <h3 class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 dark:text-white mb-6">Customer Service</h3>
          <ul class="space-y-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <li><RouterLink class="hover:text-primary transition-colors" to="/faq">Support Index</RouterLink></li>
            <li><RouterLink class="hover:text-primary transition-colors" to="/contact">Contact Support</RouterLink></li>
            <li><RouterLink class="hover:text-primary transition-colors" to="/privacy-policy">Privacy Protocol</RouterLink></li>
          </ul>
        </div>

        <div>
          <h3 class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 dark:text-white mb-6">Organization</h3>
          <ul class="space-y-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <li><RouterLink class="hover:text-primary transition-colors" to="/about">About Vitesse</RouterLink></li>
            <li><RouterLink class="hover:text-primary transition-colors" to="/terms">Terms of Service</RouterLink></li>
            <li><RouterLink class="hover:text-primary transition-colors" to="/orders">Order Tracking</RouterLink></li>
          </ul>
        </div>

        <div class="space-y-6">
          <h3 class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 dark:text-white">Newsletter</h3>
          <p class="text-xs font-medium text-slate-400">Receive curated updates and exclusive event notifications.</p>
          <form class="flex gap-2" @submit.prevent>
            <input
              class="w-full rounded-lg border border-slate-100 bg-slate-50 px-4 py-2.5 text-xs font-bold outline-none focus:border-primary/40 focus:bg-white dark:border-slate-800 dark:bg-slate-900"
              placeholder="Email address"
            />
            <button
              class="rounded-lg bg-slate-900 px-6 py-2.5 text-[10px] font-black uppercase tracking-widest text-white shadow-premium hover:bg-slate-800 dark:bg-primary transition-all"
            >
              Join
            </button>
          </form>
        </div>
      </div>

      <div class="mt-16 flex flex-col gap-6 border-t border-slate-50 pt-8 dark:border-slate-900 sm:flex-row sm:items-center sm:justify-between">
        <div class="text-[10px] font-black uppercase tracking-widest text-slate-400">
          © {{ new Date().getFullYear() }} Vitesse Collection. All rights reserved.
        </div>
        <div class="flex items-center gap-6">
          <div v-for="info in ['Encrypted Payment', 'Express Delivery']" :key="info" class="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-slate-400">
             <div class="h-1 w-1 rounded-full bg-slate-300"></div>
             {{ info }}
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>
