<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useWishlistStore } from '@/stores/wishlistStore'
import { useAuthStore } from '@/stores/authStore'
import { useToast } from 'vue-toastification'
import { 
  UserIcon, 
  ShoppingBagIcon, 
  HeartIcon, 
  CalendarIcon, 
  PhoneIcon, 
  MapPinIcon, 
  LockClosedIcon, 
  SparklesIcon,
  ChevronRightIcon,
  PencilSquareIcon,
  CameraIcon,
  CheckCircleIcon
} from '@heroicons/vue/24/outline'

const authStore = useAuthStore()
const wishlist = useWishlistStore()
const toast = useToast()

const activeTab = ref('overview') // 'overview', 'edit', 'orders', 'security'

const avatarUploading = ref(false)
const avatarError = ref(null)
const avatarPreview = ref(null)

const profileSaving = ref(false)
const profileForm = ref({
  name: '',
  phone: '',
  gender: '',
  birthday: '',
  bio: '',
  address: ''
})

const passwordSaving = ref(false)
const passwordError = ref(null)
const passwordForm = ref({
  current: '',
  new: '',
  confirm: ''
})

// Cache for orders to avoid re-computing
const ordersCache = ref([])

const avatarUrl = computed(() => {
  const path = authStore.user?.avatar_path
  if (!path) return null
  const apiBase = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'
  const origin = apiBase.replace(/\/api\/?$/, '')
  const fullUrl = `${origin}/storage/${path}`
  console.log('Avatar URL:', fullUrl, 'Path:', path)
  return fullUrl
})

const user = computed(() => authStore.user || {})
const orders = computed(() => {
  // Use cached orders if available, otherwise get from store
  if (ordersCache.value.length > 0) {
    return ordersCache.value
  }
  const storeOrders = authStore.user?.orders || []
  ordersCache.value = storeOrders
  return storeOrders
})

const formattedMemberSince = computed(() => {
  if (!user.value?.created_at) return 'N/A'
  return new Date(user.value.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long'
  })
})

const recentOrders = computed(() => {
  return orders.value.slice(0, 3)
})

function initForm() {
  const u = authStore.user || {}
  // Only update form if values actually changed to avoid unnecessary re-renders
  if (profileForm.value.name !== (u.name || '') ||
      profileForm.value.phone !== (u.phone || '') ||
      profileForm.value.gender !== (u.gender || '') ||
      profileForm.value.birthday !== (u.birthday || '') ||
      profileForm.value.bio !== (u.bio || '') ||
      profileForm.value.address !== (u.address || '')) {
    profileForm.value = {
      name: u.name || '',
      phone: u.phone || '',
      gender: u.gender || '',
      birthday: u.birthday || '',
      bio: u.bio || '',
      address: u.address || ''
    }
  }
}

onMounted(() => {
  // Only fetch profile if user data is not already loaded
  if (!authStore.user || !authStore.user.email) {
    authStore.fetchProfile().then(() => {
      initForm()
    }).catch(() => {
      initForm()
    })
  } else {
    initForm()
  }
})

// Watch for user changes but debounce to avoid excessive re-renders
let userWatchTimeout
watch(() => authStore.user, () => {
  if (userWatchTimeout) clearTimeout(userWatchTimeout)
  userWatchTimeout = setTimeout(() => {
    initForm()
  }, 100)
}, { deep: true })

async function onAvatarFileSelected(event) {
  const file = event.target.files?.[0]
  if (!file) return
  
  // Validate file type
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
  if (!validTypes.includes(file.type)) {
    toast.error('Please select a valid image file (JPEG, PNG, GIF, or WebP)')
    avatarError.value = 'Invalid file type'
    return
  }
  
  // Validate file size (max 2MB)
  const maxSize = 2 * 1024 * 1024
  if (file.size > maxSize) {
    toast.error('Image size must be less than 2MB')
    avatarError.value = 'File too large'
    return
  }
  
  // Create preview
  avatarPreview.value = URL.createObjectURL(file)
  avatarUploading.value = true
  avatarError.value = null
  
  try {
    await authStore.updateUserAvatar(file)
    toast.success('Profile picture updated successfully')
    avatarPreview.value = null
  } catch (e) {
    toast.error('Failed to upload profile picture. Please try again.')
    avatarError.value = 'Upload failed'
    avatarPreview.value = null
  } finally {
    avatarUploading.value = false
  }
}

async function saveProfile() {
  profileSaving.value = true
  try {
    await authStore.updateUserProfile(profileForm.value)
    toast.success('Profile updated successfully')
    activeTab.value = 'overview'
  } catch (e) {
    toast.error('Failed to update profile. Please try again.')
  } finally {
    profileSaving.value = false
  }
}

