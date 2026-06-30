<script setup>
import { ref, onMounted, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useCategoryStore } from '@/stores/categoryStore'
import { useProductStore } from '@/stores/productStore'

const categoryStore = useCategoryStore()
const productStore = useProductStore()

const loading = ref(true)
const error = ref(null)

onMounted(async () => {
  try {
    await categoryStore.loadCategories()
    await productStore.loadProducts({ page: 1, pageSize: 100 })
  } catch (err) {
    error.value = 'Failed to load categories. Please try again.'
    console.error('Error fetching categories:', err)
  } finally {
    loading.value = false
  }
})

const enriched = computed(() =>
  categoryStore.categories.map((category) => ({
    ...category,
    count: productStore.products.filter((product) => product.categoryId === category.id).length,
  })),
)
</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 class="text-2xl font-bold tracking-tight">Categories</h1>
        <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Browse curated departments from our catalog.
        </p>
      </div>
      <RouterLink to="/products" class="text-sm font-semibold text-primary hover:underline">
        View all products
      </RouterLink>
    </div>

    <div v-if="loading" class="flex items-center justify-center py-12">
      <div class="text-center">
        <div class="mb-4 h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
        <p class="text-sm text-slate-600 dark:text-slate-300">Loading categories...</p>
      </div>
    </div>

    <div v-else-if="error" class="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-800 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-200">
      <p>{{ error }}</p>
    </div>

    <div v-else class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <RouterLink
        v-for="category in enriched"
        :key="category.id"
        :to="`/category/${category.id}`"
        class="group overflow-hidden rounded-2xl border border-slate-200 bg-white/80 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft dark:border-slate-800 dark:bg-slate-950/40"
      >
        <div class="h-44 overflow-hidden bg-slate-100 dark:bg-slate-900">
          <img
            :src="category.image || 'https://via.placeholder.com/400'"
            :alt="category.name"
            loading="lazy"
            class="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </div>
        <div class="p-4">
          <div class="flex items-center justify-between gap-3">
            <h2 class="text-base font-bold">{{ category.name }}</h2>
            <span class="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
              {{ category.count }} items
            </span>
          </div>
          <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">
            {{ category.description }}
          </p>
        </div>
      </RouterLink>
    </div>
  </div>
</template>
