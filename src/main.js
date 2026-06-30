import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { useAuthStore } from '@/stores/authStore'

import './styles/app.css'

import Toast, { POSITION } from 'vue-toastification'
import 'vue-toastification/dist/index.css'

import Swal from 'sweetalert2'
import 'sweetalert2/dist/sweetalert2.min.css'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

app.use(Toast, {
  position: POSITION.TOP_RIGHT,
  timeout: 3000,
  closeOnClick: true,
  pauseOnFocusLoss: false,
  draggable: true,
  hideProgressBar: false,
  newestOnTop: false,
  preventDuplicates: true,
  theme: 'light',
})

// Expose SweetAlert2 globally for convenience in templates
app.config.globalProperties.$swal = Swal

// Initialize authentication on app startup (also loads cart/wishlist from backend)
const authStore = useAuthStore()
authStore.initializeAuth()

app.mount('#app')
