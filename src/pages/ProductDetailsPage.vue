<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductStore } from '@/stores/productStore'
import { useCartStore } from '@/stores/cartStore'
import { useWishlistStore } from '@/stores/wishlistStore'
import { useAuthStore } from '@/stores/authStore'
import { StarIcon } from '@heroicons/vue/20/solid'
import RecentlyViewed from '@/components/common/RecentlyViewed.vue'
import { HeartIcon as HeartIconOutline } from '@heroicons/vue/24/outline'
import { HeartIcon as HeartIconSolid } from '@heroicons/vue/24/solid'
import { 
  ShoppingBagIcon, 
  CheckBadgeIcon,
  ChevronLeftIcon
} from '@heroicons/vue/24/outline'

const route = useRoute()
const router = useRouter()
const productStore = useProductStore()
const cartStore = useCartStore()
const wishlistStore = useWishlistStore()
const authStore = useAuthStore()

const product = ref(null)
const loading = computed(() => productStore.loading)
const error = computed(() => productStore.error)

const qty = ref(1)
const id = computed(() => route.params.id)

async function load() {
  productStore.error = null
  const p = await productStore.loadProductById(id.value)
  product.value = p
}

function addToCart() {
  if (!product.value) return
  if (!authStore.isLoggedIn) {
    router.push({ name: 'login', query: { redirect: route.fullPath } })
    return
  }
  cartStore.addToCart(product.value.id, qty.value)
}

function toggleWishlist() {
  if (!product.value) return
  if (!authStore.isLoggedIn) {
    router.push({ name: 'login', query: { redirect: route.fullPath } })
    return
  }
  wishlistStore.toggle(product.value.id)
}

onMounted(() => {
  load().catch(() => {})
})
</script>

