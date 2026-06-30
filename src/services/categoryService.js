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

export async function fetchCategories(params = {}) {
  try {
    const response = await apiClient.get('/categories', { params })
    
    return {
      data: response.data.data || [],
      success: response.data.success,
    }
  } catch (error) {
    console.error('Error fetching categories:', error)
    throw error
  }
}

export async function fetchCategoryById(id) {
  try {
    const response = await apiClient.get(`/categories/${id}`)
    
    return {
      data: response.data.data,
      success: response.data.success,
    }
  } catch (error) {
    console.error('Error fetching category:', error)
    throw error
  }
}

export async function fetchCategoryBySlug(slug) {
  try {
    const response = await apiClient.get(`/categories/slug/${slug}`)
    
    return {
      data: response.data.data,
      success: response.data.success,
    }
  } catch (error) {
    console.error('Error fetching category by slug:', error)
    throw error
  }
}

export async function fetchRootCategories() {
  try {
    const response = await apiClient.get('/categories', {
      params: { parent_id: null }
    })
    
    return {
      data: response.data.data || [],
      success: response.data.success,
    }
  } catch (error) {
    console.error('Error fetching root categories:', error)
    throw error
  }
}

export async function fetchSubcategories(parentId) {
  try {
    const response = await apiClient.get('/categories', {
      params: { parent_id: parentId }
    })
    
    return {
      data: response.data.data || [],
      success: response.data.success,
    }
  } catch (error) {
    console.error('Error fetching subcategories:', error)
    throw error
  }
}