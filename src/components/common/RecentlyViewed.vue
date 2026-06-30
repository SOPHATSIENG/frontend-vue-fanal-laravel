<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useProductStore } from '@/stores/productStore'

const router = useRouter()
const productStore = useProductStore()

const recentlyViewed = computed(() => productStore.recentlyViewed)
const hasRecentlyViewed = computed(() => recentlyViewed.value.length > 0)

function goToProduct(productId) {
  router.push(`/products/${productId}`)
}

function clearHistory() {
  productStore.clearRecentlyViewed()
}
</script>

<template>
  <div v-if="hasRecentlyViewed" class="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950/40">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-lg font-semibold text-slate-900 dark:text-slate-100">Recently Viewed</h2>
      <button
        @click="clearHistory"
        class="text-xs font-medium text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 transition-colors"
      >
        Clear history
      </button>
    </div>
    
    <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      <button
        v-for="product in recentlyViewed"
        :key="product.id"
        @click="goToProduct(product.id)"
        class="group text-left"
      >
        <div class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900">
          <div class="aspect-square overflow-hidden bg-slate-100 dark:bg-slate-800">
            <img
              :src="product.images?.[0] || 'https://via.placeholder.com/200'"
              :alt="product.title"
              loading="lazy"
              class="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
          </div>
          <div class="p-3">
            <div class="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
              {{ product.title }}
            </div>
            <div class="mt-1 flex items-center gap-1">
              <div class="text-xs font-bold text-primary">
                ${{ product.discountPrice ?? product.price }}
              </div>
              <div v-if="product.discountPrice" class="text-[10px] text-slate-500 line-through">
                ${{ product.price }}
              </div>
            </div>
            <div class="mt-1 text-[10px] text-slate-500">
              {{ new Date(product.viewedAt).toLocaleDateString() }}
            </div>
          </div>
        </div>
      </button>
    </div>
  </div>
</template>