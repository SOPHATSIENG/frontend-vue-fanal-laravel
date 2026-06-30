<script setup>
import { computed, ref, onMounted } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { fetchOrderById } from '@/services/orderService'
import { ShoppingBagIcon, TruckIcon, ChevronRightIcon, ClockIcon, MapPinIcon, ArchiveBoxIcon } from '@heroicons/vue/24/outline'

const route = useRoute()
const router = useRouter()
const order = ref(null)
const loading = ref(true)
const error = ref(null)

onMounted(async () => {
  try {
    order.value = await fetchOrderById(route.params.id)
  } catch (err) {
    error.value = 'Failed to load order details. Please try again.'
    console.error('Error fetching order:', err)
  } finally {
    loading.value = false
  }
})

const orderProducts = computed(() => {
  return order.value?.items?.map((item, index) => ({
    ...item.product,
    id: item.product?.id || `${item.product_name}-${index}`,
    quantity: item.quantity,
    price: item.price
  })).filter(Boolean) ?? []
})

function getProductImage(product) {
  if (!product) return 'https://via.placeholder.com/100'
  if (product.image) {
    return product.image.startsWith('http') ? product.image : `http://localhost:8000/storage/${product.image}`
  }
  return 'https://via.placeholder.com/100'
}

function handleImageError(event) {
  event.target.src = 'https://via.placeholder.com/100'
}

const statusColors = {
  pending: 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800',
  processing: 'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800',
  shipped: 'bg-indigo-100 text-indigo-700 border-indigo-200 dark:bg-indigo-900/30 dark:text-indigo-400 dark:border-indigo-800',
  delivered: 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800',
  cancelled: 'bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-900/30 dark:text-rose-400 dark:border-rose-800',
  'in transit': 'bg-sky-100 text-sky-700 border-sky-200 dark:bg-sky-900/30 dark:text-sky-400 dark:border-sky-800',
}

function formatDate(dateString) {
  if (!dateString) return 'N/A'
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric'
  })
}
</script>

