// API Service for UName ERP Backend Integration
import type { 
  Product, 
  Order, 
  User, 
  Customer, 
  Currency, 
  AuthResponse,
  Permission,
  LoginCredentials,
  CreateCustomerDto,
  CreateOrderDto,
  QueryProductDto,
  SmartSearchProductDto,
  QueryOrderDto
} from '~/types/api'

const API_BASE_URL = process.env.NUXT_PUBLIC_API_URL || 'http://localhost:3000'

class ApiService {
  private baseURL: string
  private accessToken: string | null = null
  private refreshToken: string | null = null

  constructor() {
    this.baseURL = API_BASE_URL
    this.loadTokensFromStorage()
  }

  // Token Management
  private loadTokensFromStorage() {
    if (typeof window !== 'undefined') {
      this.accessToken = localStorage.getItem('access_token')
      this.refreshToken = localStorage.getItem('refresh_token')
    }
  }

  private saveTokensToStorage(accessToken: string, refreshToken: string) {
    if (typeof window !== 'undefined') {
      localStorage.setItem('access_token', accessToken)
      localStorage.setItem('refresh_token', refreshToken)
    }
  }

  private clearTokensFromStorage() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('access_token')
      localStorage.removeItem('refresh_token')
    }
  }

  // HTTP Helper Methods
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`
    
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    }

    // Add any additional headers from options
    if (options.headers) {
      Object.assign(headers, options.headers)
    }

    if (this.accessToken) {
      (headers as Record<string, string>)['Authorization'] = `Bearer ${this.accessToken}`
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      })

    // Handle 401 Unauthorized - try to refresh token
      if (response.status === 401 && this.refreshToken) {
        const refreshed = await this.refreshAccessToken()
        if (refreshed) {
          // Retry the original request with new token
          const retryHeaders = new Headers(headers)
          retryHeaders.set('Authorization', `Bearer ${this.accessToken}`)
          return fetch(url, { ...options, headers: retryHeaders }).then(res => res.json())
        }
      }

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`)
      }

      return await response.json()
    } catch (error) {
      console.error('API Request failed:', error)
      throw error
    }
  }

  async refreshAccessToken(): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseURL}/auth/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          refreshToken: this.refreshToken,
        }),
      })

      if (response.ok) {
        const data: AuthResponse = await response.json()
        this.accessToken = data.accessToken
        this.refreshToken = data.refreshToken
        this.saveTokensToStorage(data.accessToken, data.refreshToken)
        return true
      }
    } catch (error) {
      console.error('Token refresh failed:', error)
    }

    // If refresh fails, clear tokens and force re-login
    this.clearTokensFromStorage()
    return false
  }

  // Authentication Methods
  async login(username: string, password: string): Promise<AuthResponse> {
    const response = await this.request<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    })

    this.accessToken = response.accessToken
    this.refreshToken = response.refreshToken
    this.saveTokensToStorage(response.accessToken, response.refreshToken)

    return response
  }

  async register(userData: Partial<User>): Promise<AuthResponse> {
    const response = await this.request<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    })

    this.accessToken = response.accessToken
    this.refreshToken = response.refreshToken
    this.saveTokensToStorage(response.accessToken, response.refreshToken)

    return response
  }

  async logout(): Promise<void> {
    try {
      await this.request('/auth/logout', {
        method: 'POST',
      })
    } finally {
      this.clearTokensFromStorage()
      this.accessToken = null
      this.refreshToken = null
    }
  }

  // User Management
  async getCurrentUser(): Promise<User> {
    return this.request<User>('/users/me')
  }

  async updateUser(userId: string, userData: Partial<User>): Promise<User> {
    return this.request<User>(`/users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    })
  }

  async getUsers(params?: { page?: number; limit?: number }): Promise<{ users: User[]; total: number }> {
    const queryParams = new URLSearchParams(params as any).toString()
    return this.request<{ users: User[]; total: number }>(`/users?${queryParams}`)
  }

  // Product Management
  async getProducts(params?: {
    page?: number
    limit?: number
    category?: string
    search?: string
  }): Promise<{ products: Product[]; total: number }> {
    const queryParams = new URLSearchParams(params as any).toString()
    return this.request<{ products: Product[]; total: number }>(`/products?${queryParams}`)
  }

  async getProduct(productId: string): Promise<Product> {
    return this.request<Product>(`/products/${productId}`)
  }

  async createProduct(productData: Partial<Product>): Promise<Product> {
    return this.request<Product>('/products', {
      method: 'POST',
      body: JSON.stringify(productData),
    })
  }

  async updateProduct(productId: string, productData: Partial<Product>): Promise<Product> {
    return this.request<Product>(`/products/${productId}`, {
      method: 'PUT',
      body: JSON.stringify(productData),
    })
  }

  async deleteProduct(productId: string): Promise<void> {
    return this.request(`/products/${productId}`, {
      method: 'DELETE',
    })
  }

  // Product Categories
  async getCategories(): Promise<any[]> {
    return this.request<any[]>('/products/categories')
  }

  async createCategory(categoryData: any): Promise<any> {
    return this.request<any>('/products/categories', {
      method: 'POST',
      body: JSON.stringify(categoryData),
    })
  }

  // Order Management
  async getOrders(params?: {
    page?: number
    limit?: number
    status?: string
    customerId?: string
  }): Promise<{ orders: Order[]; total: number }> {
    const queryParams = new URLSearchParams(params as any).toString()
    return this.request<{ orders: Order[]; total: number }>(`/orders?${queryParams}`)
  }

  async getOrder(orderId: string): Promise<Order> {
    return this.request<Order>(`/orders/${orderId}`)
  }

  async createOrder(orderData: CreateOrderDto): Promise<Order> {
    return this.request<Order>('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    })
  }

  async updateOrder(orderId: string, orderData: Partial<Order>): Promise<Order> {
    return this.request<Order>(`/orders/${orderId}`, {
      method: 'PUT',
      body: JSON.stringify(orderData),
    })
  }

  async settleOrder(orderId: string, paymentData: any): Promise<Order> {
    return this.request<Order>(`/orders/${orderId}/settle`, {
      method: 'POST',
      body: JSON.stringify(paymentData),
    })
  }

  // Customer Management
  async getCustomers(params?: {
    page?: number
    limit?: number
    search?: string
  }): Promise<{ customers: Customer[]; total: number }> {
    const queryParams = new URLSearchParams(params as any).toString()
    return this.request<{ customers: Customer[]; total: number }>(`/customers?${queryParams}`)
  }

  async getCustomer(customerId: string): Promise<Customer> {
    return this.request<Customer>(`/customers/${customerId}`)
  }

  async createCustomer(customerData: Partial<Customer>): Promise<Customer> {
    return this.request<Customer>('/customers', {
      method: 'POST',
      body: JSON.stringify(customerData),
    })
  }

  async updateCustomer(customerId: string, customerData: Partial<Customer>): Promise<Customer> {
    return this.request<Customer>(`/customers/${customerId}`, {
      method: 'PUT',
      body: JSON.stringify(customerData),
    })
  }

  // Currency Management
  async getCurrencies(): Promise<Currency[]> {
    return this.request<Currency[]>('/currency')
  }

  async getExchangeRates(): Promise<any> {
    return this.request<any>('/currency/exchange-rates')
  }

  async updateExchangeRates(): Promise<any> {
    return this.request<any>('/currency/exchange-rates', {
      method: 'POST',
    })
  }

  // Permission Management
  async getPermissions(): Promise<Permission[]> {
    return this.request<Permission[]>('/permissions')
  }

  async getUserPermissions(userId: string): Promise<Permission[]> {
    return this.request<Permission[]>(`/permissions/user/${userId}`)
  }

  // Settings
  async getSettings(): Promise<any> {
    return this.request<any>('/settings')
  }

  async updateSettings(settings: any): Promise<any> {
    return this.request<any>('/settings', {
      method: 'PUT',
      body: JSON.stringify(settings),
    })
  }

  // File Upload
  async uploadFile(file: File, type: string = 'general'): Promise<{ url: string; id: string }> {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('type', type)

    const response = await fetch(`${this.baseURL}/upload`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.accessToken}`,
      },
      body: formData,
    })

    if (!response.ok) {
      throw new Error(`Upload failed: ${response.statusText}`)
    }

    return response.json()
  }

  // Print/Export
  async generateDocument(type: string, data: any, format: 'pdf' | 'excel' | 'csv' = 'pdf'): Promise<Blob> {
    const response = await fetch(`${this.baseURL}/print/${type}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.accessToken}`,
      },
      body: JSON.stringify({ ...data, format }),
    })

    if (!response.ok) {
      throw new Error(`Document generation failed: ${response.statusText}`)
    }

    return response.blob()
  }

  // Logs
  async getLogs(params?: {
    page?: number
    limit?: number
    level?: string
    startDate?: string
    endDate?: string
  }): Promise<{ logs: any[]; total: number }> {
    const queryParams = new URLSearchParams(params as any).toString()
    return this.request<{ logs: any[]; total: number }>(`/logs?${queryParams}`)
  }

  // Health Check
  async healthCheck(): Promise<{ status: string; timestamp: string }> {
    return this.request<{ status: string; timestamp: string }>('/health')
  }
}

// Export singleton instance
export const apiService = new ApiService()
export default apiService