<template>
  <div class="mx-auto max-w-7xl space-y-12 pb-20">
    <!-- Breadcrumb / Back Link -->
    <nav class="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400">
       <RouterLink to="/products" class="hover:text-primary transition-colors flex items-center gap-1">
         <ChevronLeftIcon class="h-3 w-3" />
         Catalog Index
       </RouterLink>
       <span>/</span>
       <span class="text-slate-900 dark:text-white">{{ product?.title || 'Loading...' }}</span>
    </nav>

    <div class="grid gap-12 lg:grid-cols-2">
      <!-- Image Gallery -->
      <div class="space-y-6">
        <div v-if="loading" class="aspect-square animate-pulse rounded-2xl bg-slate-50 dark:bg-slate-900" />
        <div v-else-if="product" class="premium-card overflow-hidden bg-slate-50 dark:bg-slate-900 aspect-square flex items-center justify-center p-12">
          <img :src="product.images[0]" class="h-full w-full object-contain transition-transform duration-700 hover:scale-110" />
        </div>
        <div v-if="product" class="flex gap-4 overflow-x-auto pb-2">
          <button
            v-for="(img, idx) in product.images"
            :key="img"
            class="h-20 w-20 shrink-0 rounded-lg border-2 transition-all p-1 bg-white dark:bg-slate-900"
            :class="product.images[0] === img ? 'border-primary shadow-premium' : 'border-transparent opacity-60 hover:opacity-100'"
            @click="() => (product.images[0] = img)"
          >
            <img :src="img" class="h-full w-full object-contain" />
          </button>
        </div>
      </div>

      <!-- Product Details -->
      <div v-if="product" class="space-y-10">
        <div class="space-y-4">
          <div class="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary bg-primary/5 px-3 py-1 rounded-full border border-primary/10">
            {{ product.brand }} Collection
          </div>
          <h1 class="text-4xl font-black tracking-tight text-slate-900 dark:text-white uppercase leading-tight">{{ product.title }}</h1>
          
          <div class="flex items-center gap-6">
             <div class="flex items-center gap-1 text-amber-500">
               <StarIcon v-for="n in 5" :key="n" class="h-4 w-4" :class="n <= Math.round(product.rating) ? 'fill-current' : 'text-slate-200 dark:text-slate-800'" />
               <span class="ml-2 text-xs font-bold text-slate-400">({{ product.rating }} Rating)</span>
             </div>
             <div class="h-4 w-px bg-slate-100 dark:bg-slate-800"></div>
             <div class="text-[10px] font-black uppercase tracking-widest text-slate-400">REF_{{ product.id }}</div>
          </div>
        </div>

        <div class="space-y-1">
          <div class="flex items-baseline gap-4">
            <div class="text-4xl font-black text-slate-900 dark:text-white font-data">
              ${{ (product.discountPrice ?? product.price).toFixed(2) }}
            </div>
            <div v-if="product.discountPrice" class="text-lg text-slate-300 line-through font-data">
              ${{ product.price.toFixed(2) }}
            </div>
          </div>
          <p v-if="product.discountPrice" class="text-[10px] font-black uppercase tracking-widest text-emerald-600">
            Exclusive Saving Applied: {{ Math.round(((product.price - product.discountPrice) / product.price) * 100) }}% Off
          </p>
        </div>

        <div class="space-y-6">
          <div class="flex items-center gap-4">
             <div class="flex items-center border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden h-12">
                <button @click="qty = Math.max(1, qty - 1)" class="px-5 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors text-slate-400">-</button>
                <div class="w-12 text-center font-black text-sm text-slate-900 dark:text-white border-x border-slate-100 dark:border-slate-800 flex items-center justify-center">{{ qty }}</div>
                <button @click="qty++" class="px-5 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors text-slate-400">+</button>
             </div>
             <button
               @click="addToCart"
               :disabled="product.stock <= 0"
               class="flex-1 h-12 flex items-center justify-center gap-3 rounded-lg bg-slate-900 text-white dark:bg-primary font-black text-xs uppercase tracking-widest hover:opacity-90 transition-all shadow-premium"
             >
               <ShoppingBagIcon class="h-4 w-4" />
               Purchase Now
             </button>
             <button @click="toggleWishlist" class="h-12 w-12 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all">
                <HeartIconSolid v-if="product && wishlistStore.isWished(product.id)" class="h-5 w-5 text-red-500" />
                <HeartIconOutline v-else class="h-5 w-5 text-slate-400" />
             </button>
          </div>
          
          <div class="flex items-center gap-8 py-6 border-y border-slate-100 dark:border-slate-800">
             <div v-for="feat in [
               { label: 'Priority Dispatch', sub: 'Next Day', icon: CheckBadgeIcon },
               { label: 'Verified Authentic', sub: 'Original Gear', icon: CheckBadgeIcon }
             ]" :key="feat.label" class="flex items-center gap-3">
                <component :is="feat.icon" class="h-5 w-5 text-emerald-500" />
                <div>
                   <div class="text-[10px] font-black uppercase tracking-widest text-slate-900 dark:text-white">{{ feat.label }}</div>
                   <div class="text-[9px] font-medium text-slate-400">{{ feat.sub }}</div>
                </div>
             </div>
          </div>
        </div>

        <!-- Details Accordion-like structure -->
        <div class="space-y-6">
           <div class="space-y-3">
              <h3 class="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white">Product Summary</h3>
              <p class="text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">{{ product.description }}</p>
           </div>
           
           <div class="space-y-4 pt-4">
              <h3 class="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white">Specifications</h3>
              <div class="grid gap-3 sm:grid-cols-2">
                 <div v-for="s in product.specifications" :key="s.label" class="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800">
                    <span class="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{{ s.label }}</span>
                    <span class="text-[11px] font-black text-slate-700 dark:text-slate-200">{{ s.value }}</span>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>

    <!-- Related Products -->
    <section v-if="product?.relatedIds?.length" class="space-y-8 pt-12 border-t border-slate-100 dark:border-slate-800">
       <h2 class="text-xl font-black uppercase tracking-tight text-slate-900 dark:text-white">You May Also Consider</h2>
       <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <RouterLink
            v-for="rid in product.relatedIds"
            :key="rid"
            :to="`/products/${rid}`"
            class="premium-card group p-2 pb-6 hover:-translate-y-1 transition-all"
          >
            <div class="aspect-square bg-slate-50 dark:bg-slate-900 rounded-lg mb-4 flex items-center justify-center p-6">
               <img :src="productStore.products.find(p => p.id === rid)?.images?.[0]" class="h-full w-full object-contain group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div class="px-4 space-y-1">
               <div class="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{{ productStore.products.find(p => p.id === rid)?.brand }}</div>
               <div class="text-xs font-black text-slate-900 dark:text-white truncate">{{ productStore.products.find(p => p.id === rid)?.title }}</div>
               <div class="text-sm font-black text-primary font-data pt-2">${{ productStore.products.find(p => p.id === rid)?.price.toFixed(2) }}</div>
            </div>
          </RouterLink>
       </div>
    </section>

    <RecentlyViewed />
  </div>
</template>
