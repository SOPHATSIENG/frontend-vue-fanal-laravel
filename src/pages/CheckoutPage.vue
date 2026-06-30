<script setup>
import { computed, reactive, ref, onMounted } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cartStore'
import { fetchProductById } from '@/services/productService'
import { createOrder } from '@/services/orderService'
import { 
  ShieldCheckIcon, 
  CreditCardIcon, 
  TruckIcon,
  ChevronLeftIcon,
  ShoppingBagIcon,
  CheckCircleIcon
} from '@heroicons/vue/24/outline'

const router = useRouter()
const cart = useCartStore()
const placed = ref(false)
const loading = ref(false)
const error = ref(null)
const form = reactive({
  name: '',
  email: '',
  address: '',
  delivery: 'standard',
  payment: 'card',
})

const products = ref([])

async function loadProducts() {
  const productPromises = cart.items.map(async (item) => {
    try {
      const product = await fetchProductById(item.productId)
      return { ...item, product, price: product.sale_price ?? product.price }
    } catch (err) {
      return null
    }
  })
  const results = await Promise.all(productPromises)
  products.value = results.filter(Boolean)
}

onMounted(() => {
  loadProducts()
})

const subtotal = computed(() => products.value.reduce((sum, line) => sum + line.price * line.qty, 0))
const shipping = computed(() => (subtotal.value > 150 || subtotal.value === 0 ? 0 : (form.delivery === 'express' ? 19.99 : 9.99)))
const tax = computed(() => subtotal.value * 0.0825)
const total = computed(() => subtotal.value + shipping.value + tax.value)

