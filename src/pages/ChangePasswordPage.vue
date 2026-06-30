<script setup>
import { reactive, ref } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useToast } from 'vue-toastification'

const authStore = useAuthStore()
const toast = useToast()

const saving = ref(false)
const error = ref(null)
const form = reactive({ current: '', new: '', confirm: '' })

async function handleSubmit() {
  if (form.new !== form.confirm) {
    error.value = 'New password and confirmation do not match'
    return
  }
  if (form.new.length < 8) {
    error.value = 'New password must be at least 8 characters long'
    return
  }

  saving.value = true
  error.value = null
  try {
    await authStore.changeUserPassword(form.current, form.new, form.confirm)
    toast.success('Password changed successfully!')
    form.current = ''
    form.new = ''
    form.confirm = ''
  } catch (e) {
    error.value = e?.response?.data?.message || e?.message || 'Failed to change password'
    toast.error(error.value)
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div class="mx-auto max-w-5xl space-y-6">
    <!-- Page Header -->
    <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-950/40">
      <h1 class="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">Change Password</h1>
      <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">Update your account password.</p>
    </div>

    <form
      class="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-950/40 space-y-6"
      @submit.prevent="handleSubmit"
    >
      <div>
        <h2 class="text-lg font-bold tracking-tight text-slate-950 dark:text-white">Account Security</h2>
        <p class="text-xs text-slate-400 mt-1">Ensure your account is protected with a secure password.</p>
      </div>

      <div v-if="error" class="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs font-semibold text-rose-800 dark:border-rose-900/40 dark:bg-rose-950/30 dark:text-rose-300">
        {{ error }}
      </div>

      <div class="grid gap-5 max-w-md">
        <div>
          <label class="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Current Password</label>
          <input 
            v-model="form.current" 
            type="password" 
            required 
            class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-primary/60 focus:bg-white focus:ring-2 focus:ring-primary/20 dark:border-slate-800 dark:bg-slate-900 dark:focus:bg-slate-950" 
          />
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">New Password</label>
          <input 
            v-model="form.new" 
            type="password" 
            required 
            class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-primary/60 focus:bg-white focus:ring-2 focus:ring-primary/20 dark:border-slate-800 dark:bg-slate-900 dark:focus:bg-slate-950" 
          />
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Confirm New Password</label>
          <input 
            v-model="form.confirm" 
            type="password" 
            required 
            class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-primary/60 focus:bg-white focus:ring-2 focus:ring-primary/20 dark:border-slate-800 dark:bg-slate-900 dark:focus:bg-slate-950" 
          />
        </div>
      </div>

      <div class="flex items-center justify-end gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
        <button 
          type="submit" 
          :disabled="saving" 
          class="rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white hover:opacity-90 disabled:opacity-50 flex items-center gap-2"
        >
          <svg v-if="saving" class="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span>Save Password</span>
        </button>
      </div>
    </form>
  </div>
</template>
