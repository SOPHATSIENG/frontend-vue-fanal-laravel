<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter, RouterLink } from 'vue-router'

import { 
  ShoppingCartIcon, 
  HeartIcon, 
  UserCircleIcon, 
  Bars3Icon, 
  ArrowRightOnRectangleIcon,
  BellIcon,
  MagnifyingGlassIcon,
  ChevronDownIcon,
  ShoppingBagIcon,
  Cog6ToothIcon,
  ClockIcon,
  Squares2X2Icon
} from '@heroicons/vue/24/outline'

import { useCartStore } from '@/stores/cartStore'
import { useWishlistStore } from '@/stores/wishlistStore'
import { useAuthStore } from '@/stores/authStore'
import { categories } from '@/mocks/appData'

const router = useRouter()
const cartStore = useCartStore()
const wishlistStore = useWishlistStore()
const authStore = useAuthStore()

const isMobileMenuOpen = ref(false)
const isUserMenuOpen = ref(false)
const isSearchFocused = ref(false)
const searchInput = ref(null)

function handleKeyboard(e) {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault()
    searchInput.value?.focus()
  }
}

const cartCount = computed(() => cartStore.totalItems)
const wishlistCount = computed(() => wishlistStore.totalItems)
const isLoggedIn = computed(() => authStore.isLoggedIn)
const user = computed(() => authStore.user)
const userName = computed(() => user.value?.name || 'User')
const userEmail = computed(() => user.value?.email || '')
const userAvatar = computed(() => {
  const path = user.value?.avatar_path
  if (!path) return null
  const baseUrl = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000').replace(/\/api$/, '')
  return `${baseUrl}/storage/${path}`
})

function go(path) {
  isMobileMenuOpen.value = false
  isUserMenuOpen.value = false
  router.push(path)
}

async function handleLogout() {
  await authStore.logoutUser()
  go('/')
}

function handleClickOutside(event) {
  const userMenu = event.target.closest('[data-user-menu]')
  if (!userMenu && isUserMenuOpen.value) {
    isUserMenuOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  window.addEventListener('keydown', handleKeyboard)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  window.removeEventListener('keydown', handleKeyboard)
})

const navLinks = [
  { name: 'Latest Arrivals', path: '/products' },
  { name: 'Best Sellers', path: '/products?bestSellers=true' },
  { name: 'Limited Offers', path: '/products?limitedOffers=true' },
]
</script>

