<script setup>
import { ref, onMounted, computed } from 'vue'
import { useProductStore } from '@/stores/productStore'
import { RouterLink } from 'vue-router'
import RecentlyViewed from '@/components/common/RecentlyViewed.vue'
import { 
  ArrowRightIcon, 
  SparklesIcon, 
  FireIcon,
  ShoppingBagIcon,
  ClockIcon,
  ChartBarIcon,
  CheckBadgeIcon,
  BoltIcon,
  TagIcon,
  StarIcon
} from '@heroicons/vue/24/outline'

const productStore = useProductStore()

const featured = ref([])
const bestSellers = ref([])
const newArrivals = ref([])
const limitedOffers = ref([])

async function load() {
  const res = await productStore.loadProducts({ page: 1, pageSize: 50, sortBy: 'popularity' })
  const all = productStore.products

  // Featured: top 3 by popularity
  featured.value = [...all].sort((a, b) => b.popularity - a.popularity).slice(0, 3)

  // Best Sellers: top 6 by popularity (highest selling products)
  bestSellers.value = [...all]
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 6)

  // New Arrivals: newest first by createdAt
  newArrivals.value = [...all]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 6)

  // Limited Offers: products WITH discounts, sorted by biggest savings (price - discountPrice)
  limitedOffers.value = [...all]
    .filter(p => p.discountPrice != null && p.discountPrice < p.price)
    .sort((a, b) => {
      const savingsA = a.price - a.discountPrice
      const savingsB = b.price - b.discountPrice
      return savingsB - savingsA
    })
    .slice(0, 6)
}

onMounted(() => {
  load().catch(() => {})
})
</script>

