import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { fetchCategories, fetchCategoryById, fetchRootCategories, fetchSubcategories } from '@/services/categoryService'

export const useCategoryStore = defineStore('category', () => {
  const categories = ref([])
  const currentCategory = ref(null)
  const rootCategories = ref([])
  const loading = ref(false)
  const error = ref(null)

  const categoryCount = computed(() => categories.value.length)

  async function loadCategories(params = {}) {
    loading.value = true
    error.value = null
    
    try {
      const response = await fetchCategories(params)
      categories.value = response.data
      return response
    } catch (err) {
      error.value = err.message || 'Failed to load categories'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function loadCategoryById(id) {
    loading.value = true
    error.value = null
    
    try {
      const response = await fetchCategoryById(id)
      currentCategory.value = response.data
      return response
    } catch (err) {
      error.value = err.message || 'Failed to load category'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function loadRootCategories() {
    loading.value = true
    error.value = null
    
    try {
      const response = await fetchRootCategories()
      rootCategories.value = response.data
      return response
    } catch (err) {
      error.value = err.message || 'Failed to load root categories'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function loadSubcategories(parentId) {
    loading.value = true
    error.value = null
    
    try {
      const response = await fetchSubcategories(parentId)
      return response
    } catch (err) {
      error.value = err.message || 'Failed to load subcategories'
      throw err
    } finally {
      loading.value = false
    }
  }

  function clearCurrentCategory() {
    currentCategory.value = null
  }

  function clearError() {
    error.value = null
  }

  return {
    categories,
    currentCategory,
    rootCategories,
    loading,
    error,
    categoryCount,
    loadCategories,
    loadCategoryById,
    loadRootCategories,
    loadSubcategories,
    clearCurrentCategory,
    clearError,
  }
})