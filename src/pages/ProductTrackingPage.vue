<script setup>
import { computed } from 'vue'
import { useProductStore } from '@/stores/productStore'
import { useRouter } from 'vue-router'
import RecentlyViewed from '@/components/common/RecentlyViewed.vue'

const router = useRouter()
const productStore = useProductStore()

const recentlyViewed = computed(() => productStore.recentlyViewed)
const viewStats = computed(() => productStore.getViewStats())

function goToProduct(productId) {
  router.push(`/products/${productId}`)
}

function clearHistory() {
  productStore.clearRecentlyViewed()
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">Product Tracking</h1>
        <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">Track your browsing history and viewed products</p>
      </div>
    </div>

    <!-- Statistics Cards -->
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <div class="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950/40">
        <div class="flex items-center gap-3">
          <div class="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
            <svg class="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </div>
          <div>
            <div class="text-sm text-slate-600 dark:text-slate-300">Total Views</div>
            <div class="text-2xl font-bold text-slate-900 dark:text-slate-100">{{ viewStats.totalViews }}</div>
          </div>
        </div>
      </div>

      <div class="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950/40">
        <div class="flex items-center gap-3">
          <div class="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10">
            <svg class="h-6 w-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
          <div>
            <div class="text-sm text-slate-600 dark:text-slate-300">Unique Products</div>
            <div class="text-2xl font-bold text-slate-900 dark:text-slate-100">{{ viewStats.uniqueProducts }}</div>
          </div>
        </div>
      </div>

      <div class="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950/40">
        <div class="flex items-center gap-3">
          <div class="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10">
            <svg class="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <div class="text-sm text-slate-600 dark:text-slate-300">Last View</div>
            <div class="text-sm font-bold text-slate-900 dark:text-slate-100">
              {{ viewStats.lastViewTime ? new Date(viewStats.lastViewTime).toLocaleString() : 'Never' }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Recently Viewed Products -->
    <RecentlyViewed />

    <!-- View History Details -->
    <div v-if="recentlyViewed.length > 0" class="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950/40">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-lg font-semibold text-slate-900 dark:text-slate-100">Detailed View History</h2>
        <button
          @click="clearHistory"
          class="text-xs font-medium text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 transition-colors"
        >
          Clear all history
        </button>
      </div>
      
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-slate-200 dark:border-slate-800">
              <th class="pb-3 text-left font-semibold text-slate-700 dark:text-slate-300">Product</th>
              <th class="pb-3 text-left font-semibold text-slate-700 dark:text-slate-300">Price</th>
              <th class="pb-3 text-left font-semibold text-slate-700 dark:text-slate-300">Rating</th>
              <th class="pb-3 text-left font-semibold text-slate-700 dark:text-slate-300">Viewed At</th>
              <th class="pb-3 text-left font-semibold text-slate-700 dark:text-slate-300">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr 
              v-for="(product, index) in recentlyViewed" 
              :key="product.id"
              class="border-b border-slate-100 dark:border-slate-800 last:border-0"
            >
              <td class="py-3">
                <div class="flex items-center gap-3">
                  <div class="h-10 w-10 overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-900">
                    <img 
                      :src="product.images?.[0] || 'https://via.placeholder.com/40'" 
                      :alt="product.title"
                      class="h-full w-full object-cover"
                    />
                  </div>
                  <div class="truncate max-w-[200px] font-medium text-slate-900 dark:text-slate-100">
                    {{ product.title }}
                  </div>
                </div>
              </td>
              <td class="py-3">
                <span class="font-semibold text-primary">
                  ${{ product.discountPrice ?? product.price }}
                </span>
              </td>
              <td class="py-3">
                <div class="flex items-center gap-1">
                  <span class="text-yellow-500">★</span>
                  <span class="text-slate-700 dark:text-slate-300">{{ product.rating }}</span>
                </div>
              </td>
              <td class="py-3 text-slate-600 dark:text-slate-400">
                {{ new Date(product.viewedAt).toLocaleString() }}
              </td>
              <td class="py-3">
                <button
                  @click="goToProduct(product.id)"
                  class="text-xs font-semibold text-primary hover:text-primary/80 transition-colors"
                >
                  View Product
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Empty State -->
    <div v-else class="rounded-2xl border border-slate-200 bg-white/80 p-12 text-center shadow-sm dark:border-slate-800 dark:bg-slate-950/40">
      <div class="flex justify-center">
        <div class="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-900">
          <svg class="h-8 w-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
      </div>
      <h3 class="mt-4 text-lg font-semibold text-slate-900 dark:text-slate-100">No viewing history yet</h3>
      <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">Start browsing products to build your viewing history</p>
      <button
        @click="router.push('/products')"
        class="mt-4 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary/90 transition-colors"
      >
        Browse Products
      </button>
    </div>
  </div>
</template>