<template>
  <div class="space-y-20 pb-20">
    <!-- Hero: Premium Enterprise Asymmetric -->
    <section class="relative pt-12 lg:pt-20">
      <div class="grid gap-12 lg:grid-cols-12 lg:items-center">
        <div class="lg:col-span-7 space-y-8">
          <div class="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-primary/5 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-primary">
            <SparklesIcon class="h-4 w-4" />
            New Season Collection Available Now
          </div>
          <h1 class="text-5xl font-black tracking-tight text-slate-900 dark:text-white sm:text-6xl xl:text-7xl leading-[1.1]">
            Elite Technology <br /> 
            <span class="text-primary">& Essentials.</span>
          </h1>
          <p class="max-w-xl text-lg font-medium leading-relaxed text-slate-500 dark:text-slate-400">
            Discover a curated selection of premium electronics and lifestyle gear, designed for those who demand excellence in every detail.
          </p>
          <div class="flex flex-wrap gap-4 pt-4">
            <RouterLink
              to="/products"
              class="flex items-center gap-2 rounded-lg bg-primary px-8 py-4 text-sm font-bold text-white shadow-premium hover:bg-primary/90 hover:-translate-y-0.5 transition-all"
            >
              Shop Collection
              <ArrowRightIcon class="h-4 w-4" />
            </RouterLink>
            <RouterLink
              to="/categories"
              class="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-8 py-4 text-sm font-bold text-slate-900 hover:bg-slate-50 dark:bg-slate-900 dark:text-white dark:border-slate-800 transition-all"
            >
              View Categories
            </RouterLink>
          </div>
          
          <!-- Trust Badges -->
          <div class="flex flex-wrap gap-8 pt-8 border-t border-slate-100 dark:border-slate-800">
            <div v-for="badge in [
              { label: 'Fast Shipping', sub: '1-2 Business Days' },
              { label: 'Secure Payment', sub: 'SSL Encrypted' }
            ]" :key="badge.label" class="flex items-center gap-3">
              <CheckBadgeIcon class="h-5 w-5 text-emerald-500" />
              <div>
                <div class="text-xs font-bold text-slate-900 dark:text-white">{{ badge.label }}</div>
                <div class="text-[11px] font-medium text-slate-500">{{ badge.sub }}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Premium Image Composition -->
        <div class="lg:col-span-5 relative">
          <div class="aspect-[4/5] rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 overflow-hidden shadow-premium">
             <img src="https://images.unsplash.com/photo-1756487564693-5d5f4c196fd5?crop=entropy&cs=srgb&fm=jpg&q=85" class="h-full w-full object-cover scale-110" />
          </div>
          <div class="absolute -bottom-6 -left-6 premium-card p-6 w-48 hidden sm:block">
             <div class="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Featured Item</div>
             <div class="text-sm font-black text-slate-900 dark:text-white leading-tight">Next-Gen Wireless Headphones</div>
             <div class="mt-3 text-primary font-bold text-sm">$299.00</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Products: Pristine Grid -->
    <section class="space-y-10">
      <div class="flex items-end justify-between border-b border-slate-100 dark:border-slate-800 pb-6">
        <div class="space-y-1">
          <h2 class="text-2xl font-black tracking-tight text-slate-900 dark:text-white uppercase">Featured Selections</h2>
          <p class="text-sm font-medium text-slate-500">Hand-picked premium essentials for your workspace.</p>
        </div>
        <RouterLink to="/products" class="text-xs font-bold text-primary hover:underline">View All Products</RouterLink>
      </div>

      <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <RouterLink
          v-for="p in featured"
          :key="p.id"
          :to="`/products/${p.id}`"
          class="premium-card group p-2 pb-6 hover:-translate-y-1 transition-all"
        >
          <div class="aspect-square overflow-hidden bg-slate-50 dark:bg-slate-900 rounded-md mb-6 relative">
             <img :src="p.images[0]" loading="lazy" class="h-full w-full object-contain p-8 group-hover:scale-105 transition-transform duration-500" />
             <div class="absolute top-4 left-4 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border border-white/20">
               Premium
             </div>
          </div>
          <div class="px-4 space-y-1">
            <div class="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{{ p.brand }}</div>
            <div class="text-base font-black text-slate-900 dark:text-white truncate">{{ p.title }}</div>
            <div class="flex items-center justify-between pt-2">
              <div class="text-lg font-black text-primary">${{ (p.discountPrice ?? p.price).toFixed(2) }}</div>
              <div class="flex items-center gap-1 text-xs font-bold text-amber-500">
                <SparklesIcon class="h-3.5 w-3.5 fill-current" />
                {{ p.rating }}
              </div>
            </div>
          </div>
        </RouterLink>
      </div>
    </section>

    <!-- Best Sellers: Top Selling Products -->
    <section class="space-y-10">
      <div class="flex items-end justify-between border-b border-slate-100 dark:border-slate-800 pb-6">
        <div class="flex items-center gap-4">
          <div class="h-10 w-10 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
            <FireIcon class="h-5 w-5 text-orange-500" />
          </div>
          <div class="space-y-0.5">
            <h2 class="text-2xl font-black tracking-tight text-slate-900 dark:text-white uppercase">Best Sellers</h2>
            <p class="text-sm font-medium text-slate-500">Our most popular products, loved by customers worldwide.</p>
          </div>
        </div>
        <RouterLink to="/products?sort=popularity" class="text-xs font-bold text-primary hover:underline flex items-center gap-1">
          Shop All
          <ArrowRightIcon class="h-3 w-3" />
        </RouterLink>
      </div>

      <!-- Best Sellers Grid -->
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
        <RouterLink
          v-for="(p, index) in bestSellers"
          :key="p.id"
          :to="`/products/${p.id}`"
          class="premium-card group flex gap-4 p-3 hover:-translate-y-0.5 transition-all"
        >
          <div class="h-24 w-24 shrink-0 rounded-lg bg-slate-50 dark:bg-slate-900 p-3 overflow-hidden border border-slate-100 dark:border-slate-800">
            <img :src="p.images[0]" class="h-full w-full object-contain group-hover:scale-110 transition-transform duration-300" />
          </div>
          <div class="min-w-0 flex-1 flex flex-col justify-between py-1">
            <div>
              <div class="flex items-center gap-2">
                <span class="text-[10px] font-bold text-slate-500 uppercase tracking-widest">#{{ index + 1 }}</span>
                <span class="text-[10px] font-bold text-orange-500 uppercase tracking-widest">Best Seller</span>
              </div>
              <div class="truncate text-sm font-black text-slate-900 dark:text-white mt-0.5">{{ p.title }}</div>
              <div class="text-[11px] font-medium text-slate-500">{{ p.brand }}</div>
            </div>
            <div class="flex items-center justify-between">
              <div class="text-base font-black text-primary">
                ${{ (p.discountPrice ?? p.price).toFixed(2) }}
              </div>
              <div class="flex items-center gap-1 text-[11px] font-bold text-amber-500">
                <StarIcon class="h-3 w-3 fill-current" />
                {{ p.rating }}
              </div>
            </div>
          </div>
        </RouterLink>
      </div>
    </section>

    <!-- Limited Offers: Best Deals Section -->
    <section class="space-y-10">
      <div class="flex items-end justify-between border-b border-slate-100 dark:border-slate-800 pb-6">
        <div class="flex items-center gap-4">
          <div class="h-10 w-10 rounded-lg bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center">
            <TagIcon class="h-5 w-5 text-rose-500" />
          </div>
          <div class="space-y-0.5">
            <h2 class="text-2xl font-black tracking-tight text-slate-900 dark:text-white uppercase">Limited Offers</h2>
            <p class="text-sm font-medium text-slate-500">Exclusive discounts on premium products — while stock lasts.</p>
          </div>
        </div>
        <RouterLink to="/products?sale=1" class="text-xs font-bold text-primary hover:underline flex items-center gap-1">
          View All Deals
          <ArrowRightIcon class="h-3 w-3" />
        </RouterLink>
      </div>

      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <RouterLink
          v-for="(p, index) in limitedOffers"
          :key="p.id"
          :to="`/products/${p.id}`"
          class="premium-card group p-3 hover:-translate-y-0.5 transition-all relative overflow-hidden"
        >
          <!-- Discount badge -->
          <div class="absolute top-3 right-3 z-10 rounded-full bg-rose-500 px-3 py-1 text-[9px] font-black uppercase tracking-wider text-white shadow-lg">
            -{{ Math.round((1 - p.discountPrice / p.price) * 100) }}%
          </div>

          <div class="flex gap-4">
            <div class="h-24 w-24 shrink-0 rounded-lg bg-slate-50 dark:bg-slate-900 p-3 overflow-hidden border border-slate-100 dark:border-slate-800">
              <img :src="p.images[0]" class="h-full w-full object-contain group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div class="min-w-0 flex-1 flex flex-col justify-between py-1">
              <div>
                <div class="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{{ p.brand }}</div>
                <div class="truncate text-sm font-black text-slate-900 dark:text-white mt-0.5">{{ p.title }}</div>
              </div>
              <div>
                <div class="flex items-baseline gap-2">
                  <div class="text-base font-black text-rose-500">${{ p.discountPrice.toFixed(2) }}</div>
                  <div class="text-[11px] text-slate-400 line-through">${{ p.price.toFixed(2) }}</div>
                </div>
                <div class="text-[10px] font-bold text-emerald-600 mt-0.5">
                  Save ${{ (p.price - p.discountPrice).toFixed(2) }}
                </div>
              </div>
            </div>
          </div>
        </RouterLink>
      </div>

      <!-- Empty state if no limited offers -->
      <div v-if="limitedOffers.length === 0" class="text-center py-16">
        <div class="inline-flex items-center justify-center h-16 w-16 rounded-full bg-slate-100 dark:bg-slate-800 mb-4">
          <TagIcon class="h-8 w-8 text-slate-400" />
        </div>
        <h3 class="text-lg font-black text-slate-900 dark:text-white">No Limited Offers Right Now</h3>
        <p class="text-sm text-slate-500 mt-1">Check back soon for new deals and discounts.</p>
      </div>
    </section>

    <!-- Best Sellers & New Arrivals: Elegant Lists (kept for backward compatibility) -->
    <section class="grid gap-16 lg:grid-cols-2">
      <!-- Best Sellers List -->
      <div class="space-y-8">
        <div class="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <FireIcon class="h-6 w-6 text-orange-500" />
          <h2 class="text-xl font-black tracking-tight text-slate-900 dark:text-white uppercase">Most Popular</h2>
        </div>
        <div class="space-y-4">
          <RouterLink
            v-for="p in bestSellers"
            :key="'list-' + p.id"
            :to="`/products/${p.id}`"
            class="flex items-center gap-6 p-4 rounded-xl hover:bg-white dark:hover:bg-slate-900 hover:shadow-premium transition-all group"
          >
            <div class="h-16 w-16 shrink-0 rounded-lg bg-slate-50 dark:bg-slate-800 p-2 overflow-hidden border border-slate-100 dark:border-slate-800">
              <img :src="p.images[0]" class="h-full w-full object-contain group-hover:scale-110 transition-transform" />
            </div>
            <div class="min-w-0 flex-1 space-y-0.5">
              <div class="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{{ p.brand }}</div>
              <div class="truncate text-sm font-black text-slate-900 dark:text-white">{{ p.title }}</div>
              <div class="text-xs font-medium text-slate-500">Rating: {{ p.rating }} / 5.0</div>
            </div>
            <div class="text-base font-black text-slate-900 dark:text-white">
              ${{ (p.discountPrice ?? p.price).toFixed(2) }}
            </div>
          </RouterLink>
        </div>
      </div>

      <!-- New Arrivals -->
      <div class="space-y-8">
        <div class="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <ClockIcon class="h-6 w-6 text-blue-500" />
          <h2 class="text-xl font-black tracking-tight text-slate-900 dark:text-white uppercase">New Arrivals</h2>
        </div>
        <div class="space-y-4">
          <RouterLink
            v-for="p in newArrivals"
            :key="p.id"
            :to="`/products/${p.id}`"
            class="flex items-center gap-6 p-4 rounded-xl hover:bg-white dark:hover:bg-slate-900 hover:shadow-premium transition-all group"
          >
            <div class="h-16 w-16 shrink-0 rounded-lg bg-slate-50 dark:bg-slate-800 p-2 overflow-hidden border border-slate-100 dark:border-slate-800">
              <img :src="p.images[0]" class="h-full w-full object-contain group-hover:scale-110 transition-transform" />
            </div>
            <div class="min-w-0 flex-1 space-y-0.5">
              <div class="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{{ p.brand }}</div>
              <div class="truncate text-sm font-black text-slate-900 dark:text-white">{{ p.title }}</div>
              <div class="text-xs font-bold text-emerald-600 uppercase tracking-wider">Just In</div>
            </div>
            <div class="text-base font-black text-slate-900 dark:text-white">
              ${{ (p.discountPrice ?? p.price).toFixed(2) }}
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Limited Offers: Flash Sale Banner -->
    <section v-if="limitedOffers.length > 0" class="rounded-2xl bg-slate-900 p-8 sm:p-12 text-white overflow-hidden relative group">
      <!-- Background Orb Decoration -->
      <div class="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-rose-500/20 blur-[100px] transition-all group-hover:bg-rose-500/30"></div>
      
      <div class="relative z-10 grid gap-12 lg:grid-cols-12 lg:items-center">
        <div class="lg:col-span-4 space-y-6 text-center lg:text-left">
          <div class="inline-block rounded-full bg-rose-500 px-4 py-1 text-[10px] font-black uppercase tracking-widest">Limited Time</div>
          <h2 class="text-4xl font-black tracking-tighter uppercase leading-none">Flash <br /> Sale</h2>
          <p class="text-slate-400 text-sm font-medium">Exclusive discounts on top-tier devices. Grab them while they last.</p>
          <div class="flex justify-center lg:justify-start gap-4 text-center">
            <div v-for="unit in ['02', '15', '30']" :key="unit" class="space-y-1">
              <div class="font-data text-3xl font-black leading-none">{{ unit }}</div>
              <div class="text-[9px] font-bold text-slate-500 uppercase tracking-widest">{{ ['Hr', 'Min', 'Sec'][['02', '15', '30'].indexOf(unit)] }}</div>
            </div>
          </div>
        </div>
        <div class="lg:col-span-8">
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <RouterLink
              v-for="p in limitedOffers.slice(0, 3)"
              :key="'flash-' + p.id"
              :to="`/products/${p.id}`"
              class="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-all group/item"
            >
              <div class="aspect-square bg-white/5 rounded-lg mb-4 p-4 overflow-hidden border border-white/5 relative">
                <img :src="p.images[0]" class="h-full w-full object-contain group-hover/item:scale-110 transition-transform duration-500" />
                <div class="absolute top-1 right-1 rounded-full bg-rose-500 px-2 py-0.5 text-[8px] font-black uppercase tracking-wider">
                  -{{ Math.round((1 - p.discountPrice / p.price) * 100) }}%
                </div>
              </div>
              <div class="truncate text-xs font-bold text-slate-300 mb-2">{{ p.title }}</div>
              <div class="flex items-baseline gap-2">
                <div class="text-base font-black text-rose-400">${{ p.discountPrice.toFixed(2) }}</div>
                <div class="text-[10px] text-slate-500 line-through">${{ p.price.toFixed(2) }}</div>
              </div>
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <section>
      <RecentlyViewed />
    </section>
  </div>
</template>