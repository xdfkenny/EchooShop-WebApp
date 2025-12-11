import { ref, computed } from 'vue'
import { apiService } from '~/services/apiService'
import { useAuthStore } from '~/stores/authStore'
import type { Customer, CreateCustomerDto, Address } from '~/types/api'

// Customer state management
const customers = ref<Customer[]>([])
const currentCustomer = ref<Customer | null>(null)
const isLoading = ref(false)
const error = ref<string | null>(null)
const pagination = ref({
  page: 1,
  limit: 20,
  total: 0,
  totalPages: 0
})

// Computed properties
const getCustomers = computed(() => customers.value)
const getCurrentCustomer = computed(() => currentCustomer.value)
const getIsLoading = computed(() => isLoading.value)
const getError = computed(() => error.value)
const getPagination = computed(() => pagination.value)

// Main customer function
export function useCustomer() {
  const authStore = useAuthStore()
  
  // Load customers with pagination
  async function loadCustomers(params: {
    page?: number
    limit?: number
    search?: string
  } = {}) {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await apiService.getCustomers(params)
      customers.value = response.customers
      pagination.value = {
        page: params.page || 1,
        limit: params.limit || 20,
        total: response.total,
        totalPages: Math.ceil(response.total / (params.limit || 20))
      }
      
      return response
    } catch (err: any) {
      error.value = err.message || 'Failed to load customers'
      throw err
    } finally {
      isLoading.value = false
    }
  }
  
  // Get customer by ID
  async function getCustomerById(customerId: string): Promise<Customer | null> {
    isLoading.value = true
    error.value = null
    
    try {
      const customer = await apiService.getCustomer(customerId)
      currentCustomer.value = customer
      return customer
    } catch (err: any) {
      error.value = err.message || 'Failed to load customer'
      return null
    } finally {
      isLoading.value = false
    }
  }
  
  // Create new customer
  async function createCustomer(customerData: CreateCustomerDto): Promise<Customer> {
    isLoading.value = true
    error.value = null
    
    try {
      const customer = await apiService.createCustomer(customerData)
      customers.value.unshift(customer)
      return customer
    } catch (err: any) {
      error.value = err.message || 'Failed to create customer'
      throw err
    } finally {
      isLoading.value = false
    }
  }
  
  // Update customer
  async function updateCustomer(customerId: string, customerData: Partial<Customer>): Promise<Customer> {
    isLoading.value = true
    error.value = null
    
    try {
      const updatedCustomer = await apiService.updateCustomer(customerId, customerData)
      
      // Update in the list
      const index = customers.value.findIndex(c => c.id === customerId)
      if (index !== -1) {
        customers.value[index] = updatedCustomer
      }
      
      // Update current customer if it's the same
      if (currentCustomer.value?.id === customerId) {
        currentCustomer.value = updatedCustomer
      }
      
      return updatedCustomer
    } catch (err: any) {
      error.value = err.message || 'Failed to update customer'
      throw err
    } finally {
      isLoading.value = false
    }
  }
  
  // Update current customer profile (for logged-in user)
  async function updateProfile(profileData: {
    name?: string
    email?: string
    phone?: string
    address?: Partial<Address>
  }) {
    if (!authStore.currentUser) {
      throw new Error('User not authenticated')
    }
    
    // For now, we assume the user is also a customer
    // In a real implementation, we'd need to link users to customers
    const customerId = authStore.currentUser.id
    
    // Convert Partial<Address> to proper Address type if provided
    let updateData: Partial<Customer> = {
      name: profileData.name,
      email: profileData.email,
      phone: profileData.phone
    }
    
    if (profileData.address) {
      updateData.address = {
        street: profileData.address.street || '',
        city: profileData.address.city || '',
        state: profileData.address.state,
        postalCode: profileData.address.postalCode,
        country: profileData.address.country || ''
      }
    }
    
    return updateCustomer(customerId, updateData)
  }
  
  // Get customer's order history
  async function getCustomerOrders(customerId: string, params?: {
    page?: number
    limit?: number
    status?: string
    startDate?: string
    endDate?: string
  }) {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await apiService.getOrders({
        customerId,
        ...params
      })
      
      return response
    } catch (err: any) {
      error.value = err.message || 'Failed to load customer orders'
      throw err
    } finally {
      isLoading.value = false
    }
  }
  
  // Search customers
  async function searchCustomers(query: string, params: {
    page?: number
    limit?: number
  } = {}) {
    return loadCustomers({
      search: query,
      ...params
    })
  }
  
  // Format customer address
  function formatAddress(address?: Address): string {
    if (!address) return 'No address'
    
    const parts = [
      address.street,
      address.city,
      address.state,
      address.postalCode,
      address.country
    ].filter(Boolean)
    
    return parts.join(', ')
  }
  
  // Validate customer data
  function validateCustomerData(data: Partial<Customer | CreateCustomerDto>): { isValid: boolean; errors: string[] } {
    const errors: string[] = []
    
    if (!data.name || data.name.trim().length < 2) {
      errors.push('Name must be at least 2 characters long')
    }
    
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      errors.push('Invalid email format')
    }
    
    if (data.phone && !/^[\d\s\-\+\(\)]+$/.test(data.phone)) {
      errors.push('Invalid phone number format')
    }
    
    if (data.creditLimit !== undefined && (data.creditLimit < 0 || !isFinite(data.creditLimit))) {
      errors.push('Credit limit must be a positive number')
    }
    
    return {
      isValid: errors.length === 0,
      errors
    }
  }
  
  // Get customer statistics
  function getCustomerStats(customer: Customer) {
    return {
      totalPurchases: customer.totalPurchases || 0,
      lastPurchaseDate: customer.lastPurchaseAt ? new Date(customer.lastPurchaseAt) : null,
      currentBalance: customer.currentBalance || 0,
      creditUtilization: customer.creditLimit ? ((customer.currentBalance || 0) / customer.creditLimit) * 100 : 0,
      isActive: customer.isActive
    }
  }
  
  // Clear error
  function clearError() {
    error.value = null
  }
  
  // Reset state
  function resetState() {
    customers.value = []
    currentCustomer.value = null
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
    customers: getCustomers,
    currentCustomer: getCurrentCustomer,
    isLoading: getIsLoading,
    error: getError,
    pagination: getPagination,
    
    // Actions
    loadCustomers,
    getCustomerById,
    createCustomer,
    updateCustomer,
    updateProfile,
    getCustomerOrders,
    searchCustomers,
    formatAddress,
    validateCustomerData,
    getCustomerStats,
    clearError,
    resetState
  }
}

// Export customer utility functions
export function formatCustomerName(customer: Customer): string {
  return customer.name.trim()
}

export function formatCustomerEmail(customer: Customer): string {
  return customer.email || 'No email'
}

export function formatCustomerPhone(customer: Customer): string {
  return customer.phone || 'No phone'
}

export function getCustomerInitials(customer: Customer): string {
  return customer.name
    .split(' ')
    .map(word => word.charAt(0).toUpperCase())
    .slice(0, 2)
    .join('')
}

export function isCustomerActive(customer: Customer): boolean {
  return customer.isActive
}

export function getCustomerCreditStatus(customer: Customer): {
  status: 'good' | 'warning' | 'danger'
  message: string
} {
  const creditLimit = customer.creditLimit || 0
  const currentBalance = customer.currentBalance || 0
  
  if (!creditLimit || currentBalance === 0) {
    return { status: 'good', message: 'No credit limit' }
  }
  
  const utilization = (currentBalance / creditLimit) * 100
  
  if (utilization >= 90) {
    return { status: 'danger', message: 'Credit limit nearly reached' }
  } else if (utilization >= 70) {
    return { status: 'warning', message: 'High credit utilization' }
  } else {
    return { status: 'good', message: 'Healthy credit usage' }
  }
}
