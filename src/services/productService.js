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

export async function fetchProducts(params = {}) {
  try {
    // Map frontend parameter names to backend parameter names
    const backendParams = {
      ...params,
      per_page: params.pageSize || 15,
      page: params.page || 1,
      search: params.q,
      category_id: params.categoryId,
      min_price: params.minPrice,
      max_price: params.maxPrice,
      min_rating: params.minRating,
      sort_by: params.sortBy === 'discount' ? 'popularity' : params.sortBy,
      sale_only: params.saleOnly || undefined,
    }
    
    // Remove undefined parameters
    Object.keys(backendParams).forEach(key => {
      if (backendParams[key] === undefined) {
        delete backendParams[key]
      }
    })
    
    const response = await apiClient.get('/products', { params: backendParams })
    
    // Handle backend response structure: { success, message, data: { items, pagination } }
    const items = response.data.data.items || response.data.data || []
    const pagination = response.data.data.pagination || {}
    
    // Transform the data to match the frontend format
    const products = items.map(product => ({
      id: product.id,
      title: product.name,
      description: product.description,
      price: Number(product.price),
      discountPrice: product.sale_price ? Number(product.sale_price) : null,
      categoryId: product.category_id,
      image: product.image,
      stock: product.stock,
      sku: product.sku,
      status: product.status,
      rating: 4.5, // Default rating since backend doesn't have it yet
      reviews: 0, // Default reviews count
      popularity: Math.floor(Math.random() * 100), // Random popularity
      createdAt: product.created_at,
      brand: 'Generic Brand', // Default brand since backend doesn't have it
      images: product.image ? [product.image] : ['https://via.placeholder.com/400'],
    }))

    return {
      data: products,
      total: pagination.total || products.length,
      page: pagination.current_page || params.page || 1,
      pageSize: pagination.per_page || params.pageSize || 15,
    }
  } catch (error) {
    console.error('Error fetching products:', error)
    throw error
  }
}

export async function fetchProductById(id) {
  try {
    const response = await apiClient.get(`/products/${id}`)
    const product = response.data.data
    
    // Transform the data to match the frontend format
    return {
      id: product.id,
      title: product.name,
      description: product.description,
      price: Number(product.price),
      discountPrice: product.sale_price ? Number(product.sale_price) : null,
      categoryId: product.category_id,
      image: product.image,
      stock: product.stock,
      sku: product.sku,
      status: product.status,
      rating: 4.5, // Default rating since backend doesn't have it yet
      reviews: 0, // Default reviews count
      popularity: Math.floor(Math.random() * 100), // Random popularity
      createdAt: product.created_at,
      brand: 'Generic Brand', // Default brand since backend doesn't have it
      images: product.image ? [product.image] : ['https://via.placeholder.com/400'],
      category: product.category, // Include category data if available
    }
  } catch (error) {
    console.error('Error fetching product:', error)
    throw error
  }
}
