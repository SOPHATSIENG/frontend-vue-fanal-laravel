import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'

// Helper to get auth token
function getAuthToken() {
  return localStorage.getItem('auth_token') || sessionStorage.getItem('auth_token')
}

// Main API client with auth interceptor
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add auth token to requests
apiClient.interceptors.request.use((config) => {
  const token = getAuthToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Simple in-memory cache for API responses
const responseCache = new Map()
const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes

function getCachedData(key) {
  const cached = responseCache.get(key)
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data
  }
  responseCache.delete(key)
  return null
}

function setCachedData(key, data) {
  responseCache.set(key, {
    data,
    timestamp: Date.now()
  })
}

// Helper to create multipart client (reused for file uploads)
function createMultipartClient() {
  const client = axios.create({
    baseURL: API_BASE_URL,
  })
  
  client.interceptors.request.use((config) => {
    const token = getAuthToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  })
  
  return client
}

export async function login(email, password) {
  try {
    const response = await apiClient.post('/auth/login', { email, password })
    
    return response.data.data
  } catch (error) {
    console.error('Error logging in:', error)
    throw error
  }
}

export async function register(name, email, password, password_confirmation, avatarFile) {
  try {
    const formData = new FormData()
    formData.append('name', name)
    formData.append('email', email)
    formData.append('password', password)
    formData.append('password_confirmation', password_confirmation)
    formData.append('avatar', avatarFile)

    const formClient = createMultipartClient()

    const response = await formClient.post('/auth/register', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })

    return response.data.data
  } catch (error) {
    console.error('Error registering:', error)
    throw error
  }
}


export async function logout() {
  try {
    await apiClient.post('/auth/logout')
    return true
  } catch (error) {
    console.error('Error logging out:', error)
    throw error
  }
}

export async function getProfile() {
  try {
    // Check cache first
    const cachedProfile = getCachedData('profile')
    if (cachedProfile) {
      return cachedProfile
    }

    const response = await apiClient.get('/auth/profile')
    const profileData = response.data.data
    
    // Cache the profile data
    setCachedData('profile', profileData)
    
    return profileData
  } catch (error) {
    console.error('Error fetching profile:', error)
    throw error
  }
}

export async function updateProfile(profileData) {
  try {
    const response = await apiClient.put('/auth/profile', profileData)
    const updatedProfile = response.data.data
    
    // Update cache with new profile data
    setCachedData('profile', updatedProfile)
    
    return updatedProfile
  } catch (error) {
    console.error('Error updating profile:', error)
    throw error
  }
}

export async function updateAvatar(file) {
  try {
    const formData = new FormData()
    formData.append('avatar', file)

    const formClient = createMultipartClient()

    const response = await formClient.post('/auth/avatar', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })

    const updatedUser = response.data.data
    
    // Update cache with new user data (avatar changed)
    setCachedData('profile', updatedUser)
    
    return updatedUser
  } catch (error) {
    console.error('Error updating avatar:', error)
    throw error
  }
}


export async function changePassword(currentPassword, newPassword, newPasswordConfirmation) {
  try {
    const response = await apiClient.put('/auth/change-password', {
      current_password: currentPassword,
      password: newPassword,
      password_confirmation: newPasswordConfirmation,
    })
    return response.data.data
  } catch (error) {
    console.error('Error changing password:', error)
    throw error
  }
}

export async function forgotPassword(email) {
  try {
    const response = await apiClient.post('/auth/forgot-password', { email })
    return response.data.data
  } catch (error) {
    console.error('Error requesting password reset:', error)
    throw error
  }
}

export async function resetPassword(token, email, password, password_confirmation) {
  try {
    const response = await apiClient.post('/auth/reset-password', {
      token,
      email,
      password,
      password_confirmation,
    })
    return response.data.data
  } catch (error) {
    console.error('Error resetting password:', error)
    throw error
  }
}

export function isAuthenticated() {
  return !!localStorage.getItem('auth_token') || !!sessionStorage.getItem('auth_token')
}
