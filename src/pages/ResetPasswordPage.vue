<script setup>
import { reactive, ref } from 'vue'
import { RouterLink } from 'vue-router'

const updated = ref(false)
const form = reactive({ password: '', confirm: '' })
</script>

<template>
  <div class="flex flex-1 w-full overflow-hidden bg-slate-50 dark:bg-slate-950">
    <!-- Left Panel -->
    <div class="relative hidden w-0 flex-1 lg:block">
      <div class="absolute inset-0 h-full w-full">
        <img 
          src="https://images.unsplash.com/photo-1635614017406-7c192d832072?crop=entropy&cs=srgb&fm=jpg&q=85" 
          alt="Abstract Background" 
          class="h-full w-full object-cover"
        />
        <div class="absolute inset-0 bg-primary/20 backdrop-blur-[2px] bg-gradient-to-br from-primary/40 to-secondary/40"></div>
      </div>
      <div class="relative z-10 flex h-full flex-col justify-between p-12 text-white">
        <RouterLink to="/" class="inline-flex items-center gap-2 font-bold text-2xl tracking-tight">
          <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-primary shadow-xl">
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span>Vitesse</span>
        </RouterLink>
        <div class="max-w-md">
          <h2 class="text-4xl font-extrabold leading-tight">Secure your account.</h2>
          <p class="mt-4 text-lg text-white/80">Choose a strong, unique password to keep your personal data and orders safe from unauthorized access.</p>
        </div>
        <div class="flex items-center gap-4 italic opacity-60">
          <p class="text-sm font-medium">Final step to get back in.</p>
        </div>
      </div>
    </div>

    <!-- Right Panel -->
    <div class="flex flex-1 flex-col justify-center px-6 py-12 lg:px-20 xl:px-32">
      <div class="mx-auto w-full max-w-md">
        <div class="mb-8">
          <RouterLink 
            to="/login" 
            class="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-primary transition-colors group"
          >
            <svg class="h-4 w-4 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to login
          </RouterLink>
        </div>

        <h1 class="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">Set new password</h1>
        <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">Please choose a strong password that you haven't used before.</p>
        
        <form @submit.prevent="updated = true" class="mt-8 space-y-6">
          <div>
            <label class="block text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-2">New Password</label>
            <input 
              v-model="form.password" 
              required 
              class="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none transition-all focus:border-primary focus:ring-4 focus:ring-primary/10 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100" 
              placeholder="••••••••" 
              type="password" 
            />
          </div>
          
          <div>
            <label class="block text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-2">Confirm New Password</label>
            <input 
              v-model="form.confirm" 
              required 
              class="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none transition-all focus:border-primary focus:ring-4 focus:ring-primary/10 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100" 
              placeholder="••••••••" 
              type="password" 
            />
          </div>
          
          <button class="w-full rounded-2xl bg-gradient-to-r from-primary to-secondary p-4 text-sm font-bold text-white shadow-xl shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]">
            Update Password
          </button>
        </form>
        
        <div v-if="updated" class="mt-8 rounded-2xl bg-emerald-50 p-6 text-sm font-medium text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/30 text-center">
          <p class="font-bold">Password updated successfully!</p>
          <RouterLink to="/login" class="mt-4 inline-block font-bold text-primary hover:underline">
            Go to login →
          </RouterLink>
        </div>

        <div class="mt-12 flex items-center justify-center gap-2 text-slate-400">
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          <span class="text-xs font-bold uppercase tracking-widest text-center">Encrypted connection verified</span>
        </div>
      </div>
    </div>
  </div>
</template>
