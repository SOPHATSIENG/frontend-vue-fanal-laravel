<script setup>
import { reactive, ref, computed } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const router = useRouter()
const authStore = useAuthStore()

const form = reactive({
  email: '',
  password: '',
  rememberMe: true,
})
const loading = ref(false)
const error = ref('')
const showPassword = ref(false)

const emailError = computed(() => {
  if (!form.email) return ''
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(form.email) ? '' : 'Please enter a valid email address'
})

const passwordError = computed(() => {
  if (!form.password) return 'Password is required'
  if (form.password.length < 6) return 'Password must be at least 6 characters'
  return ''
})

const isFormValid = computed(() => {
  return form.email && form.password && !emailError.value && !passwordError.value
})

async function handleSubmit() {
  if (!isFormValid.value) return
  
  loading.value = true
  error.value = ''
  
  try {
    await authStore.loginUser(form.email, form.password, form.rememberMe)
    // Profile is already fetched in loginUser, no need to fetch again
    router.push('/')
  } catch (err) {
    error.value = authStore.error || 'Login failed. Please check your credentials.'
  } finally {
    loading.value = false
  }
}

function fillTestCredentials() {
  form.email = 'test@example.com'
  form.password = 'password123'
}

// Social Login Mock
async function loginWithSocial(provider) {
  loading.value = true
  // Mocking social login
  setTimeout(() => {
    loading.value = false
    alert(`Logging in with ${provider} (Mock)`)
  }, 1000)
}
</script>

