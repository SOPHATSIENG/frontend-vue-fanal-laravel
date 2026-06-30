<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

const email = ref('')
const sent = ref(false)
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
          <h2 class="text-4xl font-extrabold leading-tight">Don't worry, we got you.</h2>
          <p class="mt-4 text-lg text-white/80">Resetting your password is quick and easy. Just follow the link we'll send to your email.</p>
        </div>
        <div class="flex items-center gap-4 italic opacity-60">
          <p class="text-sm font-medium">Step into your secure workspace again.</p>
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

        <h1 class="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">Forgot password?</h1>
        <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">Enter your email and we'll send you a link to reset your password.</p>
        
        <form @submit.prevent="sent = true" class="mt-8 space-y-6">
          <div>
            <label class="block text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-2">Work Email</label>
            <input 
              v-model="email" 
              required 
              type="email" 
              class="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none transition-all focus:border-primary focus:ring-4 focus:ring-primary/10 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100" 
              placeholder="you@company.com" 
            />
          </div>
          
          <button class="w-full rounded-2xl bg-gradient-to-r from-primary to-secondary p-4 text-sm font-bold text-white shadow-xl shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]">
            Send Reset Link
          </button>
        </form>
        
        <div v-if="sent" class="mt-8 rounded-2xl bg-emerald-50 p-6 text-sm font-medium text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/30">
          <div class="flex items-center gap-3 mb-2">
            <svg class="h-5 w-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span class="font-bold">Reset link sent!</span>
          </div>
          Please check your email inbox for the password reset instructions.
        </div>

        <div class="mt-12 flex items-center justify-center gap-2 text-slate-400">
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <span class="text-xs font-bold uppercase tracking-widest text-center">Protected by secure authentication</span>
        </div>
      </div>
    </div>
  </div>
</template>
