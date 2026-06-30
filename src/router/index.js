import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

import HomePage from '@/pages/HomePage.vue'
import ProductsPage from '@/pages/ProductsPage.vue'
import ProductDetailsPage from '@/pages/ProductDetailsPage.vue'
import WishlistPage from '@/pages/WishlistPage.vue'
import CartPage from '@/pages/CartPage.vue'

import NotFoundPage from '@/pages/NotFoundPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomePage },
    { path: '/products', name: 'products', component: ProductsPage },
    { path: '/products/:id', name: 'product-details', component: ProductDetailsPage },
    { path: '/product-tracking', name: 'product-tracking', component: () => import('@/pages/ProductTrackingPage.vue') },

    { path: '/wishlist', name: 'wishlist', component: WishlistPage },
    { path: '/cart', name: 'cart', component: CartPage },

    { path: '/login', name: 'login', component: () => import('@/pages/LoginPage.vue') },
    { path: '/register', name: 'register', component: () => import('@/pages/RegisterPage.vue') },
    {
      path: '/forgot-password',
      name: 'forgot-password',
      component: () => import('@/pages/ForgotPasswordPage.vue'),
    },
    {
      path: '/reset-password',
      name: 'reset-password',
      component: () => import('@/pages/ResetPasswordPage.vue'),
    },
    { 
      path: '/profile', 
      name: 'profile', 
      component: () => import('@/pages/ProfilePage.vue'),
      meta: { requiresAuth: true }
    },
    { 
      path: '/settings', 
      name: 'settings', 
      component: () => import('@/pages/SettingsPage.vue'),
      meta: { requiresAuth: true }
    },

    {
      path: '/change-password',
      name: 'change-password',
      component: () => import('@/pages/ChangePasswordPage.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/notifications',
      name: 'notifications',
      component: () => import('@/pages/NotificationsPage.vue'),
      meta: { requiresAuth: true }
    },

    {
      path: '/categories',
      name: 'categories',
      component: () => import('@/pages/CategoriesPage.vue'),
    },
    {
      path: '/category/:id',
      name: 'category',
      component: () => import('@/pages/CategoryPage.vue'),
    },

    { 
      path: '/checkout', 
      name: 'checkout', 
      component: () => import('@/pages/CheckoutPage.vue'),
      meta: { requiresAuth: true }
    },
    { 
      path: '/orders', 
      name: 'orders', 
      component: () => import('@/pages/OrdersPage.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/orders/:id',
      name: 'order-details',
      component: () => import('@/pages/OrderDetailsPage.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/order-tracking',
      name: 'order-tracking',
      component: () => import('@/pages/OrderTrackingPage.vue'),
    },

    { path: '/about', name: 'about', component: () => import('@/pages/AboutPage.vue') },
    { path: '/contact', name: 'contact', component: () => import('@/pages/ContactPage.vue') },
    { path: '/faq', name: 'faq', component: () => import('@/pages/FaqPage.vue') },
    {
      path: '/privacy-policy',
      name: 'privacy-policy',
      component: () => import('@/pages/PrivacyPolicyPage.vue'),
    },
    { path: '/terms', name: 'terms', component: () => import('@/pages/TermsPage.vue') },
    {
      path: '/compare',
      name: 'compare',
      component: () => import('@/pages/ProductsComparisonPage.vue'),
    },

    { path: '/404', name: '404', component: NotFoundPage },
    { path: '/:pathMatch(.*)*', redirect: '/404' },
  ],
})

// Navigation guard for authentication
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()

  // Ensure auth is bootstrapped before we decide what UI/route should be shown.
  if (!authStore.authInitialized) {
    try {
      await authStore.initializeAuth()
    } catch (e) {
      // If bootstrap fails, continue with existing auth state.
    }
  }

  // Check if route requires authentication
  if (to.meta.requiresAuth && !authStore.isLoggedIn) {
    // Redirect to login with return URL
    return next({
      name: 'login',
      query: { redirect: to.fullPath },
    })
  }

  if ((to.name === 'login' || to.name === 'register') && authStore.isLoggedIn) {
    // Redirect logged-in users away from auth pages
    return next({ name: 'home' })
  }

  return next()
})

export default router
