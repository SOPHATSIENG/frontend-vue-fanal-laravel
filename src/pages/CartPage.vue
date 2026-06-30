<script setup>
import { computed } from 'vue'
import { useCartStore } from '@/stores/cartStore'
import { useProductStore } from '@/stores/productStore'
import { ShoppingBagIcon, TrashIcon, ChevronRightIcon, SparklesIcon, TruckIcon, ShieldCheckIcon, MinusIcon, PlusIcon } from '@heroicons/vue/24/outline'

const cartStore = useCartStore()
const productStore = useProductStore()

const cartItems = computed(() => {
  return cartStore.items.map((it) => {
    const p = productStore.products.find((x) => x.id === it.productId)
    return { ...it, product: p }
  })
})

function priceFor(p) {
  if (!p) return 0
  return p.discountPrice ?? p.price
}

const subtotal = computed(() => {
  return cartItems.value.reduce((sum, it) => sum + priceFor(it.product) * it.qty, 0)
})

const shipping = computed(() => (subtotal.value > 0 ? 8.99 : 0))
const tax = computed(() => subtotal.value * 0.08)
const total = computed(() => subtotal.value + shipping.value + tax.value)

function inc(productId) {
  const it = cartStore.items.find((x) => x.productId === productId)
  if (!it) return
  cartStore.setQty(productId, it.qty + 1)
}

function dec(productId) {
  const it = cartStore.items.find((x) => x.productId === productId)
  if (!it) return
  cartStore.setQty(productId, Math.max(1, it.qty - 1))
}

function remove(productId) {
  cartStore.removeFromCart(productId)
}
</script>

<template>
  <div class="space-y-10 pb-20">
    <!-- Page Header -->
    <div class="border-b border-slate-100 dark:border-slate-800 pb-6">
      <div class="flex items-center gap-4">
        <div class="h-12 w-12 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
          <ShoppingBagIcon class="h-6 w-6 text-indigo-500" />
        </div>
        <div class="space-y-1">
          <h1 class="text-2xl font-black tracking-tight text-slate-900 dark:text-white uppercase">Shopping Cart</h1>
          <p class="text-sm font-medium text-slate-500">{{ cartStore.totalItems }} item{{ cartStore.totalItems !== 1 ? 's' : '' }} in your cart</p>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="cartStore.totalItems === 0" class="premium-card p-16 text-center">
      <div class="inline-flex items-center justify-center h-20 w-20 rounded-full bg-slate-100 dark:bg-slate-800 mb-6">
        <ShoppingBagIcon class="h-10 w-10 text-slate-400" />
      </div>
      <h2 class="text-xl font-black tracking-tight text-slate-900 dark:text-white uppercase">Your Cart Is Empty</h2>
      <p class="text-sm font-medium text-slate-500 mt-2 max-w-sm mx-auto">Add items to get started. Browse our premium collection to find something you love.</p>
      <RouterLink to="/products" class="inline-flex items-center gap-2 mt-8 rounded-lg bg-slate-900 dark:bg-primary px-8 py-4 text-xs font-black uppercase tracking-widest text-white shadow-premium hover:bg-slate-800 transition-all">
        <ShoppingBagIcon class="h-4 w-4" />
        Browse Products
      </RouterLink>
    </div>

    <!-- Cart Content -->
    <div v-else class="grid gap-8 lg:grid-cols-3">
      <!-- Items -->
      <section class="lg:col-span-2 space-y-4">
        <div
          v-for="it in cartItems"
          :key="it.productId"
          class="premium-card p-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between hover:-translate-y-0.5 transition-all"
        >
          <div class="flex items-center gap-4">
            <div class="h-24 w-24 shrink-0 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-2 overflow-hidden">
              <img v-if="it.product" :src="it.product.images[0]" loading="lazy" class="h-full w-full object-contain" />
            </div>
            <div class="space-y-1">
              <div class="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{{ it.product?.brand || 'Product' }}</div>
              <div class="text-sm font-black text-slate-900 dark:text-white">{{ it.product?.title ?? 'Unknown product' }}</div>
              <div class="text-base font-black text-primary font-data">${{ priceFor(it.product) }}</div>
            </div>
          </div>

          <div class="flex items-center gap-3 self-end sm:self-auto">
            <div class="flex items-center border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden h-10">
              <button @click="dec(it.productId)" class="px-3 h-full hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors text-slate-400"><MinusIcon class="h-3.5 w-3.5" /></button>
              <div class="w-10 text-center font-black text-xs font-data text-slate-900 dark:text-white border-x border-slate-100 dark:border-slate-800 flex items-center justify-center h-full">{{ it.qty }}</div>
              <button @click="inc(it.productId)" class="px-3 h-full hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors text-slate-400"><PlusIcon class="h-3.5 w-3.5" /></button>
            </div>

            <button @click="remove(it.productId)" class="flex items-center gap-1.5 rounded-lg border border-rose-200 dark:border-rose-900/30 px-3 py-2 text-[10px] font-black uppercase tracking-widest text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all">
              <TrashIcon class="h-3.5 w-3.5" />
              Remove
            </button>
          </div>
        </div>
      </section>

      <!-- Order Summary -->
      <aside class="space-y-6">
        <div class="premium-card p-6 space-y-6 sticky top-24">
          <h2 class="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white pb-4 border-b border-slate-100 dark:border-slate-800">Order Summary</h2>

          <div class="space-y-4">
            <div class="flex items-center justify-between text-xs">
              <span class="font-bold text-slate-500 uppercase tracking-widest">Subtotal</span>
              <span class="font-black font-data text-slate-900 dark:text-white">${{ subtotal.toFixed(2) }}</span>
            </div>
            <div class="flex items-center justify-between text-xs">
              <span class="font-bold text-slate-500 uppercase tracking-widest">Shipping</span>
              <span class="font-black font-data text-slate-900 dark:text-white">${{ shipping.toFixed(2) }}</span>
            </div>
            <div class="flex items-center justify-between text-xs">
              <span class="font-bold text-slate-500 uppercase tracking-widest">Tax (8%)</span>
              <span class="font-black font-data text-slate-900 dark:text-white">${{ tax.toFixed(2) }}</span>
            </div>
            <div class="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
              <span class="text-sm font-black uppercase tracking-widest text-slate-900 dark:text-white">Total</span>
              <span class="text-lg font-black font-data text-primary">${{ total.toFixed(2) }}</span>
            </div>
          </div>

          <div class="rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 p-4 text-center space-y-1">
            <div class="text-[9px] font-black uppercase tracking-widest text-slate-500">Coupon Code</div>
            <div class="text-xs font-bold text-slate-700 dark:text-slate-300">Use <span class="font-black text-primary">SAVE10</span> for 10% off</div>
          </div>

          <RouterLink to="/checkout" class="flex items-center justify-center gap-2 w-full h-12 rounded-lg bg-slate-900 dark:bg-primary text-xs font-black uppercase tracking-widest text-white shadow-premium hover:bg-slate-800 transition-all">
            Proceed to Checkout
            <ChevronRightIcon class="h-4 w-4" />
          </RouterLink>

          <div class="flex items-center justify-center gap-4 text-[9px] font-black uppercase tracking-widest text-slate-400">
            <div class="flex items-center gap-1.5"><TruckIcon class="h-3 w-3" /> Fast Shipping</div>
            <div class="flex items-center gap-1.5"><ShieldCheckIcon class="h-3 w-3" /> Secure Payment</div>
          </div>
        </div>
      </aside>
    </div>
  </div>
</template>