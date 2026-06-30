<script setup>
import { ref, onMounted, computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useCategoryStore } from '@/stores/categoryStore'
import { useProductStore } from '@/stores/productStore'

const route = useRoute()
const categoryStore = useCategoryStore()
const productStore = useProductStore()

const category = ref(null)
const loading = ref(true)
const error = ref(null)

onMounted(async () => {
  try {
    category.value = await categoryStore.loadCategoryById(route.params.id)
    await productStore.loadProducts({ categoryId: route.params.id, pageSize: 15 })
  } catch (err) {
    error.value = 'Failed to load category. Please try again.'
    console.error('Error fetching category:', err)
  } finally {
    loading.value = false
  }
})

const categoryProducts = computed(() =>
  productStore.products.filter((product) => String(product.categoryId) === String(route.params.id)),
)
</script>

<template>
  <div v-if="loading" class="flex items-center justify-center py-12">
    <div class="text-center">
      <div class="mb-4 h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
      <p class="text-sm text-slate-600 dark:text-slate-300">Loading category...</p>
    </div>
  </div>

  <div v-else-if="error" class="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-800 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-200">
    <p>{{ error }}</p>
    <RouterLink to="/categories" class="mt-3 inline-block text-sm font-semibold text-primary hover:underline">
      Back to categories
    </RouterLink>
  </div>

  <div v-else-if="category" class="space-y-6">
    <section
      class="overflow-hidden rounded-2xl border border-slate-200 bg-white/80 shadow-sm dark:border-slate-800 dark:bg-slate-950/40"
    >
      <div class="grid gap-0 lg:grid-cols-[1fr_360px]">
        <div class="p-6 sm:p-8">
          <RouterLink to="/categories" class="text-sm font-semibold text-primary hover:underline">
            Categories
          </RouterLink>
          <h1 class="mt-3 text-2xl font-bold tracking-tight">{{ category.name }}</h1>
          <p class="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
            {{ category.description }}
          </p>
          <div class="mt-4 text-sm font-semibold text-slate-700 dark:text-slate-200">
            {{ categoryProducts.length }} product(s)
          </div>
        </div>
        <img :src="category.image || 'https://via.placeholder.com/400'" :alt="category.name" class="h-56 w-full object-cover lg:h-full" />
      </div>
    </section>

    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <RouterLink
        v-for="product in categoryProducts"
        :key="product.id"
        :to="`/products/${product.id}`"
        class="overflow-hidden rounded-2xl border border-slate-200 bg-white/80 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft dark:border-slate-800 dark:bg-slate-950/40"
      >
        <img :src="product.images[0] || 'https://via.placeholder.com/400'" :alt="product.title" class="h-44 w-full object-cover" />
        <div class="p-4">
          <h2 class="truncate text-sm font-semibold">{{ product.title }}</h2>
          <div class="mt-2 flex items-center justify-between gap-3 text-sm">
            <span class="font-bold text-primary">${{ product.discountPrice ?? product.price }}</span>
            <span class="text-xs text-slate-500">Rating {{ product.rating }}</span>
          </div>
        </div>
      </RouterLink>
    </div>
  </div>

  <div v-else class="rounded-2xl border border-slate-200 bg-white/80 p-6 dark:border-slate-800 dark:bg-slate-950/40">
    <h1 class="text-xl font-bold">Category not found</h1>
    <RouterLink to="/categories" class="mt-3 inline-block text-sm font-semibold text-primary hover:underline">
      Back to categories
    </RouterLink>
  </div>
</template>
