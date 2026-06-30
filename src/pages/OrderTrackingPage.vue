<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { fetchOrderTracking } from '@/services/orderService'
import { TruckIcon, MapPinIcon, ArchiveBoxIcon, ClockIcon, ChevronRightIcon, ShoppingBagIcon } from '@heroicons/vue/24/outline'

const route = useRoute()

const orderId = ref((route.query.id || '').toString())
const trackingData = ref(null)
const loading = ref(false)
const error = ref(null)

const statusSteps = computed(() => {
  const history = trackingData.value?.trackingHistory || []
  const unique = []
  const seen = new Set()
  for (const e of history) {
    if (!seen.has(e.status)) {
      seen.add(e.status)
      unique.push(e.status)
    }
  }
  if (unique.length === 0) return ['order_placed']
  const order = ['order_placed', 'processing', 'shipped', 'in_transit', 'delivered', 'completed']
  return unique.sort((a, b) => order.indexOf(a) - order.indexOf(b))
})

const currentStatusIndex = computed(() => {
  if (!trackingData.value) return -1
  return statusSteps.value.findIndex((k) => k === trackingData.value.status)
})

const statusText = computed(() => {
  if (!trackingData.value) return ''
  const map = {
    order_placed: 'Order Placed', processing: 'Processing', shipped: 'Shipped',
    in_transit: 'In Transit', delivered: 'Delivered', completed: 'Completed',
  }
  return map[trackingData.value.status] || 'Unknown'
})

const stepMeta = (key) => {
  const map = {
    order_placed: { label: 'Order Placed', icon: '📝' },
    processing: { label: 'Processing', icon: '⚙️' },
    shipped: { label: 'Shipped', icon: '🚚' },
    in_transit: { label: 'In Transit', icon: '📍' },
    delivered: { label: 'Delivered', icon: '✅' },
    completed: { label: 'Completed', icon: '✅' },
  }
  return map[key] || { label: key, icon: '📦' }
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleString()
}

function handleImageError(event) {
  event.target.src = 'https://via.placeholder.com/100'
}

async function trackOrder() {
  if (!orderId.value.trim()) {
    error.value = 'Please enter an order ID'
    return
  }
  loading.value = true
  error.value = null
  try {
    const data = await fetchOrderTracking(orderId.value)
    trackingData.value = data
  } catch (e) {
    trackingData.value = null
    error.value = 'Order not found. Please check your order ID and try again.'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  if (orderId.value) trackOrder()
})
</script>

