<script setup>
import { computed } from 'vue'
import { useWishlistStore } from '@/stores/wishlistStore'
import { useProductStore } from '@/stores/productStore'
import { HeartIcon, ShoppingBagIcon, TrashIcon, StarIcon, ArrowRightIcon } from '@heroicons/vue/24/outline'

const wishlistStore = useWishlistStore()
const productStore = useProductStore()

const wishlistProducts = computed(() => {
  const ids = wishlistStore.productIds
  return productStore.products.filter((p) => ids.includes(p.id))
})
</script>

<template>
  <div class="space-y-10 pb-20">
    <!-- Page Header -->
    <div class="border-b border-slate-100 dark:border-slate-800 pb-6">
      <div class="flex items-center gap-4">
        <div class="h-12 w-12 rounded-xl bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center">
          <HeartIcon class="h-6 w-6 text-rose-500" />
        </div>
        <div class="space-y-1">
          <h1 class="text-2xl font-black tracking-tight text-slate-900 dark:text-white uppercase">Wishlist</h1>
          <p class="text-sm font-medium text-slate-500">{{ wishlistStore.totalItems }} item{{ wishlistStore.totalItems !== 1 ? 's' : '' }} saved</p>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="wishlistStore.totalItems === 0" class="premium-card p-16 text-center">
      <div class="inline-flex items-center justify-center h-20 w-20 rounded-full bg-rose-50 dark:bg-rose-900/20 mb-6">
        <HeartIcon class="h-10 w-10 text-rose-400" />
      </div>
      <h2 class="text-xl font-black tracking-tight text-slate-900 dark:text-white uppercase">Your Wishlist Is Empty</h2>
      <p class="text-sm font-medium text-slate-500 mt-2 max-w-sm mx-auto">Save products you love and compare later. Browse our collection to find your favorites.</p>
      <RouterLink to="/products" class="inline-flex items-center gap-2 mt-8 rounded-lg bg-slate-900 dark:bg-primary px-8 py-4 text-xs font-black uppercase tracking-widest text-white shadow-premium hover:bg-slate-800 transition-all">
        <ShoppingBagIcon class="h-4 w-4" />
        Browse Products
      </RouterLink>
    </div>

    <!-- Wishlist Grid -->
    <div v-else class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <div
        v-for="p in wishlistProducts"
        :key="p.id"
        class="premium-card group overflow-hidden hover:-translate-y-0.5 transition-all"
      >
        <!-- Image -->
        <div class="aspect-square bg-slate-50 dark:bg-slate-900 p-8 overflow-hidden relative">
          <img :src="p.images[0]" loading="lazy" class="h-full w-full object-contain group-hover:scale-105 transition-transform duration-500" />
          <div v-if="p.discountPrice" class="absolute top-4 right-4 bg-rose-500 text-white px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider shadow-lg">Sale</div>
        </div>

        <!-- Info -->
        <div class="p-5 space-y-3">
          <div>
            <div class="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{{ p.brand }}</div>
            <div class="text-sm font-black text-slate-900 dark:text-white truncate mt-0.5">{{ p.title }}</div>
          </div>

          <div class="flex items-center justify-between">
            <div class="space-y-0.5">
              <div class="text-base font-black text-primary font-data">${{ (p.discountPrice ?? p.price).toFixed(2) }}</div>
              <div v-if="p.discountPrice" class="text-[10px] text-slate-400 line-through font-data">${{ p.price.toFixed(2) }}</div>
            </div>
            <div class="flex items-center gap-1 text-xs font-bold text-amber-500">
              <StarIcon class="h-3.5 w-3.5 fill-current" />
              {{ p.rating }}
            </div>
          </div>

          <!-- Actions -->
          <div class="flex gap-2 pt-2">
            <RouterLink :to="`/products/${p.id}`" class="flex-1 flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 dark:bg-primary py-2.5 text-[10px] font-black uppercase tracking-widest text-white hover:bg-slate-800 transition-all">
              View Details
              <ArrowRightIcon class="h-3 w-3" />
            </RouterLink>
            <button @click="wishlistStore.remove(p.id)" class="flex items-center justify-center gap-1.5 rounded-lg border border-rose-200 dark:border-rose-900/30 px-3 py-2.5 text-[10px] font-black uppercase tracking-widest text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all">
              <TrashIcon class="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>