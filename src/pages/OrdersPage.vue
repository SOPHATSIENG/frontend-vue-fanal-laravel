<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { fetchOrders } from '@/services/orderService'
import { ShoppingBagIcon, TruckIcon, ClockIcon, ChevronRightIcon, SparklesIcon } from '@heroicons/vue/24/outline'

const orders = ref([])
const loading = ref(true)
const error = ref(null)

onMounted(async () => {
  try {
    orders.value = await fetchOrders()
  } catch (err) {
    error.value = 'Failed to load orders. Please try again.'
    console.error('Error fetching orders:', err)
  } finally {
    loading.value = false
  }
})

function names(order) {
  return order.items
    .map((item) => item.product?.name || item.product_name)
    .filter(Boolean)
    .join(', ')
}

function formatDate(dateString) {
  if (!dateString) return 'N/A'
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

const statusColors = {
  pending: 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800',
  processing: 'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800',
  shipped: 'bg-indigo-100 text-indigo-700 border-indigo-200 dark:bg-indigo-900/30 dark:text-indigo-400 dark:border-indigo-800',
  delivered: 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800',
  cancelled: 'bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-900/30 dark:text-rose-400 dark:border-rose-800',
  'in transit': 'bg-sky-100 text-sky-700 border-sky-200 dark:bg-sky-900/30 dark:text-sky-400 dark:border-sky-800',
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
          <h1 class="text-2xl font-black tracking-tight text-slate-900 dark:text-white uppercase">Orders</h1>
          <p class="text-sm font-medium text-slate-500">Your order history and delivery status.</p>
        </div>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="space-y-4">
      <div v-for="n in 3" :key="n" class="premium-card p-6 animate-pulse">
        <div class="h-5 w-48 rounded bg-slate-100 dark:bg-slate-800 mb-4"></div>
        <div class="h-4 w-72 rounded bg-slate-50 dark:bg-slate-900 mb-3"></div>
        <div class="grid grid-cols-3 gap-4 mt-4">
          <div class="h-12 rounded bg-slate-50 dark:bg-slate-900"></div>
          <div class="h-12 rounded bg-slate-50 dark:bg-slate-900"></div>
          <div class="h-12 rounded bg-slate-50 dark:bg-slate-900"></div>
        </div>
      </div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="premium-card p-8 border-rose-100 bg-rose-50/30 dark:border-rose-900/30 dark:bg-rose-950/10 text-center">
      <div class="inline-flex items-center justify-center h-12 w-12 rounded-full bg-rose-100 dark:bg-rose-900/30 mb-4">
        <ShoppingBagIcon class="h-6 w-6 text-rose-500" />
      </div>
      <p class="text-sm font-bold text-rose-600 uppercase tracking-widest">Unable to load orders</p>
      <p class="text-xs text-rose-400 mt-2">{{ error }}</p>
    </div>

    <!-- Empty State -->
    <div v-else-if="orders.length === 0" class="premium-card p-16 text-center">
      <div class="inline-flex items-center justify-center h-20 w-20 rounded-full bg-slate-100 dark:bg-slate-800 mb-6">
        <ShoppingBagIcon class="h-10 w-10 text-slate-400" />
      </div>
      <h2 class="text-xl font-black tracking-tight text-slate-900 dark:text-white uppercase">No Orders Yet</h2>
      <p class="text-sm font-medium text-slate-500 mt-2 max-w-sm mx-auto">When you place an order, it will appear here with tracking details and status updates.</p>
      <RouterLink to="/products" class="inline-flex items-center gap-2 mt-8 rounded-lg bg-slate-900 dark:bg-primary px-8 py-4 text-xs font-black uppercase tracking-widest text-white shadow-premium hover:bg-slate-800 transition-all">
        <ShoppingBagIcon class="h-4 w-4" />
        Start Shopping
      </RouterLink>
    </div>

    <!-- Orders List -->
    <div v-else class="space-y-6">
      <article
        v-for="order in orders"
        :key="order.id"
        class="premium-card p-6 hover:-translate-y-0.5 transition-all"
      >
        <!-- Header Row -->
        <div class="flex flex-wrap items-start justify-between gap-4">
          <div class="flex items-center gap-4">
            <div class="h-12 w-12 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex items-center justify-center">
              <ShoppingBagIcon class="h-5 w-5 text-slate-500" />
            </div>
            <div>
              <div class="flex items-center gap-3">
                <h2 class="text-base font-black text-slate-900 dark:text-white font-mono">{{ order.order_number }}</h2>
                <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border" :class="statusColors[order.status?.toLowerCase()] || 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'">
                  <span class="h-1.5 w-1.5 rounded-full bg-current"></span>
                  {{ order.status }}
                </span>
              </div>
              <p class="text-xs font-medium text-slate-500 mt-1 truncate max-w-md">{{ names(order) }}</p>
            </div>
          </div>
        </div>

        <!-- Info Grid -->
        <div class="mt-6 grid gap-4 sm:grid-cols-3">
          <div class="rounded-lg bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 p-4">
            <div class="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">
              <ClockIcon class="h-3 w-3" />
              Placed
            </div>
            <div class="text-sm font-black text-slate-900 dark:text-white">{{ formatDate(order.created_at) }}</div>
          </div>
          <div class="rounded-lg bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 p-4">
            <div class="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">
              <SparklesIcon class="h-3 w-3" />
              Total
            </div>
            <div class="text-sm font-black text-primary font-data">${{ Number(order.total).toFixed(2) }}</div>
          </div>
          <div class="rounded-lg bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 p-4">
            <div class="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">
              <ShoppingBagIcon class="h-3 w-3" />
              Payment
            </div>
            <div class="text-sm font-black text-slate-900 dark:text-white capitalize">{{ order.payment_status }}</div>
          </div>
        </div>

        <!-- Actions -->
        <div class="mt-6 flex flex-wrap gap-3">
          <RouterLink :to="`/orders/${order.id}`" class="inline-flex items-center gap-2 rounded-lg bg-slate-900 dark:bg-primary px-6 py-3 text-[10px] font-black uppercase tracking-widest text-white shadow-premium hover:bg-slate-800 transition-all">
            View Details
            <ChevronRightIcon class="h-3.5 w-3.5" />
          </RouterLink>
          <RouterLink :to="{ path: '/order-tracking', query: { id: order.order_number } }" class="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 px-6 py-3 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-white hover:text-primary dark:hover:bg-slate-900 transition-all">
            <TruckIcon class="h-3.5 w-3.5" />
            Track Order
          </RouterLink>
        </div>
      </article>
    </div>
  </div>
</template>