<template>
  <div class="space-y-10 pb-20">
    <!-- Page Header -->
    <div class="border-b border-slate-100 dark:border-slate-800 pb-6">
      <div class="flex items-center gap-4">
        <div class="h-12 w-12 rounded-xl bg-sky-100 dark:bg-sky-900/30 flex items-center justify-center">
          <TruckIcon class="h-6 w-6 text-sky-500" />
        </div>
        <div class="space-y-1">
          <h1 class="text-2xl font-black tracking-tight text-slate-900 dark:text-white uppercase">Order Tracking</h1>
          <p class="text-sm font-medium text-slate-500">Track your order status in real-time</p>
        </div>
      </div>
    </div>

    <!-- Search Form -->
    <div class="premium-card p-6">
      <div class="flex gap-3">
        <input
          v-model="orderId"
          type="text"
          placeholder="Enter your order ID (e.g., ORD-6A3E815FC8946)"
          class="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-bold outline-none transition focus:border-primary/40 focus:bg-white dark:border-slate-800 dark:bg-slate-900"
          @keyup.enter="trackOrder"
        />
        <button @click="trackOrder" :disabled="loading" class="rounded-lg bg-slate-900 dark:bg-primary px-6 py-3 text-[10px] font-black uppercase tracking-widest text-white hover:bg-slate-800 disabled:opacity-50 transition-all">
          {{ loading ? 'Tracking...' : 'Track Order' }}
        </button>
      </div>
      <p v-if="error" class="mt-3 text-xs font-bold text-rose-500 uppercase tracking-widest">{{ error }}</p>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="flex items-center justify-center py-16">
      <div class="text-center space-y-4">
        <div class="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto"></div>
        <p class="text-xs font-bold text-slate-500 uppercase tracking-widest">Tracking your order...</p>
      </div>
    </div>

    <!-- Tracking Results -->
    <div v-else-if="trackingData" class="space-y-6">
      <!-- Order Summary Card -->
      <div class="premium-card p-6">
        <div class="flex items-start justify-between gap-4 mb-6">
          <div class="space-y-1">
            <h2 class="text-lg font-black text-slate-900 dark:text-white font-mono">{{ trackingData.orderNumber }}</h2>
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border bg-sky-100 text-sky-700 border-sky-200 dark:bg-sky-900/30 dark:text-sky-400 dark:border-sky-800">
              <span class="h-1.5 w-1.5 rounded-full bg-current"></span>
              {{ statusText }}
            </span>
          </div>
          <div class="text-right">
            <div class="text-[9px] font-black uppercase tracking-widest text-slate-400">Est. Delivery</div>
            <div class="text-sm font-black text-slate-900 dark:text-white">{{ trackingData.estimatedDelivery }}</div>
          </div>
        </div>

        <!-- Progress Steps -->
        <div class="mb-6">
          <div class="relative">
            <div class="absolute top-4 left-0 right-0 h-0.5 bg-slate-200 dark:bg-slate-700"></div>
            <div class="relative flex justify-between">
              <div v-for="(stepKey, index) in statusSteps" :key="stepKey" class="flex flex-col items-center">
                <div
                  :class="index === currentStatusIndex ? 'bg-primary' : (index < currentStatusIndex ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-700')"
                  class="relative z-10 flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold text-white transition-colors shadow-sm"
                >
                  {{ stepMeta(stepKey).icon }}
                </div>
                <div
                  :class="index === currentStatusIndex ? 'text-primary' : (index < currentStatusIndex ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-500')"
                  class="mt-2 text-[10px] font-bold uppercase tracking-widest"
                >
                  {{ stepMeta(stepKey).label }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Current Location -->
        <div class="rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 p-4">
          <div class="flex items-center gap-3">
            <div class="h-10 w-10 rounded-lg bg-sky-100 dark:bg-sky-900/30 flex items-center justify-center">
              <MapPinIcon class="h-5 w-5 text-sky-500" />
            </div>
            <div>
              <div class="text-[9px] font-black uppercase tracking-widest text-slate-400">Current Location</div>
              <div class="text-sm font-bold text-slate-900 dark:text-white">{{ trackingData.currentLocation }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Tracking Timeline -->
      <div class="premium-card p-6">
        <h3 class="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white mb-6">Tracking History</h3>
        <div class="space-y-4">
          <div v-for="(event, index) in trackingData.trackingHistory" :key="index" class="flex gap-4">
            <div class="flex flex-col items-center">
              <div :class="event.status === trackingData.status ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-700'" class="flex h-4 w-4 items-center justify-center rounded-full">
                <div v-if="event.status === trackingData.status" class="h-2 w-2 rounded-full bg-white"></div>
              </div>
              <div v-if="index < trackingData.trackingHistory.length - 1" class="w-0.5 flex-1 bg-slate-200 dark:bg-slate-700"></div>
            </div>
            <div class="flex-1 pb-4">
              <div class="flex items-start justify-between">
                <div>
                  <div class="text-xs font-bold text-slate-900 dark:text-white">{{ event.description }}</div>
                  <div class="text-[10px] font-medium text-slate-500">{{ event.location }}</div>
                </div>
                <div class="text-[10px] font-medium text-slate-400">{{ formatDate(event.date) }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Order Details Grid -->
      <div class="grid gap-6 md:grid-cols-2">
        <div class="premium-card p-6">
          <h3 class="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white mb-4">Customer Information</h3>
          <div class="space-y-3">
            <div>
              <div class="text-[9px] font-black uppercase tracking-widest text-slate-400">Name</div>
              <div class="text-xs font-bold text-slate-900 dark:text-white">{{ trackingData.customer.name }}</div>
            </div>
            <div>
              <div class="text-[9px] font-black uppercase tracking-widest text-slate-400">Email</div>
              <div class="text-xs font-bold text-slate-900 dark:text-white">{{ trackingData.customer.email }}</div>
            </div>
            <div v-if="trackingData.customer.phone">
              <div class="text-[9px] font-black uppercase tracking-widest text-slate-400">Phone</div>
              <div class="text-xs font-bold text-slate-900 dark:text-white">{{ trackingData.customer.phone }}</div>
            </div>
          </div>
        </div>

        <div class="premium-card p-6">
          <h3 class="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white mb-4">Shipping Information</h3>
          <div class="space-y-3">
            <div>
              <div class="text-[9px] font-black uppercase tracking-widest text-slate-400">Address</div>
              <div class="text-xs font-bold text-slate-900 dark:text-white">{{ trackingData.shipping.address }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Order Items -->
      <div class="premium-card p-6">
        <h3 class="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white mb-6">Order Items</h3>
        <div class="space-y-3">
          <div v-for="(item, index) in trackingData.items" :key="`${item.name}-${index}`" class="flex items-center gap-4 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 p-4">
            <div class="h-16 w-16 shrink-0 rounded-lg bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-1 overflow-hidden">
              <img :src="item.image || 'https://via.placeholder.com/100'" :alt="item.name" class="h-full w-full object-contain" @error="handleImageError" />
            </div>
            <div class="flex-1 min-w-0">
              <div class="text-xs font-bold text-slate-900 dark:text-white truncate">{{ item.name }}</div>
              <div class="text-[10px] font-medium text-slate-500">Qty: {{ item.quantity }}</div>
            </div>
            <div class="text-xs font-black font-data text-primary">${{ (item.price * item.quantity).toFixed(2) }}</div>
          </div>
        </div>

        <div class="mt-6 border-t border-slate-100 dark:border-slate-800 pt-4 space-y-2">
          <div class="flex items-center justify-between text-xs">
            <span class="font-bold text-slate-500 uppercase tracking-widest">Payment Method</span>
            <span class="font-bold text-slate-900 dark:text-white">{{ trackingData.payment.method }}</span>
          </div>
          <div class="flex items-center justify-between border-t border-slate-50 dark:border-slate-800 pt-3">
            <span class="text-sm font-black uppercase tracking-widest text-slate-900 dark:text-white">Total</span>
            <span class="text-base font-black font-data text-primary">{{ trackingData.payment.currency }} {{ trackingData.payment.total.toFixed(2) }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-else-if="!loading && !error" class="premium-card p-16 text-center">
      <div class="inline-flex items-center justify-center h-20 w-20 rounded-full bg-slate-100 dark:bg-slate-800 mb-6">
        <TruckIcon class="h-10 w-10 text-slate-400" />
      </div>
      <h2 class="text-xl font-black tracking-tight text-slate-900 dark:text-white uppercase">Track Your Order</h2>
      <p class="text-sm font-medium text-slate-500 mt-2 max-w-sm mx-auto">Enter your order ID above to see real-time tracking information and delivery status.</p>
    </div>
  </div>
</template>