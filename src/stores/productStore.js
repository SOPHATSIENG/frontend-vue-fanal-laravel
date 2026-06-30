import { defineStore } from 'pinia'
import { ref } from 'vue'
import { fetchProductById, fetchProducts } from '@/services/productService'

export const useProductStore = defineStore('product', () => {
  const products = ref([])
  const allProducts = ref([]) // full dataset for pagination
  const total = ref(0)
  const loading = ref(false)
  const error = ref(null)

  const recentlyViewed = ref([])
  const viewHistory = ref([])

  function loadRecentlyViewed() {
    const saved = localStorage.getItem('recently_viewed')
    if (saved) recentlyViewed.value = JSON.parse(saved)
  }

  function saveRecentlyViewed() {
    localStorage.setItem('recently_viewed', JSON.stringify(recentlyViewed.value))
  }

  function addToRecentlyViewed(product) {
    if (!product || !product.id) return
    recentlyViewed.value = recentlyViewed.value.filter(p => p.id !== product.id)
    recentlyViewed.value.unshift({
      id: product.id, title: product.title, price: product.price,
      discountPrice: product.discountPrice, images: product.images,
      rating: product.rating, viewedAt: new Date().toISOString()
    })
    if (recentlyViewed.value.length > 10) recentlyViewed.value = recentlyViewed.value.slice(0, 10)
    saveRecentlyViewed()
  }

  function addToViewHistory(productId) {
    if (!productId) return
    viewHistory.value.unshift({ productId, timestamp: new Date().toISOString() })
    if (viewHistory.value.length > 50) viewHistory.value = viewHistory.value.slice(0, 50)
  }

  function clearRecentlyViewed() {
    recentlyViewed.value = []
    saveRecentlyViewed()
  }

  function getViewStats() {
    return {
      totalViews: viewHistory.value.length,
      uniqueProducts: new Set(viewHistory.value.map(v => v.productId)).size,
      lastViewTime: viewHistory.value[0]?.timestamp || null
    }
  }

  async function loadProducts(params) {
    loading.value = true
    error.value = null
    try {
      const { saleOnly, bestSellersOnly, limitedOffersOnly, page, pageSize, ...fetchParams } = params || {}
      const res = await fetchProducts(fetchParams)
      let result = res.data

      if (bestSellersOnly) {
        result = [...result].sort((a, b) => b.popularity - a.popularity)
      }

      if (limitedOffersOnly || saleOnly) {
        result = result
          .filter(p => p.discountPrice != null && p.discountPrice < p.price)
          .sort((a, b) => (b.price - b.discountPrice) - (a.price - a.discountPrice))
      }

      if (params?.sortBy === 'discount') {
        result = [...result].sort((a, b) => {
          const savingsA = a.price - (a.discountPrice ?? a.price)
          const savingsB = b.price - (b.discountPrice ?? b.price)
          return savingsB - savingsA
        })
      }

      // Store all results for pagination
      allProducts.value = result
      total.value = result.length

      // Apply client-side pagination
      const p = page || 1
      const ps = pageSize || 12
      products.value = result.slice((p - 1) * ps, p * ps)

      return { data: products.value, total: result.length }
    } catch (e) {
      error.value = e?.message || 'Failed to load products'
      throw e
    } finally {
      loading.value = false
    }
  }

  function goToPage(p, pageSize = 12) {
    if (!allProducts.value.length) return
    const start = (p - 1) * pageSize
    products.value = allProducts.value.slice(start, start + pageSize)
  }

  async function loadProductById(id) {
    loading.value = true
    error.value = null
    try {
      const product = await fetchProductById(id)
      addToRecentlyViewed(product)
      addToViewHistory(id)
      return product
    } catch (e) {
      error.value = e?.message || 'Failed to load product'
      throw e
    } finally {
      loading.value = false
    }
  }

  loadRecentlyViewed()

  return {
    products, allProducts, total, loading, error,
    loadProducts, goToPage, loadProductById,
    recentlyViewed, viewHistory,
    addToRecentlyViewed, addToViewHistory,
    clearRecentlyViewed, getViewStats
  }
})