<template>
  <!-- Loading State -->
  <div v-if="loading" class="flex items-center justify-center py-20">
    <div class="text-center space-y-4">
      <div class="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto"></div>
      <p class="text-xs font-bold text-slate-500 uppercase tracking-widest">Loading order details...</p>
    </div>
  </div>

  <!-- Error State -->
  <div v-else-if="error" class="premium-card p-8 border-rose-100 bg-rose-50/30 dark:border-rose-900/30 dark:bg-rose-950/10 text-center">
    <p class="text-sm font-bold text-rose-600 uppercase tracking-widest">{{ error }}</p>
    <RouterLink to="/orders" class="inline-flex items-center gap-2 mt-4 text-xs font-bold text-primary hover:underline">
      <ChevronRightIcon class="h-3 w-3" />
      Back to orders
    </RouterLink>
  </div>

  <!-- Order Details -->
  <div v-else-if="order" class="space-y-8 pb-20">
    <!-- Header -->
    <div class="border-b border-slate-100 dark:border-slate-800 pb-6">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-4">
          <div class="h-12 w-12 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
            <ShoppingBagIcon class="h-6 w-6 text-indigo-500" />
          </div>
          <div class="space-y-1">
            <div class="flex items-center gap-3">
              <h1 class="text-2xl font-black tracking-tight text-slate-900 dark:text-white font-mono">{{ order.order_number }}</h1>
              <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border" :class="statusColors[order.status?.toLowerCase()] || 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'">
                <span class="h-1.5 w-1.5 rounded-full bg-current"></span>
                {{ order.status }}
              </span>
            </div>
            <p class="text-sm font-medium text-slate-500">Placed {{ formatDate(order.created_at) }}{{ order.carrier ? ` with ${order.carrier}` : '' }}</p>
          </div>
        </div>
        <RouterLink :to="{ path: '/order-tracking', query: { id: order.order_number } }" class="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 px-4 py-2.5 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-white hover:text-primary transition-all">
          <TruckIcon class="h-3.5 w-3.5" />
          Track Package
        </RouterLink>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid gap-4 sm:grid-cols-3">
      <div class="premium-card p-5">
        <div class="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">
          <ArchiveBoxIcon class="h-3 w-3" />
          Status
        </div>
        <div class="text-sm font-black text-slate-900 dark:text-white capitalize">{{ order.status }}</div>
      </div>
      <div class="premium-card p-5">
        <div class="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">
          <MapPinIcon class="h-3 w-3" />
          Tracking
        </div>
        <div class="text-sm font-black text-slate-900 dark:text-white">{{ order.tracking_number || 'Not available' }}</div>
      </div>
      <div class="premium-card p-5">
        <div class="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">
          <ShoppingBagIcon class="h-3 w-3" />
          Total
        </div>
        <div class="text-sm font-black text-primary font-data">${{ Number(order.total).toFixed(2) }}</div>
      </div>
    </div>

    <!-- Items -->
    <div class="premium-card p-6">
      <h2 class="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white mb-6">Order Items</h2>
      <div class="space-y-3">
        <div v-for="(item, index) in orderProducts" :key="`${item.id}-${index}`" class="flex items-center gap-4 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 p-4">
          <div class="h-16 w-16 shrink-0 rounded-lg bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-1 overflow-hidden">
            <img :src="getProductImage(item)" :alt="item.name" class="h-full w-full object-contain" @error="handleImageError" />
          </div>
          <div class="flex-1 min-w-0">
            <div class="text-xs font-bold text-slate-900 dark:text-white truncate">{{ item.name || item.title }}</div>
            <div class="text-[10px] font-medium text-slate-500">Qty: {{ item.quantity }}</div>
          </div>
          <div class="text-xs font-black font-data text-primary">${{ Number(item.price).toFixed(2) }}</div>
        </div>
      </div>
    </div>

    <!-- Order Summary -->
    <div class="premium-card p-6">
      <h2 class="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white mb-6">Payment Summary</h2>
      <div class="space-y-3 max-w-md">
        <div class="flex justify-between text-xs">
          <span class="font-bold text-slate-500 uppercase tracking-widest">Subtotal</span>
          <span class="font-black font-data text-slate-900 dark:text-white">${{ Number(order.subtotal || order.total).toFixed(2) }}</span>
        </div>
        <div class="flex justify-between text-xs">
          <span class="font-bold text-slate-500 uppercase tracking-widest">Shipping</span>
          <span class="font-black font-data text-slate-900 dark:text-white">${{ Number(order.shipping || 0).toFixed(2) }}</span>
        </div>
        <div class="flex justify-between text-xs">
          <span class="font-bold text-slate-500 uppercase tracking-widest">Tax</span>
          <span class="font-black font-data text-slate-900 dark:text-white">${{ Number(order.tax || 0).toFixed(2) }}</span>
        </div>
        <div class="flex justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
          <span class="text-sm font-black uppercase tracking-widest text-slate-900 dark:text-white">Total</span>
          <span class="text-base font-black font-data text-primary">${{ Number(order.total).toFixed(2) }}</span>
        </div>
      </div>
    </div>
  </div>

  <!-- Not Found -->
  <div v-else class="premium-card p-16 text-center">
    <div class="inline-flex items-center justify-center h-20 w-20 rounded-full bg-slate-100 dark:bg-slate-800 mb-6">
      <ShoppingBagIcon class="h-10 w-10 text-slate-400" />
    </div>
    <h2 class="text-xl font-black tracking-tight text-slate-900 dark:text-white uppercase">Order Not Found</h2>
    <p class="text-sm font-medium text-slate-500 mt-2">The order you're looking for doesn't exist or has been removed.</p>
    <RouterLink to="/orders" class="inline-flex items-center gap-2 mt-6 rounded-lg bg-slate-900 dark:bg-primary px-6 py-3 text-xs font-black uppercase tracking-widest text-white hover:bg-slate-800 transition-all">
      Back to Orders
    </RouterLink>
  </div>
</template>