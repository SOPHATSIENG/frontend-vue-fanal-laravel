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

export async function fetchWishlist() {
  try {
    const response = await apiClient.get('/wishlist')
    return response.data.data
  } catch (error) {
    console.error('Error fetching wishlist:', error)
    throw error
  }
}

export async function addToWishlist(productId) {
  try {
    const response = await apiClient.post('/wishlist', { product_id: productId })
    return response.data.data
  } catch (error) {
    console.error('Error adding to wishlist:', error)
    throw error
  }
}

export async function removeFromWishlist(id) {
  try {
    const response = await apiClient.delete(`/wishlist/${id}`)
    return response.data.data
  } catch (error) {
    console.error('Error removing from wishlist:', error)
    throw error
  }
}

export async function clearWishlist() {
  try {
    const response = await apiClient.delete('/wishlist')
    return response.data.data
  } catch (error) {
    console.error('Error clearing wishlist:', error)
    throw error
  }
}