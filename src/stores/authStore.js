
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import {
  login,
  register,
  logout,
  getProfile,
  updateProfile,
  changePassword,
  forgotPassword,
  resetPassword,
  isAuthenticated,
  updateAvatar,
} from '@/services/authService'

export const useAuthStore = defineStore('auth', () => {
  // Initialize user from localStorage if available
  const savedUser = localStorage.getItem('auth_user') || sessionStorage.getItem('auth_user')
  const user = ref(savedUser ? JSON.parse(savedUser) : null)
  const loading = ref(false)
  const error = ref(null)
  const authInitialized = ref(false)
  
  // Login history tracking
  const loginHistory = ref([])

  // Load login history from localStorage
  function loadLoginHistory() {
    const saved = localStorage.getItem('login_history')
    if (saved) {
      loginHistory.value = JSON.parse(saved)
    }
  }

  // Save login history to localStorage
  function saveLoginHistory() {
    localStorage.setItem('login_history', JSON.stringify(loginHistory.value))
  }

  // Add login entry to history
  function addLoginHistory(email, userInfo) {
    const loginEntry = {
      email: email,
      userName: userInfo?.name || 'Unknown',
      userId: userInfo?.id || null,
      loginTime: new Date().toISOString(),
      ipAddress: null, // Would need backend to provide this
      userAgent: navigator.userAgent,
      successful: true
    }
    
    loginHistory.value.unshift(loginEntry)
    
    // Keep only last 100 login entries
    if (loginHistory.value.length > 100) {
      loginHistory.value = loginHistory.value.slice(0, 100)
    }
    
    saveLoginHistory()
  }

  // Get login statistics
  function getLoginStats() {
    const uniqueEmails = new Set(loginHistory.value.map(h => h.email))
    const last24Hours = loginHistory.value.filter(h => {
      const loginTime = new Date(h.loginTime)
      const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000)
      return loginTime > twentyFourHoursAgo
    })
    
    const last7Days = loginHistory.value.filter(h => {
      const loginTime = new Date(h.loginTime)
      const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
      return loginTime > sevenDaysAgo
    })

    return {
      totalLogins: loginHistory.value.length,
      uniqueUsers: uniqueEmails.size,
      last24Hours: last24Hours.length,
      last7Days: last7Days.length,
      lastLogin: loginHistory.value[0]?.loginTime || null
    }
  }

  // Clear login history
  function clearLoginHistory() {
    loginHistory.value = []
    saveLoginHistory()
  }

  // Make loginHistory and saveLoginHistory accessible for user management
  function saveLoginHistoryForUserManagement() {
    saveLoginHistory()
  }

  const isLoggedIn = computed(() => {
    return isAuthenticated() && user.value !== null
  })

  const avatarUrl = computed(() => {
    const path = user.value?.avatar_path
    if (!path) return null

    const apiBase = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'
    const origin = apiBase.replace(/\/api\/?$/, '')
    
    return `${origin}/storage/${path}`
  })

  async function loginUser(email, password, rememberMe = true) {
    loading.value = true
    error.value = null
    try {
      const response = await login(email, password)
      user.value = response.user

      const storage = rememberMe ? localStorage : sessionStorage
      storage.setItem('auth_token', response.access_token)
      storage.setItem('auth_user', JSON.stringify(response.user))

      // Add to login history
      addLoginHistory(email, response.user)

      // Load cart and wishlist after login in parallel for better performance
      const [cartStore, wishlistStore] = await Promise.all([
        import('@/stores/cartStore'),
        import('@/stores/wishlistStore')
      ])
      
      await Promise.all([
        cartStore.useCartStore().loadCart(),
        wishlistStore.useWishlistStore().loadWishlist()
      ])

      return response
    } catch (e) {
      error.value = e?.response?.data?.message || e?.message || 'Login failed'
      throw e
    } finally {
      loading.value = false
    }
  }

  async function registerUser(name, email, password, passwordConfirmation, avatarFile, rememberMe = true) {
    loading.value = true
    error.value = null
    try {
      const response = await register(name, email, password, passwordConfirmation, avatarFile)
      user.value = response.user


      const storage = rememberMe ? localStorage : sessionStorage
      storage.setItem('auth_token', response.access_token)
      storage.setItem('auth_user', JSON.stringify(response.user))

      // Add to login history (registration counts as first login)
      addLoginHistory(email, response.user)

      return response
    } catch (e) {
      error.value = e?.response?.data?.message || e?.message || 'Registration failed'
      throw e
    } finally {
      loading.value = false
    }
  }

  async function logoutUser() {
    loading.value = true
    error.value = null
    try {
      await logout()
      user.value = null

      localStorage.removeItem('auth_token')
      localStorage.removeItem('auth_user')
      sessionStorage.removeItem('auth_token')
      sessionStorage.removeItem('auth_user')

      return true
    } catch (e) {
      error.value = e?.response?.data?.message || e?.message || 'Logout failed'
      user.value = null

      localStorage.removeItem('auth_token')
      localStorage.removeItem('auth_user')
      sessionStorage.removeItem('auth_token')
      sessionStorage.removeItem('auth_user')

      throw e
    } finally {
      loading.value = false
    }
  }

  async function fetchProfile() {
    loading.value = true
    error.value = null
    try {
      const profile = await getProfile()
      user.value = profile
      return profile
    } catch (e) {
      error.value = e?.response?.data?.message || e?.message || 'Failed to fetch profile'
      throw e
    } finally {
      loading.value = false
    }
  }

  async function updateUserProfile(profileData) {
    loading.value = true
    error.value = null
    try {
      const updatedProfile = await updateProfile(profileData)
      user.value = updatedProfile
      // Update localStorage with new user data
      localStorage.setItem('auth_user', JSON.stringify(updatedProfile))
      return updatedProfile
    } catch (e) {
      error.value = e?.response?.data?.message || e?.message || 'Failed to update profile'
      throw e
    } finally {
      loading.value = false
    }
  }

  async function updateUserAvatar(file) {
    loading.value = true
    error.value = null
    try {
      // Service returns updated user
      const updatedUser = await updateAvatar(file)
      user.value = updatedUser
      localStorage.setItem('auth_user', JSON.stringify(updatedUser))
      return updatedUser
    } catch (e) {
      error.value = e?.response?.data?.message || e?.message || 'Failed to update avatar'
      throw e
    } finally {
      loading.value = false
    }
  }


  async function changeUserPassword(currentPassword, newPassword, newPasswordConfirmation) {
    loading.value = true
    error.value = null
    try {
      const response = await changePassword(currentPassword, newPassword, newPasswordConfirmation)
      return response
    } catch (e) {
      error.value = e?.response?.data?.message || e?.message || 'Failed to change password'
      throw e
    } finally {
      loading.value = false
    }
  }

  async function requestPasswordReset(email) {
    loading.value = true
    error.value = null
    try {
      const response = await forgotPassword(email)
      return response
    } catch (e) {
      error.value = e?.response?.data?.message || e?.message || 'Failed to request password reset'
      throw e
    } finally {
      loading.value = false
    }
  }

  async function resetUserPassword(token, email, password, passwordConfirmation) {
    loading.value = true
    error.value = null
    try {
      const response = await resetPassword(token, email, password, passwordConfirmation)
      return response
    } catch (e) {
      error.value = e?.response?.data?.message || e?.message || 'Failed to reset password'
      throw e
    } finally {
      loading.value = false
    }
  }

  // Initialize user from token if exists
  async function initializeAuth() {
    // Prevent multiple runs / redirect loops
    if (authInitialized.value) return

    try {
      if (isAuthenticated()) {
        try {
          // Try to fetch fresh profile data
          const profile = await fetchProfile()
          user.value = profile

          const tokenInLocal = !!localStorage.getItem('auth_token')
          const storage = tokenInLocal ? localStorage : sessionStorage
          storage.setItem('auth_user', JSON.stringify(profile))

          // Load cart and wishlist from backend in parallel for better performance
          const [cartStoreModule, wishlistStoreModule] = await Promise.all([
            import('@/stores/cartStore'),
            import('@/stores/wishlistStore')
          ])
          
          await Promise.all([
            cartStoreModule.useCartStore().loadCart(),
            wishlistStoreModule.useWishlistStore().loadWishlist()
          ])
        } catch (e) {
          // If fetching profile fails, clear the invalid token and user data
          localStorage.removeItem('auth_token')
          localStorage.removeItem('auth_user')
          sessionStorage.removeItem('auth_token')
          sessionStorage.removeItem('auth_user')
          user.value = null
        }
      }
    } finally {
      authInitialized.value = true
    }
  }

  // Initialize login history
  loadLoginHistory()

  return {
    user,
    loading,
    error,
    isLoggedIn,
    avatarUrl,
    loginUser,
    registerUser,
    logoutUser,
    fetchProfile,
    updateUserProfile,
    updateUserAvatar,
    changeUserPassword,
    requestPasswordReset,
    resetUserPassword,

    initializeAuth,
    authInitialized,
    
    // Login history
    loginHistory,
    addLoginHistory,
    getLoginStats,
    clearLoginHistory,
    saveLoginHistoryForUserManagement,
  }
})