async function placeOrder() {
  if (!products.value.length) return
  loading.value = true
  error.value = null
  try {
    const orderData = {
      items: products.value.map(line => ({ product_id: line.product.id, quantity: line.qty })),
      name: form.name,
      email: form.email,
      address: form.address,
      delivery_method: form.delivery,
      payment_method: form.payment,
    }
    await createOrder(orderData)
    await cart.clearAll()
    placed.value = true
  } catch (err) {
    error.value = 'Security verification failed. Please check your credentials.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="mx-auto max-w-6xl space-y-10 pb-20">
    <div class="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-8">
      <div class="space-y-1">
        <h1 class="text-3xl font-black uppercase tracking-tight text-slate-900 dark:text-white">Secure Checkout</h1>
        <p class="text-xs font-medium text-slate-400">Review your acquisition details and finalize transaction.</p>
      </div>
      <RouterLink to="/cart" class="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-primary transition-colors">
         <ChevronLeftIcon class="h-3 w-3" />
         Back to Cart
      </RouterLink>
    </div>

    <!-- Success State -->
    <div v-if="placed" class="premium-card p-12 text-center space-y-6 max-w-2xl mx-auto">
      <div class="mx-auto h-20 w-20 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500">
        <CheckCircleIcon class="h-12 w-12" />
      </div>
      <div class="space-y-2">
        <h2 class="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Transaction Confirmed</h2>
        <p class="text-sm font-medium text-slate-500">Your order has been logged into our ledger. You will receive a notification shortly.</p>
      </div>
      <RouterLink to="/orders" class="inline-block rounded-lg bg-slate-900 px-10 py-4 text-xs font-black uppercase tracking-widest text-white shadow-premium">
        View Order History
      </RouterLink>
    </div>

    <!-- Main Checkout -->
    <div v-else class="grid gap-12 lg:grid-cols-12">
      <!-- Form Area -->
      <div class="lg:col-span-7 space-y-8">
        <!-- Error Alert -->
        <div v-if="error" class="p-4 rounded-lg bg-rose-50 border border-rose-100 text-xs font-bold text-rose-600 uppercase tracking-widest">
           System_Alert: {{ error }}
        </div>

        <section class="premium-card p-8 space-y-10">
          <div class="space-y-8">
            <div class="flex items-center gap-3">
              <div class="h-8 w-8 rounded bg-slate-50 flex items-center justify-center text-slate-400 border border-slate-100">
                <TruckIcon class="h-4.5 w-4.5" />
              </div>
              <h2 class="text-sm font-black uppercase tracking-widest text-slate-900 dark:text-white">Shipping Protocol</h2>
            </div>
            
            <div class="grid gap-6 sm:grid-cols-2">
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest text-slate-400">Recipient Name</label>
                <input v-model="form.name" class="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold outline-none focus:border-primary/40 focus:bg-white" placeholder="Authorized Personnel" />
              </div>
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest text-slate-400">Email Address</label>
                <input v-model="form.email" type="email" class="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold outline-none focus:border-primary/40 focus:bg-white" placeholder="name@domain.com" />
              </div>
              <div class="sm:col-span-2 space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest text-slate-400">Logistics Destination</label>
                <textarea v-model="form.address" rows="3" class="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold outline-none focus:border-primary/40 focus:bg-white" placeholder="Street, City, Zip, Country"></textarea>
              </div>
            </div>
          </div>

          <div class="h-px bg-slate-50 dark:bg-slate-800"></div>

          <div class="space-y-8">
            <div class="flex items-center gap-3">
              <div class="h-8 w-8 rounded bg-slate-50 flex items-center justify-center text-slate-400 border border-slate-100">
                <CreditCardIcon class="h-4.5 w-4.5" />
              </div>
              <h2 class="text-sm font-black uppercase tracking-widest text-slate-900 dark:text-white">Financial Security</h2>
            </div>

            <div class="grid gap-6 sm:grid-cols-2">
              <div class="space-y-2">
                 <label class="text-[10px] font-black uppercase tracking-widest text-slate-400">Priority Tier</label>
                 <select v-model="form.delivery" class="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold outline-none">
                    <option value="standard">Standard Dispatch</option>
                    <option value="express">Express Relay (+$19.99)</option>
                 </select>
              </div>
              <div class="space-y-2">
                 <label class="text-[10px] font-black uppercase tracking-widest text-slate-400">Payment Channel</label>
                 <select v-model="form.payment" class="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold outline-none">
                    <option value="card">Authorized Card</option>
                    <option value="wallet">Digital Key</option>
                    <option value="cod">Physical Escrow (COD)</option>
                 </select>
              </div>
            </div>
          </div>
        </section>
      </div>

      <!-- Summary Sidebar -->
      <aside class="lg:col-span-5 space-y-6">
        <div class="premium-card p-8 space-y-8 sticky top-24">
          <h2 class="text-sm font-black uppercase tracking-widest text-slate-900 dark:text-white pb-4 border-b border-slate-50">Acquisition Summary</h2>
          
          <div v-if="products.length" class="space-y-6 max-h-[300px] overflow-y-auto pr-2">
            <div v-for="line in products" :key="line.productId" class="flex gap-4">
              <div class="h-16 w-16 rounded bg-slate-50 border border-slate-100 p-1 shrink-0 overflow-hidden">
                <img :src="line.product.images[0]" class="h-full w-full object-contain" />
              </div>
              <div class="min-w-0 flex-1 space-y-1">
                <div class="text-[11px] font-black text-slate-900 dark:text-white truncate uppercase">{{ line.product.title }}</div>
                <div class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Qty_{{ line.qty }}</div>
              </div>
              <div class="font-data text-xs font-black text-slate-900 dark:text-white">${{ (line.price * line.qty).toFixed(2) }}</div>
            </div>
          </div>
          <div v-else class="text-xs font-bold text-slate-400 uppercase tracking-widest text-center py-8">Ledger_Empty</div>

          <div class="space-y-3 pt-6 border-t border-slate-100 dark:border-slate-800">
            <div v-for="row in [
              { label: 'Base_Subtotal', val: subtotal },
              { label: 'Logistics_Fee', val: shipping },
              { label: 'Estimated_Tax', val: tax }
            ]" :key="row.label" class="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
              <span>{{ row.label }}</span>
              <span class="font-data text-slate-900 dark:text-white">${{ row.val.toFixed(2) }}</span>
            </div>
            <div class="flex justify-between pt-3 border-t border-slate-50 dark:border-slate-800">
              <span class="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white">Grand_Total</span>
              <span class="font-data text-lg font-black text-primary">${{ total.toFixed(2) }}</span>
            </div>
          </div>

          <button
            @click="placeOrder"
            :disabled="!products.length || loading"
            class="w-full h-14 rounded-lg bg-slate-900 text-white dark:bg-primary font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 shadow-premium hover:opacity-90 disabled:opacity-30 transition-all"
          >
             <ShieldCheckIcon v-if="!loading" class="h-5 w-5" />
             <span v-if="loading" class="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></span>
             {{ loading ? 'Securing_Transaction...' : 'Authorize_Purchase' }}
          </button>
          
          <div class="flex items-center justify-center gap-2 text-[9px] font-black uppercase tracking-widest text-slate-400">
             <ShieldCheckIcon class="h-3 w-3" />
             End-to-End Encrypted Secure Gateway
          </div>
        </div>
      </aside>
    </div>
  </div>
</template>
