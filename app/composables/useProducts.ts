import { ref, computed } from 'vue'
import { apiService } from '~/services/apiService'
import type { Product, ProductCategory, ProductFilters, PaginatedResponse, QueryProductDto } from '~/types/api'

// Product state management
const products = ref<Product[]>([])
const categories = ref<ProductCategory[]>([])
const featuredProducts = ref<Product[]>([])
const isLoading = ref(false)
const error = ref<string | null>(null)
const pagination = ref({
  page: 1,
  limit: 20,
  total: 0,
  totalPages: 0
})

// Computed properties
const getProducts = computed(() => products.value)
const getCategories = computed(() => categories.value)
const getFeaturedProducts = computed(() => featuredProducts.value)
const getIsLoading = computed(() => isLoading.value)
const getError = computed(() => error.value)
const getPagination = computed(() => pagination.value)

// Main products function
export function useProducts() {
  
  // Load products with filters and pagination
  async function loadProducts(filters: ProductFilters = {}): Promise<PaginatedResponse<Product>> {
    isLoading.value = true
    error.value = null
    
    try {
      const queryParams: QueryProductDto = {
        page: filters.page || pagination.value.page,
        limit: filters.limit || pagination.value.limit,
        search: filters.search,
        categoryId: filters.category
      }
      
      const response = await apiService.getProducts(queryParams)
      
      products.value = response.products
      pagination.value = {
        page: filters.page || pagination.value.page,
        limit: filters.limit || pagination.value.limit,
        total: response.total,
        totalPages: Math.ceil(response.total / (filters.limit || pagination.value.limit))
      }
      
      return {
        data: response.products,
        total: response.total,
        page: filters.page || pagination.value.page,
        limit: filters.limit || pagination.value.limit,
        totalPages: pagination.value.totalPages
      }
    } catch (err: any) {
      error.value = err.message || 'Failed to load products'
      throw err
    } finally {
      isLoading.value = false
    }
  }
  
  // Load product by ID
  async function getProductById(id: string): Promise<Product | null> {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await apiService.getProduct(id)
      return response
    } catch (err: any) {
      error.value = err.message || 'Failed to load product'
      return null
    } finally {
      isLoading.value = false
    }
  }
  
  // Load product categories
  async function loadCategories(): Promise<ProductCategory[]> {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await apiService.getCategories()
      categories.value = response
      return response
    } catch (err: any) {
      error.value = err.message || 'Failed to load categories'
      return []
    } finally {
      isLoading.value = false
    }
  }
  
  // Load featured products (using a simple filter for now)
  async function loadFeaturedProducts(limit = 8): Promise<Product[]> {
    isLoading.value = true
    error.value = null
    
    try {
      // For now, get the first products as featured
      // In a real implementation, this would use a specific endpoint or filter
      const response = await apiService.getProducts({ page: 1, limit })
      featuredProducts.value = response.products.slice(0, limit)
      return response.products.slice(0, limit)
    } catch (err: any) {
      error.value = err.message || 'Failed to load featured products'
      return []
    } finally {
      isLoading.value = false
    }
  }
  
  // Search products
  async function searchProducts(query: string, filters: ProductFilters = {}): Promise<PaginatedResponse<Product>> {
    return loadProducts({
      ...filters,
      search: query
    })
  }
  
  // Get products by category
  async function getProductsByCategory(categoryId: string, filters: ProductFilters = {}): Promise<PaginatedResponse<Product>> {
    return loadProducts({
      ...filters,
      category: categoryId
    })
  }
  
  // Get related products (mock implementation for now)
  async function getRelatedProducts(productId: string, limit = 4): Promise<Product[]> {
    isLoading.value = true
    error.value = null
    
    try {
      // For now, return random products as related
      // In a real implementation, this would use a specific endpoint
      const response = await apiService.getProducts({ page: 1, limit: limit * 2 })
      return response.products.filter(p => p.id !== productId).slice(0, limit)
    } catch (err: any) {
      error.value = err.message || 'Failed to load related products'
      return []
    } finally {
      isLoading.value = false
    }
  }
  
  // Filter products locally (for performance with already loaded data)
  function filterProducts(filters: ProductFilters): Product[] {
    let filtered = [...products.value]
    
    if (filters.category) {
      filtered = filtered.filter(p => p.category.id === filters.category)
    }
    
    if (filters.minPrice !== undefined) {
      filtered = filtered.filter(p => p.prices.retail >= (filters.minPrice || 0))
    }
    
    if (filters.maxPrice !== undefined) {
      filtered = filtered.filter(p => p.prices.retail <= (filters.maxPrice || Infinity))
    }
    
    if (filters.inStock) {
      filtered = filtered.filter(p => p.inventory.available > 0)
    }
    
    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchLower) ||
        p.description?.toLowerCase().includes(searchLower) ||
        p.sku?.toLowerCase().includes(searchLower)
      )
    }
    
    // Sorting
    if (filters.sortBy) {
      filtered.sort((a, b) => {
        let aValue: any
        let bValue: any
        
        switch (filters.sortBy) {
          case 'name':
            aValue = a.name.toLowerCase()
            bValue = b.name.toLowerCase()
            break
          case 'price':
            aValue = a.prices.retail
            bValue = b.prices.retail
            break
          case 'createdAt':
            aValue = new Date(a.createdAt).getTime()
            bValue = new Date(b.createdAt).getTime()
            break
          default:
            aValue = a.name
            bValue = b.name
        }
        
        if (filters.sortOrder === 'desc') {
          return aValue > bValue ? -1 : aValue < bValue ? 1 : 0
        } else {
          return aValue > bValue ? 1 : aValue < bValue ? -1 : 0
        }
      })
    }
    
    return filtered
  }
  
  // Get product price based on user type/currency
  function getProductPrice(product: Product, priceType: 'retail' | 'wholesale' | 'box' | 'member' = 'retail'): number {
    return product.prices[priceType]
  }
  
  // Check if product is in stock
  function isInStock(product: Product): boolean {
    return product.inventory.available > 0 && product.status === 'active'
  }
  
  // Get discount percentage (mock implementation)
  function getDiscountPercentage(product: Product): number {
    // This would be implemented when there's a sale/promotion system
    return 0
  }
  
  // Clear error
  function clearError() {
    error.value = null
  }
  
  // Reset state
  function resetState() {
    products.value = []
    categories.value = []
    featuredProducts.value = []
    error.value = null
    pagination.value = {
      page: 1,
      limit: 20,
      total: 0,
      totalPages: 0
    }
  }
  
  return {
    // State
    products: getProducts,
    categories: getCategories,
    featuredProducts: getFeaturedProducts,
    isLoading: getIsLoading,
    error: getError,
    pagination: getPagination,
    
    // Actions
    loadProducts,
    getProductById,
    loadCategories,
    loadFeaturedProducts,
    searchProducts,
    getProductsByCategory,
    getRelatedProducts,
    filterProducts,
    getProductPrice,
    isInStock,
    getDiscountPercentage,
    clearError,
    resetState
  }
}

// Export a simple product utility function
export function formatProductPrice(price: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency
  }).format(price)
}

// Export product validation utilities
export function isValidProduct(product: any): product is Product {
  return (
    typeof product === 'object' &&
    typeof product.id === 'string' &&
    typeof product.name === 'string' &&
    typeof product.sku === 'string' &&
    typeof product.prices === 'object' &&
    typeof product.inventory === 'object' &&
    typeof product.status === 'string'
  )
}
