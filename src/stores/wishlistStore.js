import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import {
  fetchWishlist,
  addToWishlist as apiAddToWishlist,
  removeFromWishlist as apiRemoveFromWishlist,
  clearWishlist as apiClearWishlist,
} from '@/services/wishlistService'
import { isAuthenticated } from '@/services/authService'

export const useWishlistStore = defineStore('wishlist', () => {
  const productIds = ref([])
  const items = ref([]) // full items with backendId
  const loading = ref(false)

  const totalItems = computed(() => productIds.value.length)

  function isWished(productId) {
    return productIds.value.includes(productId)
  }

  async function loadWishlist() {
    if (!isAuthenticated()) {
      productIds.value = []
      items.value = []
      return
    }
    loading.value = true
    try {
      const data = await fetchWishlist()
      items.value = data.map((item) => ({
        productId: item.product_id,
        backendId: item.id,
        product: item.product || undefined,
      }))
      productIds.value = data.map((item) => item.product_id)
    } catch (error) {
      console.error('Failed to load wishlist:', error)
      productIds.value = []
      items.value = []
    } finally {
      loading.value = false
    }
  }

  async function toggle(productId) {
    if (!isAuthenticated()) return
    if (isWished(productId)) {
      await remove(productId)
    } else {
      await add(productId)
    }
  }

  async function add(productId) {
    if (!isAuthenticated()) return
    try {
      await apiAddToWishlist(productId)
      await loadWishlist()
    } catch (error) {
      console.error('Failed to add to wishlist:', error)
    }
  }

  async function remove(productId) {
    const existing = items.value.find((x) => x.productId === productId)
    if (!existing) return
    try {
      if (existing.backendId) {
        await apiRemoveFromWishlist(existing.backendId)
      }
      productIds.value = productIds.value.filter((id) => id !== productId)
      items.value = items.value.filter((x) => x.productId !== productId)
    } catch (error) {
      console.error('Failed to remove from wishlist:', error)
    }
  }

  async function clearAll() {
    try {
      await apiClearWishlist()
      productIds.value = []
      items.value = []
    } catch (error) {
      console.error('Failed to clear wishlist:', error)
    }
  }

  return { productIds, items, totalItems, loading, isWished, toggle, add, remove, clearAll, loadWishlist }
})