import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add auth token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token') || sessionStorage.getItem('auth_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export async function fetchCart() {
  try {
    const response = await apiClient.get('/cart')
    return response.data.data
  } catch (error) {
    console.error('Error fetching cart:', error)
    throw error
  }
}

export async function addToCart(productId, qty = 1) {
  try {
    const response = await apiClient.post('/cart', { product_id: productId, qty })
    return response.data.data
  } catch (error) {
    console.error('Error adding to cart:', error)
    throw error
  }
}

export async function updateCartItem(id, qty) {
  try {
    const response = await apiClient.put(`/cart/${id}`, { qty })
    return response.data.data
  } catch (error) {
    console.error('Error updating cart item:', error)
    throw error
  }
}

export async function removeFromCart(id) {
  try {
    const response = await apiClient.delete(`/cart/${id}`)
    return response.data.data
  } catch (error) {
    console.error('Error removing from cart:', error)
    throw error
  }
}

export async function clearCart() {
  try {
    const response = await apiClient.delete('/cart')
    return response.data.data
  } catch (error) {
    console.error('Error clearing cart:', error)
    throw error
  }
}