async function updatePassword() {
  passwordError.value = null
  
  if (passwordForm.value.new !== passwordForm.value.confirm) {
    passwordError.value = 'New passwords do not match'
    toast.error('Passwords do not match')
    return
  }
  
  if (passwordForm.value.new.length < 8) {
    passwordError.value = 'Password must be at least 8 characters'
    toast.error('Password must be at least 8 characters')
    return
  }
  
  passwordSaving.value = true
  try {
    await authStore.changeUserPassword(passwordForm.value.current, passwordForm.value.new, passwordForm.value.confirm)
    toast.success('Password updated successfully')
    passwordForm.value = { current: '', new: '', confirm: '' }
  } catch (e) {
    toast.error('Failed to update password. Please check your current password.')
  } finally {
    passwordSaving.value = false
  }
}

function formatDate(dateString) {
  if (!dateString) return 'N/A'
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

function getStatusClass(status) {
  switch (status?.toLowerCase()) {
    case 'completed': return 'bg-emerald-50 text-emerald-700 border-emerald-200'
    case 'processing': return 'bg-blue-50 text-blue-700 border-blue-200'
    case 'pending': return 'bg-amber-50 text-amber-700 border-amber-200'
    case 'cancelled': return 'bg-red-50 text-red-700 border-red-200'
    default: return 'bg-slate-50 text-slate-600 border-slate-200'
  }
}

function triggerAvatarUpload() {
  document.getElementById('avatar-upload').click()
}

function handleImageError() {
  avatarError.value = 'Failed to load image'
  console.error('Failed to load avatar:', avatarUrl.value)
}
</script>

<template>
  <div class="mx-auto max-w-5xl space-y-8 pb-12">
    <!-- Loading State -->
    <div v-if="authStore.loading && !user.email" class="flex flex-col items-center justify-center py-20">
      <div class="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
      <p class="mt-4 text-sm font-medium text-slate-500">Loading your profile...</p>
    </div>

    <div v-else-if="user && user.email" class="space-y-8">
      <!-- Premium Profile Header -->
      <section class="premium-card overflow-hidden">
        <div class="h-32 w-full bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 border-b border-slate-200 dark:border-slate-700 relative">
          <div class="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_30%_50%,_theme(colors.primary)_0%,_transparent_50%)]"></div>
        </div>

        <div class="px-8 pb-8 relative flex flex-col md:flex-row items-center md:items-end gap-6 -mt-12">
          <!-- Avatar -->
          <div class="relative group h-28 w-28 rounded-2xl overflow-hidden border-4 border-white dark:border-slate-950 bg-slate-100 dark:bg-slate-800 shadow-lg">
            <img 
              v-if="avatarPreview || (avatarUrl && !avatarError)" 
              :src="avatarPreview || avatarUrl" 
              class="h-full w-full object-cover"
              alt="Profile avatar"
              @error="handleImageError"
            />
            <div v-else class="flex h-full w-full items-center justify-center text-4xl font-bold text-slate-400 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700">
              {{ user.name?.charAt(0)?.toUpperCase() }}
            </div>
            
            <!-- Upload Overlay -->
            <label 
              for="avatar-upload" 
              class="absolute inset-0 bg-slate-900/70 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center cursor-pointer transition-all duration-200"
              :class="{ 'opacity-100': avatarUploading }"
            >
              <CameraIcon v-if="!avatarUploading" class="h-6 w-6 text-white mb-1" />
              <div v-else class="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
              <span class="text-[10px] font-bold text-white uppercase tracking-wider">
                {{ avatarUploading ? 'Uploading...' : 'Change Photo' }}
              </span>
              <input 
                id="avatar-upload" 
                type="file" 
                class="hidden" 
                accept="image/jpeg,image/jpg,image/png,image/gif,image/webp" 
                @change="onAvatarFileSelected"
                :disabled="avatarUploading"
              />
            </label>
          </div>

          <!-- Info -->
          <div class="flex-1 text-center md:text-left space-y-2">
            <h1 class="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">{{ user.name }}</h1>
            <p class="text-sm font-medium text-slate-600 dark:text-slate-400">{{ user.email }}</p>
            <div class="flex flex-wrap justify-center md:justify-start gap-4 mt-3">
              <span class="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
                <CalendarIcon class="h-4 w-4" />
                Member since {{ formattedMemberSince }}
              </span>
              <span v-if="user.phone" class="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
                <CheckCircleIcon class="h-4 w-4 text-emerald-500" />
                Verified Account
              </span>
            </div>
          </div>

          <button 
            @click="activeTab = 'edit'"
            class="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-5 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm"
          >
            <PencilSquareIcon class="h-4 w-4" />
            Edit Profile
          </button>
        </div>
      </section>

      <!-- Tabs -->
      <div class="flex border-b border-slate-200 dark:border-slate-700 overflow-x-auto">
        <button
          v-for="tab in [
            { id: 'overview', label: 'Overview', icon: UserIcon },
            { id: 'orders', label: 'Orders', icon: ShoppingBagIcon },
            { id: 'edit', label: 'Edit Profile', icon: SparklesIcon },
            { id: 'security', label: 'Security', icon: LockClosedIcon }
          ]"
          :key="tab.id"
          @click="activeTab = tab.id"
          :class="[
            'px-6 py-4 text-xs font-semibold transition-all relative flex items-center gap-2',
            activeTab === tab.id 
              ? 'text-primary border-b-2 border-primary' 
              : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
          ]"
        >
          <component :is="tab.icon" class="h-4 w-4" />
          {{ tab.label }}
        </button>
      </div>

      <!-- Tab Content -->
      <div class="min-h-[400px]">
        
        <!-- Overview -->
        <div v-if="activeTab === 'overview'" class="space-y-8">
          <!-- Stats Cards -->
          <div class="grid gap-6 sm:grid-cols-3">
            <div v-for="stat in [
              { label: 'Total Orders', value: orders.length, icon: ShoppingBagIcon, color: 'blue' },
              { label: 'Wishlist Items', value: wishlist.totalItems, icon: HeartIcon, color: 'red' },
              { label: 'Member Since', value: formattedMemberSince, icon: CalendarIcon, color: 'emerald' }
            ]" :key="stat.label" class="premium-card p-6 flex items-center gap-4 hover:shadow-md transition-shadow">
              <div :class="[
                'p-3 rounded-lg border',
                stat.color === 'blue' ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-100 dark:border-blue-800' :
                stat.color === 'red' ? 'bg-red-50 dark:bg-red-900/20 border-red-100 dark:border-red-800' :
                'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-100 dark:border-emerald-800'
              ]">
                <component :is="stat.icon" :class="[
                  'h-5 w-5',
                  stat.color === 'blue' ? 'text-blue-600 dark:text-blue-400' :
                  stat.color === 'red' ? 'text-red-600 dark:text-red-400' :
                  'text-emerald-600 dark:text-emerald-400'
                ]" />
              </div>
              <div>
                <div class="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{{ stat.label }}</div>
                <div class="text-xl font-bold text-slate-900 dark:text-white mt-1">{{ stat.value }}</div>
              </div>
            </div>
          </div>

          <!-- Bio and Contact -->
          <div class="grid gap-8 md:grid-cols-3">
            <div class="md:col-span-2 premium-card p-8 space-y-4">
              <h2 class="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">About Me</h2>
              <p class="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {{ user.bio || 'No bio added yet. Click "Edit Profile" to add your professional biography.' }}
              </p>
            </div>
            <div class="premium-card p-8 space-y-6">
              <h2 class="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Contact Information</h2>
              <div class="space-y-4">
                <div v-for="info in [
                  { label: 'Phone', val: user.phone || 'Not provided', icon: PhoneIcon },
                  { label: 'Address', val: user.address || 'Not provided', icon: MapPinIcon }
                ]" :key="info.label" class="flex gap-3 items-start">
                  <div class="p-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                    <component :is="info.icon" class="h-4 w-4 text-slate-400" />
                  </div>
                  <div class="flex-1">
                    <div class="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">{{ info.label }}</div>
                    <div class="text-sm font-medium text-slate-700 dark:text-slate-200 leading-snug">{{ info.val }}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Recent Orders -->
          <div v-if="recentOrders.length > 0" class="premium-card overflow-hidden">
            <div class="p-6 border-b border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50">
              <div class="flex items-center justify-between">
                <h2 class="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Recent Orders</h2>
                <button 
                  @click="activeTab = 'orders'"
                  class="text-xs font-semibold text-primary hover:text-primary/80 flex items-center gap-1"
                >
                  View All
                  <ChevronRightIcon class="h-4 w-4" />
                </button>
              </div>
            </div>
            <div class="divide-y divide-slate-100 dark:divide-slate-800">
              <div v-for="order in recentOrders" :key="order.id" class="p-6 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-4">
                    <div class="p-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                      <ShoppingBagIcon class="h-5 w-5 text-slate-400" />
                    </div>
                    <div>
                      <div class="text-sm font-bold text-slate-900 dark:text-white">{{ order.order_number }}</div>
                      <div class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{{ formatDate(order.created_at) }}</div>
                    </div>
                  </div>
                  <div class="text-right">
                    <div class="text-sm font-bold text-slate-900 dark:text-white">${{ Number(order.total).toFixed(2) }}</div>
                    <span :class="['px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded border', getStatusClass(order.status)]">
                      {{ order.status }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Orders -->
        <div v-if="activeTab === 'orders'" class="premium-card overflow-hidden">
          <div class="p-6 border-b border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50">
            <h2 class="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Order History</h2>
          </div>
          <div v-if="orders.length === 0" class="p-20 text-center">
            <ShoppingBagIcon class="h-16 w-16 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
            <p class="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">No orders yet</p>
            <p class="text-xs text-slate-400 dark:text-slate-500 mt-2">Start shopping to see your orders here</p>
          </div>
          <table v-else class="w-full text-left">
            <thead>
              <tr class="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
                <th class="px-6 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Order Number</th>
                <th class="px-6 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Date</th>
                <th class="px-6 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 text-right">Total</th>
                <th class="px-6 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 text-center">Status</th>
                <th class="px-6 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 text-center">Action</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
              <tr v-for="order in orders" :key="order.id" class="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                <td class="px-6 py-4 text-xs font-bold text-slate-900 dark:text-white">{{ order.order_number }}</td>
                <td class="px-6 py-4 text-xs font-medium text-slate-600 dark:text-slate-300">{{ formatDate(order.created_at) }}</td>
                <td class="px-6 py-4 text-right text-xs font-bold text-slate-900 dark:text-white">${{ Number(order.total).toFixed(2) }}</td>
                <td class="px-6 py-4 text-center">
                  <span :class="['px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded border', getStatusClass(order.status)]">
                    {{ order.status }}
                  </span>
                </td>
                <td class="px-6 py-4 text-center">
                  <button class="text-xs font-semibold text-primary hover:text-primary/80">View Details</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Edit Profile -->
        <div v-if="activeTab === 'edit'" class="premium-card p-8">
          <form @submit.prevent="saveProfile" class="max-w-2xl space-y-6">
            <div class="space-y-6">
              <div class="grid gap-6 sm:grid-cols-2">
                <div class="space-y-2">
                  <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300">Full Name</label>
                  <input 
                    v-model="profileForm.name" 
                    type="text" 
                    class="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm font-medium outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" 
                    placeholder="Enter your full name"
                  />
                </div>
                <div class="space-y-2">
                  <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300">Phone Number</label>
                  <input 
                    v-model="profileForm.phone" 
                    type="tel" 
                    class="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm font-medium outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" 
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>
              
              <div class="grid gap-6 sm:grid-cols-2">
                <div class="space-y-2">
                  <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300">Gender</label>
                  <select 
                    v-model="profileForm.gender" 
                    class="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm font-medium outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  >
                    <option value="">Prefer not to say</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div class="space-y-2">
                  <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300">Date of Birth</label>
                  <input 
                    v-model="profileForm.birthday" 
                    type="date" 
                    class="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm font-medium outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" 
                  />
                </div>
              </div>

              <div class="space-y-2">
                <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300">Address</label>
                <input 
                  v-model="profileForm.address" 
                  type="text" 
                  class="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm font-medium outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" 
                  placeholder="Enter your address"
                />
              </div>
              
              <div class="space-y-2">
                <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300">Bio</label>
                <textarea 
                  v-model="profileForm.bio" 
                  rows="4" 
                  class="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm font-medium outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none" 
                  placeholder="Tell us about yourself..."
                ></textarea>
                <p class="text-xs text-slate-500 dark:text-slate-400">Brief description for your profile</p>
              </div>
            </div>
            <div class="flex justify-end pt-6 border-t border-slate-200 dark:border-slate-700">
              <button 
                type="submit" 
                :disabled="profileSaving"
                class="rounded-lg bg-primary px-8 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm hover:shadow-md"
              >
                {{ profileSaving ? 'Saving...' : 'Save Changes' }}
              </button>
            </div>
          </form>
        </div>

        <!-- Security -->
        <div v-if="activeTab === 'security'" class="premium-card p-8">
          <form @submit.prevent="updatePassword" class="max-w-md space-y-6">
            <div>
              <h2 class="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-6">Change Password</h2>
              <p class="text-xs text-slate-500 dark:text-slate-400 mb-6">Ensure your account is using a long, random password to stay secure.</p>
            </div>
            
            <div v-for="field in [
              { label: 'Current Password', model: 'current', placeholder: 'Enter current password' },
              { label: 'New Password', model: 'new', placeholder: 'Enter new password' },
              { label: 'Confirm New Password', model: 'confirm', placeholder: 'Re-enter new password' }
            ]" :key="field.label" class="space-y-2">
              <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300">{{ field.label }}</label>
              <input 
                v-model="passwordForm[field.model]" 
                type="password" 
                class="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm font-medium outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" 
                :placeholder="field.placeholder"
              />
            </div>
            
            <div v-if="passwordError" class="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
              <p class="text-xs font-medium text-red-600 dark:text-red-400">{{ passwordError }}</p>
            </div>
            
            <div class="flex justify-end pt-4">
              <button 
                type="submit" 
                :disabled="passwordSaving"
                class="rounded-lg bg-primary px-8 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm hover:shadow-md"
              >
                {{ passwordSaving ? 'Updating...' : 'Update Password' }}
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  </div>
</template>