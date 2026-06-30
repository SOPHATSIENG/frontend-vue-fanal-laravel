<script setup>
import { ref, computed, watch } from 'vue'
import { useProductStore } from '@/stores/productStore'
import { useCartStore } from '@/stores/cartStore'
import { useAuthStore } from '@/stores/authStore'
import { useRouter, useRoute } from 'vue-router'
import { 
  Squares2X2Icon, 
  ListBulletIcon,
  FunnelIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  SparklesIcon,
  ShoppingCartIcon
} from '@heroicons/vue/24/outline'

const router = useRouter()
const route = useRoute()
const store = useProductStore()
const cartStore = useCartStore()
const authStore = useAuthStore()

const query = ref('')
const categoryId = ref('')
const minPrice = ref('')
const maxPrice = ref('')
const sortBy = ref('newest')
const page = ref(1)
const pageSize = ref(6)
const viewMode = ref('grid')

const totalPages = computed(() => Math.max(1, Math.ceil(store.total / pageSize.value)))

const activeFilterLabel = computed(() => {
  if (route.query.limitedOffers === 'true' || route.query.sale === '1') return 'Limited Offers'
  if (route.query.bestSellers === 'true') return 'Best Sellers'
  return null
})

async function applyFilters() {
  page.value = 1
  const params = {
    q: query.value || undefined,
    categoryId: categoryId.value || undefined,
    minPrice: minPrice.value || undefined,
    maxPrice: maxPrice.value || undefined,
    sortBy: sortBy.value,
    page: page.value,
    pageSize: pageSize.value,
  }
  if (route.query.bestSellers === 'true') {
    params.bestSellersOnly = true
    params.sortBy = 'popularity'
  }
  if (route.query.limitedOffers === 'true' || route.query.sale === '1') {
    params.limitedOffersOnly = true
    params.sortBy = 'discount'
  }
  await store.loadProducts(params)
}

function goPage(p) {
  page.value = p
  store.goToPage(p, pageSize.value)
}

function addToCart(product) {
  if (!product || !product.id) return
  if (!authStore.isLoggedIn) {
    router.push({ name: 'login', query: { redirect: route.fullPath } })
    return
  }
  cartStore.addToCart(product.id, 1)
}

// Watch route changes to re-apply filters without page refresh
watch(() => route.query, () => {
  sortBy.value = route.query.sort || 'newest'
  if (route.query.q) query.value = route.query.q
  applyFilters()
}, { immediate: true })
</script>

