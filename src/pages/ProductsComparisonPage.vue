<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { products } from '@/mocks/products'

const selectedIds = ref(products.slice(0, 3).map((product) => product.id))
const selectedProducts = computed(() =>
  selectedIds.value.map((id) => products.find((product) => product.id === Number(id))).filter(Boolean),
)
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold tracking-tight">Product Comparison</h1>
      <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">Compare price, rating, stock, and key specs.</p>
    </div>

    <div class="grid gap-3 sm:grid-cols-3">
      <label v-for="(_, index) in selectedIds" :key="index" class="grid gap-1 text-sm font-medium">
        Product {{ index + 1 }}
        <select v-model="selectedIds[index]" class="rounded-xl border-slate-200 dark:border-slate-800 dark:bg-slate-900">
          <option v-for="product in products" :key="product.id" :value="product.id">{{ product.title }}</option>
        </select>
      </label>
    </div>

    <div class="overflow-x-auto rounded-2xl border border-slate-200 bg-white/80 dark:border-slate-800 dark:bg-slate-950/40">
      <table class="min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-800">
        <thead>
          <tr>
            <th class="px-4 py-3 text-left font-semibold">Feature</th>
            <th v-for="product in selectedProducts" :key="product.id" class="px-4 py-3 text-left font-semibold">
              {{ product.title }}
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
          <tr>
            <td class="px-4 py-3 font-medium">Price</td>
            <td v-for="product in selectedProducts" :key="product.id" class="px-4 py-3 font-bold text-primary">
              ${{ product.discountPrice ?? product.price }}
            </td>
          </tr>
          <tr>
            <td class="px-4 py-3 font-medium">Rating</td>
            <td v-for="product in selectedProducts" :key="product.id" class="px-4 py-3">{{ product.rating }}</td>
          </tr>
          <tr>
            <td class="px-4 py-3 font-medium">Stock</td>
            <td v-for="product in selectedProducts" :key="product.id" class="px-4 py-3">{{ product.stock }}</td>
          </tr>
          <tr>
            <td class="px-4 py-3 font-medium">Details</td>
            <td v-for="product in selectedProducts" :key="product.id" class="px-4 py-3">
              <RouterLink :to="`/products/${product.id}`" class="font-semibold text-primary hover:underline">View</RouterLink>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