<template>
  <header class="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-xl border-b border-slate-100 dark:bg-slate-950/80 dark:border-slate-800 transition-all duration-300">
    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
      
      <!-- Brand & Global Nav -->
      <div class="flex items-center gap-10 shrink-0">
        <RouterLink to="/" class="flex items-center gap-2.5 group">
          <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white shadow-lg transition-transform group-hover:scale-105 dark:bg-primary">
            <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span class="hidden font-black text-xl tracking-tighter text-slate-900 dark:text-white sm:block uppercase">Vitesse</span>
        </RouterLink>

        <nav class="hidden lg:flex items-center gap-6">
          <RouterLink 
            v-for="link in navLinks" 
            :key="link.name"
            :to="link.path"
            class="text-[11px] font-black uppercase tracking-widest text-slate-400 hover:text-primary transition-colors"
          >
            {{ link.name }}
          </RouterLink>
        </nav>
      </div>

      <!-- Search Component -->
      <div class="hidden flex-1 items-center max-w-lg lg:flex">
        <div class="relative w-full group">
          <div class="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
            <MagnifyingGlassIcon class="h-4 w-4" />
          </div>
          <input
            ref="searchInput"
            type="text"
            @focus="isSearchFocused = true"
            @blur="isSearchFocused = false"
            class="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-11 pr-16 text-xs font-bold outline-none transition-all focus:border-primary/30 focus:bg-white focus:ring-4 focus:ring-primary/5 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
            placeholder="Search our curated collection..."
          />
          <div class="absolute inset-y-0 right-3 flex items-center">
            <kbd class="hidden h-5 items-center gap-1 rounded border border-slate-200 bg-white px-2 font-sans text-[10px] font-black text-slate-400 dark:border-slate-800 dark:bg-slate-800 xl:flex shadow-sm">
              <span class="text-xs">⌘</span>K
            </kbd>
          </div>
        </div>
      </div>

      <!-- Actions -->
      <div class="flex items-center gap-2 sm:gap-4">
        
        <button @click="go('/wishlist')" class="p-2 text-slate-400 hover:text-primary relative transition-colors">
          <HeartIcon class="h-6 w-6" />
          <span v-if="wishlistCount > 0" class="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[8px] font-black text-white shadow-sm border-2 border-white dark:border-slate-950">
            {{ wishlistCount }}
          </span>
        </button>

        <button @click="go('/cart')" class="p-2 text-slate-400 hover:text-primary relative transition-colors">
          <ShoppingBagIcon class="h-6 w-6" />
          <span v-if="cartCount > 0" class="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[8px] font-black text-white shadow-sm border-2 border-white dark:border-slate-950">
            {{ cartCount }}
          </span>
        </button>

        <div class="h-6 w-px bg-slate-100 dark:bg-slate-800 hidden sm:block mx-1"></div>

        <!-- User Identity -->
        <div class="relative" data-user-menu>
          <button
            v-if="isLoggedIn"
            class="flex items-center gap-2.5 rounded-full border border-slate-100 bg-white p-1 pr-3.5 hover:shadow-premium transition-all dark:border-slate-800 dark:bg-slate-900"
            @click="isUserMenuOpen = !isUserMenuOpen"
          >
            <div class="h-8 w-8 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
              <img v-if="userAvatar" :src="userAvatar" class="h-full w-full object-cover" />
              <div v-else class="flex h-full w-full items-center justify-center bg-primary text-white font-black text-xs">
                {{ userName.charAt(0) }}
              </div>
            </div>
            <span class="hidden text-[11px] font-black uppercase tracking-widest text-slate-700 dark:text-slate-200 md:block">{{ userName.split(' ')[0] }}</span>
            <ChevronDownIcon class="h-3 w-3 text-slate-400 transition-transform" :class="{ 'rotate-180': isUserMenuOpen }" />
          </button>

          <div v-else class="flex items-center gap-3">
            <button @click="go('/login')" class="text-[11px] font-black uppercase tracking-widest text-slate-500 hover:text-primary">Sign In</button>
            <button @click="go('/register')" class="rounded-lg bg-slate-900 px-5 py-2.5 text-[11px] font-black uppercase tracking-widest text-white shadow-lg hover:bg-slate-800 dark:bg-primary">Join Now</button>
          </div>

          <!-- User Dropdown -->
          <div
            v-if="isUserMenuOpen && isLoggedIn"
            class="absolute right-0 top-full z-50 mt-3 w-64 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-premium dark:bg-slate-950 dark:border-slate-800"
          >
            <div class="bg-slate-50 dark:bg-slate-900/50 p-5 border-b border-slate-100 dark:border-slate-800">
              <div class="text-[11px] font-black uppercase tracking-widest text-slate-900 dark:text-white">{{ userName }}</div>
              <div class="text-[10px] font-medium text-slate-400 truncate mt-1">{{ userEmail }}</div>
            </div>
            
            <div class="p-2 space-y-1">
              <button
                v-for="item in [
                  { label: 'Dashboard', path: '/profile', icon: UserCircleIcon },
                  { label: 'Order History', path: '/orders', icon: ShoppingBagIcon },
                  { label: 'Tracking', path: '/product-tracking', icon: ClockIcon },
                  { label: 'Settings', path: '/settings', icon: Cog6ToothIcon }
                ]"
                :key="item.path"
                class="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-slate-50 hover:text-primary transition-all dark:hover:bg-slate-900"
                @click="go(item.path)"
              >
                <component :is="item.icon" class="h-4.5 w-4.5 opacity-60" />
                {{ item.label }}
              </button>

              <div class="h-px bg-slate-50 dark:bg-slate-900 my-1 mx-3"></div>
              
              <button
                class="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-[10px] font-black uppercase tracking-widest text-rose-500 hover:bg-rose-50 transition-all dark:hover:bg-rose-950/20"
                @click="handleLogout"
              >
                <ArrowRightOnRectangleIcon class="h-4.5 w-4.5" />
                Sign Out
              </button>
            </div>
          </div>
        </div>

        <button class="p-2 text-slate-400 lg:hidden" @click="isMobileMenuOpen = !isMobileMenuOpen">
          <Bars3Icon class="h-6 w-6" />
        </button>
      </div>
    </div>

    <!-- Mobile Nav -->
    <div v-if="isMobileMenuOpen" class="fixed inset-0 z-[60] flex flex-col bg-white dark:bg-slate-950 lg:hidden">
      <div class="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
        <span class="font-black text-xl uppercase tracking-tighter text-slate-900 dark:text-white">Vitesse</span>
        <button @click="isMobileMenuOpen = false" class="p-2 text-slate-400">
          <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <div class="flex-1 overflow-y-auto p-6 space-y-8">
        <div class="space-y-2">
          <button @click="go('/categories')" class="flex w-full py-4 text-sm font-black uppercase tracking-[0.2em] text-slate-900 dark:text-white border-b border-slate-50">Categories</button>
          <button v-for="link in navLinks" :key="link.name" @click="go(link.path)" class="flex w-full py-4 text-sm font-black uppercase tracking-[0.2em] text-slate-900 dark:text-white border-b border-slate-50">
            {{ link.name }}
          </button>
        </div>
        <div v-if="!isLoggedIn" class="pt-4 flex flex-col gap-3">
          <button @click="go('/login')" class="w-full rounded-xl border-2 border-slate-100 py-4 text-xs font-black uppercase tracking-widest text-slate-900">Sign In</button>
          <button @click="go('/register')" class="w-full rounded-xl bg-slate-900 py-4 text-xs font-black uppercase tracking-widest text-white shadow-xl">Join Now</button>
        </div>
      </div>
    </div>
  </header>
</template>