<template>
  <div class="flex flex-1 w-full overflow-hidden bg-slate-50 dark:bg-slate-950">
    <!-- Left Panel: Brand & Visuals -->
    <div class="relative hidden w-0 flex-1 lg:block">
      <div class="absolute inset-0 h-full w-full">
        <img 
        src="https://static.vecteezy.com/system/resources/previews/001/213/385/non_2x/isometric-storefront-with-boxed-packages-vector.jpg" 
        alt="Abstract Background" 
        class="h-full w-full object-cover"
        />
        <div class="absolute inset-0 bg-primary/20 backdrop-blur-[2px] bg-gradient-to-br from-primary/40 to-secondary/40"></div>
      </div>
      
      <div class="relative z-10 flex h-full flex-col justify-between p-12 text-white">
        <div>
          <RouterLink to="/" class="inline-flex items-center gap-2 font-bold text-2xl tracking-tight">
            <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-primary shadow-xl">
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span>Back to Shop </span>
          </RouterLink>
        </div>

        <div class="max-w-md">
          <h2 class="text-4xl font-extrabold leading-tight">Reunite with your workspace.</h2>
          <p class="mt-4 text-lg text-white/80">Experience the most productive way to manage your orders and explore the latest tech essentials.</p>
        </div>

      </div>
    </div>

    <!-- Right Panel: Auth Form -->
    <div class="flex flex-1 flex-col justify-center px-6 py-12 lg:px-20 xl:px-32">
      <div class="mx-auto w-full max-w-md">
        <div class="mb-10 lg:hidden">
          <RouterLink to="/" class="inline-flex items-center gap-2 font-bold text-2xl text-primary">
            <svg class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span>Vitesse</span>
          </RouterLink>
        </div>

        <div class="flex items-center justify-between mb-8">
          <div>
            <h1 class="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 flex items-center gap-2">
              Welcome back <span class="animate-bounce">👋</span>
            </h1>
            <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">Please enter your details to sign in.</p>
          </div>
          <div class="hidden sm:block">
            <RouterLink to="/register" class="text-sm font-semibold text-primary hover:text-primary/80 transition-colors">
              New here? Create account
            </RouterLink>
          </div>
        </div>

        <!-- Social Logins -->
        <div class="grid grid-cols-2 gap-4 mb-8">
          <button 
            @click="loginWithSocial('Google')"
            class="flex items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:bg-slate-50 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
          >
            <svg class="h-5 w-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Google
          </button>
          <button 
            @click="loginWithSocial('GitHub')"
            class="flex items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:bg-slate-50 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
          >
            <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
            </svg>
            GitHub
          </button>
        </div>

        <div class="relative mb-8">
          <div class="absolute inset-0 flex items-center">
            <span class="w-full border-t border-slate-200 dark:border-slate-800"></span>
          </div>
          <div class="relative flex justify-center text-xs uppercase">
            <span class="bg-slate-50 px-4 text-slate-500 dark:bg-slate-950 dark:text-slate-400 font-bold tracking-widest">Or continue with email</span>
          </div>
        </div>

        <form @submit.prevent="handleSubmit" class="space-y-6">
          <div v-if="error" class="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 dark:border-rose-900/30 dark:bg-rose-950/20 dark:text-rose-200 flex items-start gap-3">
            <svg class="h-5 w-5 flex-shrink-0 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{{ error }}</span>
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Work Email</label>
            <input 
              v-model="form.email" 
              required 
              class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-primary/60 focus:bg-white focus:ring-2 focus:ring-primary/20 dark:border-slate-800 dark:bg-slate-900 dark:focus:bg-slate-950" 
              placeholder="you@company.com" 
              type="email" 
              :disabled="loading"
              :class="{ 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/10': emailError }"
            />
            <p v-if="emailError" class="mt-2 text-xs font-medium text-rose-600 dark:text-rose-400">{{ emailError }}</p>
          </div>

          <div>
            <div class="flex items-center justify-between mb-2">
              <label class="block text-xs font-bold text-slate-400 uppercase tracking-wider">Password</label>
              <RouterLink
                to="/forgot-password"
                class="text-xs font-bold text-primary hover:text-primary/80 transition-colors"
              >
                Forgot password?
              </RouterLink>
            </div>
            <div class="relative">
              <input 
                v-model="form.password" 
                required 
                class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-primary/60 focus:bg-white focus:ring-2 focus:ring-primary/20 dark:border-slate-800 dark:bg-slate-900 dark:focus:bg-slate-950" 
                placeholder="••••••••" 
                :type="showPassword ? 'text' : 'password'"
                :disabled="loading"
                :class="{ 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/10': passwordError && form.password }"
              />
              <button
                type="button"
                class="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                @click="showPassword = !showPassword"
              >
                <svg v-if="showPassword" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                <svg v-else class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                </svg>
              </button>
            </div>
          </div>

          <div class="flex items-center justify-between">
            <label class="flex items-center gap-3 cursor-pointer group">
              <input
                v-model="form.rememberMe"
                type="checkbox"
                class="h-5 w-5 rounded-lg border-slate-300 text-primary focus:ring-primary/20 transition-all group-hover:border-primary"
              />
              <span class="text-sm font-semibold text-slate-700 dark:text-slate-300">Remember me</span>
            </label>
            <button
              type="button"
              class="text-xs font-bold text-slate-400 hover:text-primary transition-colors"
              @click="fillTestCredentials"
            >
              Fill test demo
            </button>
          </div>

          <button 
            type="submit"
            class="w-full rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2"
            :disabled="loading || !isFormValid"
          >
            <svg v-if="loading" class="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span v-if="loading">Signing in...</span>
            <span v-else>Sign In</span>
          </button>
        </form>

        <div class="mt-10 text-center sm:hidden">
          <p class="text-sm text-slate-600 dark:text-slate-400">
            Don't have an account?
            <RouterLink
              to="/register"
              class="font-bold text-primary hover:underline"
            >
              Create account
            </RouterLink>
          </p>
        </div>

        <div class="mt-12 flex items-center justify-center gap-2 text-slate-400">
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          <span class="text-xs font-bold uppercase tracking-widest">Secure, end-to-end encrypted</span>
        </div>
      </div>
    </div>
  </div>
</template>
