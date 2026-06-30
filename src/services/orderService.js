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
  const token = localStorage.getItem('auth_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export async function fetchOrders() {
  try {
    const response = await apiClient.get('/orders')
    return response.data.data
  } catch (error) {
    console.error('Error fetching orders:', error)
    throw error
  }
}

export async function fetchOrderById(id) {
  try {
    const response = await apiClient.get(`/orders/${id}`)
    return response.data.data
  } catch (error) {
    console.error('Error fetching order:', error)
    throw error
  }
}

export async function fetchOrderTracking(orderNumber) {
  try {
    const response = await apiClient.get(`/orders/tracking/${encodeURIComponent(orderNumber)}`)
    return response.data.data
  } catch (error) {
    console.error('Error fetching order tracking:', error)
    throw error
  }
}


export async function createOrder(orderData) {
  try {
    const response = await apiClient.post('/orders', orderData)
    return response.data.data
  } catch (error) {
    console.error('Error creating order:', error)
    throw error
  }
}

export async function updateOrderStatus(id, statusData) {
  try {
    const response = await apiClient.put(`/admin/orders/${id}`, statusData)
    return response.data.data
  } catch (error) {
    console.error('Error updating order status:', error)
    throw error
  }
}

export async function deleteOrder(id) {
  try {
    await apiClient.delete(`/admin/orders/${id}`)
    return true
  } catch (error) {
    console.error('Error deleting order:', error)
    throw error
  }
}
