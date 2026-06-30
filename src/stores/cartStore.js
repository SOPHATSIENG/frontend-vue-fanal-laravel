import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import {
  fetchCart,
  addToCart as apiAddToCart,
  updateCartItem,
  removeFromCart as apiRemoveFromCart,
  clearCart as apiClearCart,
} from '@/services/cartService'
import { isAuthenticated } from '@/services/authService'

export const useCartStore = defineStore('cart', () => {
  const items = ref([]) // { productId, qty }
  const loading = ref(false)

  const totalItems = computed(() => items.value.reduce((sum, it) => sum + it.qty, 0))

  async function loadCart() {
    if (!isAuthenticated()) {
      items.value = []
      return
    }
    loading.value = true
    try {
      const data = await fetchCart()
      // Map backend response: { id, product_id, qty, product } -> { productId, qty, backendId }
      items.value = data.map((item) => ({
        productId: item.product_id,
        qty: item.qty,
        backendId: item.id,
        product: item.product || undefined,
      }))
    } catch (error) {
      console.error('Failed to load cart:', error)
      // On error, keep existing items or clear
      items.value = []
    } finally {
      loading.value = false
    }
  }

  async function addToCart(productId, qty = 1) {
    if (!isAuthenticated()) return
    try {
      const data = await apiAddToCart(productId, qty)
      // Reload cart to get fresh data from server
      await loadCart()
    } catch (error) {
      console.error('Failed to add to cart:', error)
    }
  }

  async function setQty(productId, qty) {
    const existing = items.value.find((x) => x.productId === productId)
    if (!existing) return
    if (!existing.backendId) return
    try {
      await updateCartItem(existing.backendId, qty)
      existing.qty = qty
    } catch (error) {
      console.error('Failed to update cart item:', error)
    }
  }

  async function removeFromCart(productId) {
    const existing = items.value.find((x) => x.productId === productId)
    if (!existing) return
    try {
      if (existing.backendId) {
        await apiRemoveFromCart(existing.backendId)
      }
      items.value = items.value.filter((x) => x.productId !== productId)
    } catch (error) {
      console.error('Failed to remove from cart:', error)
    }
  }

  async function clearAll() {
    try {
      await apiClearCart()
      items.value = []
    } catch (error) {
      console.error('Failed to clear cart:', error)
    }
  }

  return { items, totalItems, loading, loadCart, addToCart, setQty, removeFromCart, clearAll }
})