<template>
  <div class="flex flex-col gap-10 lg:flex-row lg:items-start pb-12">
    <aside class="w-full lg:w-64 shrink-0 space-y-6">
      <div class="premium-card p-6 space-y-8">
        <div class="flex items-center gap-2 pb-4 border-b border-slate-50 dark:border-slate-800">
          <FunnelIcon class="h-4 w-4 text-primary" />
          <h2 class="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white">Refine Results</h2>
        </div>
        <div class="space-y-6">
          <div class="space-y-2">
            <label class="text-[10px] font-black uppercase tracking-widest text-slate-500">Search</label>
            <div class="relative">
              <MagnifyingGlassIcon class="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input v-model="query" @keyup.enter="applyFilters" class="w-full rounded-lg border border-slate-100 bg-slate-50/50 py-2.5 pl-10 text-xs font-bold outline-none focus:border-primary/40 focus:bg-white dark:border-slate-800 dark:bg-slate-900" placeholder="Product name..." />
            </div>
          </div>
          <div class="space-y-2">
            <label class="text-[10px] font-black uppercase tracking-widest text-slate-500">Price Range</label>
            <div class="grid grid-cols-2 gap-2">
              <input v-model="minPrice" placeholder="Min" class="w-full rounded-lg border border-slate-100 bg-slate-50/50 py-2.5 px-3 text-xs font-bold outline-none focus:border-primary/40 dark:border-slate-800 dark:bg-slate-900" />
              <input v-model="maxPrice" placeholder="Max" class="w-full rounded-lg border border-slate-100 bg-slate-50/50 py-2.5 px-3 text-xs font-bold outline-none focus:border-primary/40 dark:border-slate-800 dark:bg-slate-900" />
            </div>
          </div>
          <div class="space-y-2">
            <label class="text-[10px] font-black uppercase tracking-widest text-slate-500">Sort Selection</label>
            <select v-model="sortBy" @change="applyFilters" class="w-full rounded-lg border border-slate-100 bg-slate-50/50 py-2.5 px-3 text-xs font-bold outline-none focus:border-primary/40 dark:border-slate-800 dark:bg-slate-900 appearance-none">
              <option value="newest">Latest arrivals</option>
              <option value="popularity">Most popular</option>
              <option value="price_asc">Price: Low to high</option>
              <option value="price_desc">Price: High to low</option>
            </select>
          </div>
          <button class="w-full rounded-lg bg-slate-900 py-3 text-[10px] font-black uppercase tracking-widest text-white shadow-premium hover:bg-slate-800 dark:bg-primary transition-all" @click="applyFilters">Apply Filters</button>
        </div>
      </div>
    </aside>

    <main class="flex-1 min-w-0 space-y-8">
      <div class="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-6">
        <div class="space-y-1">
          <h1 class="text-xl font-black uppercase tracking-tight text-slate-900 dark:text-white">
            {{ activeFilterLabel || 'Product Collection' }}
          </h1>
          <p class="text-xs font-medium text-slate-400">{{ store.total }} items matched</p>
        </div>
        <div class="flex items-center gap-1 p-1 rounded-xl border border-slate-100 bg-slate-50/50 dark:bg-slate-900 dark:border-slate-800 shadow-soft">
          <button @click="viewMode = 'grid'" class="p-2 rounded-lg transition-all" :class="viewMode === 'grid' ? 'bg-white shadow-premium text-primary dark:bg-slate-800' : 'text-slate-400 hover:text-slate-600'">
            <Squares2X2Icon class="h-4.5 w-4.5" />
          </button>
          <button @click="viewMode = 'table'" class="p-2 rounded-lg transition-all" :class="viewMode === 'table' ? 'bg-white shadow-premium text-primary dark:bg-slate-800' : 'text-slate-400 hover:text-slate-600'">
            <ListBulletIcon class="h-4.5 w-4.5" />
          </button>
        </div>
      </div>

      <div v-if="store.loading" class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <div v-for="n in 6" :key="n" class="h-80 animate-pulse rounded-2xl bg-slate-50 dark:bg-slate-900" />
      </div>

      <div v-else-if="store.error" class="p-8 premium-card border-rose-100 bg-rose-50/30 text-center">
         <p class="text-sm font-bold text-rose-600 uppercase tracking-widest">Unable to load collection</p>
         <p class="text-xs text-rose-400 mt-2">{{ store.error }}</p>
      </div>

      <div v-else>
        <!-- Grid View -->
        <div v-if="viewMode === 'grid'" class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div v-for="p in store.products" :key="p.id" class="premium-card group p-2 pb-6 hover:-translate-y-1 transition-all relative overflow-hidden">
            <div @click="router.push(`/products/${p.id}`)" class="cursor-pointer">
              <div class="aspect-square overflow-hidden bg-slate-50 dark:bg-slate-900 rounded-lg mb-6 relative">
                 <img :src="p.images[0]" loading="lazy" class="h-full w-full object-contain p-8 group-hover:scale-110 transition-transform duration-500" />
                 <div v-if="p.discountPrice" class="absolute top-4 right-4 bg-rose-500 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">Sale</div>
              </div>
              <div class="px-4 space-y-1">
                <div class="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{{ p.brand }}</div>
                <div class="text-sm font-black text-slate-900 dark:text-white truncate">{{ p.title }}</div>
                <div class="flex items-center justify-between pt-3">
                  <div class="text-base font-black text-primary font-data">${{ (p.discountPrice ?? p.price).toFixed(2) }}</div>
                  <div class="flex items-center gap-1 text-[10px] font-bold text-amber-500">
                    <SparklesIcon class="h-3 w-3 fill-current" /> {{ p.rating }}
                  </div>
                </div>
              </div>
            </div>
            <button @click.stop="addToCart(p)" class="absolute bottom-4 right-4 h-10 w-10 rounded-full bg-slate-900 text-white flex items-center justify-center translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all shadow-premium dark:bg-primary hover:bg-primary">
               <ShoppingCartIcon class="h-5 w-5" />
            </button>
          </div>
        </div>

        <!-- List View -->
        <div v-else class="premium-card overflow-hidden">
          <table class="w-full text-left">
            <thead>
              <tr class="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800">
                <th class="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Product</th>
                <th class="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Inventory</th>
                <th class="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 text-right">Price</th>
                <th class="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 text-center">Action</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50 dark:divide-slate-900">
              <tr v-for="p in store.products" :key="p.id" class="hover:bg-slate-50/50 transition-colors cursor-pointer group" @click="router.push(`/products/${p.id}`)">
                <td class="px-6 py-4">
                  <div class="flex items-center gap-4">
                    <div class="h-12 w-12 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-1 shrink-0 overflow-hidden">
                      <img :src="p.images[0]" class="h-full w-full object-contain group-hover:scale-110 transition-transform" />
                    </div>
                    <div class="min-w-0">
                      <div class="text-xs font-black text-slate-900 dark:text-white truncate">{{ p.title }}</div>
                      <div class="text-[9px] font-bold text-slate-500 uppercase tracking-widest">{{ p.brand }}</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4">
                   <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest border" :class="p.stock > 0 ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-rose-50 text-rose-700 border-rose-100'">
                     <span class="h-1 w-1 rounded-full bg-current"></span>
                     {{ p.stock > 0 ? 'In Stock' : 'Out of Stock' }}
                   </span>
                </td>
                <td class="px-6 py-4 text-right font-data text-xs font-black text-slate-900 dark:text-white">${{ (p.discountPrice ?? p.price).toFixed(2) }}</td>
                <td class="px-6 py-4 text-center" @click.stop>
                   <button @click="addToCart(p)" class="p-2 rounded-lg border border-slate-100 hover:border-primary/40 hover:text-primary transition-all dark:border-slate-800">
                     <ShoppingCartIcon class="h-4 w-4" />
                   </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Pagination -->
        <div v-if="totalPages > 1" class="flex flex-wrap items-center justify-center gap-2 mt-10">
          <button @click="goPage(page - 1)" :disabled="page <= 1" class="px-4 py-2 rounded-lg border border-slate-200 text-[11px] font-black uppercase tracking-widest text-slate-500 hover:bg-white hover:text-primary disabled:opacity-30 disabled:cursor-not-allowed transition-all">Prev</button>
          
          <div class="flex items-center gap-1">
            <button
              v-for="n in totalPages"
              :key="n"
              @click="goPage(n)"
              class="h-9 w-9 rounded-lg text-[11px] font-black font-data transition-all"
              :class="n === page ? 'bg-slate-900 text-white shadow-premium dark:bg-primary' : 'border border-slate-200 text-slate-500 hover:bg-white hover:text-primary'"
            >
              {{ n }}
            </button>
          </div>

          <button @click="goPage(page + 1)" :disabled="page >= totalPages" class="px-4 py-2 rounded-lg border border-slate-200 text-[11px] font-black uppercase tracking-widest text-slate-500 hover:bg-white hover:text-primary disabled:opacity-30 disabled:cursor-not-allowed transition-all">Next</button>
        </div>
      </div>
    </main>
  </div>
</template>