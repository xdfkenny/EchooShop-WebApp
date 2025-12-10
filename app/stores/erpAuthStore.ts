import { defineStore } from 'pinia'

// Types
export interface Permission {
  id: string
  name: string
  description: string
  module: string
  action: string
}

export interface Order {
  id: string
  status: string
  total: number
  date: string
  customer: string
}

export interface CustomerProfile {
  id: string
  name: string
  email: string
  phone: string
}

interface ERPAuthState {
  userType: 'guest' | 'customer' | 'worker'
  
  customerSession: {
    id: string
    profile: CustomerProfile | null
    orderHistory: Order[]
    allowedCurrency: string
  }
  
  workerSession: {
    isActive: boolean
    role: string
    permissions: Permission[]
    allowedModules: string[]
    secureToken: string
    refreshToken: string
    sessionExpiry: number
    userId: string
    userName: string
  }
  
  securityAudit: {
    loginAttempts: number
    lastPermissionCheck: number
    deviceFingerprint: string
    ipAddress: string
  }
  
  isLoading: boolean
  errorMessage: string | null
}

export const useERPAuthStore = defineStore('erpAuth', {
  state: (): ERPAuthState => ({
    userType: 'guest',
    
    customerSession: {
      id: '',
      profile: null,
      orderHistory: [],
      allowedCurrency: 'CNY'
    },
    
    workerSession: {
      isActive: false,
      role: '',
      permissions: [],
      allowedModules: [],
      secureToken: '',
      refreshToken: '',
      sessionExpiry: 0,
      userId: '',
      userName: ''
    },
    
    securityAudit: {
      loginAttempts: 0,
      lastPermissionCheck: 0,
      deviceFingerprint: '',
      ipAddress: ''
    },
    
    isLoading: false,
    errorMessage: null
  }),

  getters: {
    // Check if user is authenticated as worker
    isWorker: (state) => state.userType === 'worker' && state.workerSession.isActive,
    
    // Check if user is authenticated as customer
    isCustomer: (state) => state.userType === 'customer',
    
    // Check if user is guest
    isGuest: (state) => state.userType === 'guest',
    
    // Get user permissions
    userPermissions: (state) => state.workerSession.permissions,
    
    // Get allowed modules
    allowedModules: (state) => state.workerSession.allowedModules
  },

  actions: {
    // Initialize the auth store
    async initialize() {
      // Load session from localStorage if available
      if (typeof window !== 'undefined') {
        const savedSession = localStorage.getItem('erp_session')
        if (savedSession) {
          try {
            const session = JSON.parse(savedSession)
            this.userType = session.userType || 'guest'
            this.workerSession = session.workerSession || this.workerSession
            this.customerSession = session.customerSession || this.customerSession
          } catch (error) {
            console.error('Failed to load session:', error)
          }
        }
      }
    },

    // Worker login
    async workerLogin(credentials: { username: string; password: string }) {
      try {
        // Mock authentication - replace with real API call
        if (credentials.username === 'admin' && credentials.password === 'admin123') {
          this.userType = 'worker'
          this.workerSession = {
            isActive: true,
            role: 'admin',
            permissions: [
              { id: '1', name: 'product:view', description: 'View products', module: 'product', action: 'view' },
              { id: '2', name: 'product:edit', description: 'Edit products', module: 'product', action: 'edit' },
              { id: '3', name: 'order:view', description: 'View orders', module: 'order', action: 'view' },
              { id: '4', name: 'order:edit', description: 'Edit orders', module: 'order', action: 'edit' }
            ],
            allowedModules: ['product', 'order', 'inventory', 'settings'],
            secureToken: 'mock_token_' + Date.now(),
            refreshToken: 'mock_refresh_' + Date.now(),
            sessionExpiry: Date.now() + (24 * 60 * 60 * 1000), // 24 hours
            userId: '1',
            userName: credentials.username
          }
          
          this.saveSession()
          return { success: true }
        } else {
          this.securityAudit.loginAttempts++
          return { success: false, error: 'Invalid credentials' }
        }
      } catch (error) {
        return { success: false, error: 'Login failed' }
      }
    },

    // Customer login
    async customerLogin(credentials: { email: string; password: string }) {
      try {
        // Mock authentication - replace with real API call
        if (credentials.email === 'customer@example.com' && credentials.password === 'password') {
          this.userType = 'customer'
          this.customerSession = {
            id: 'customer_1',
            profile: {
              id: 'customer_1',
              name: 'John Doe',
              email: credentials.email,
              phone: '+1234567890'
            },
            orderHistory: [],
            allowedCurrency: 'CNY'
          }
          
          this.saveSession()
          return { success: true }
        } else {
          return { success: false, error: 'Invalid credentials' }
        }
      } catch (error) {
        return { success: false, error: 'Login failed' }
      }
    },

    // Logout
    logout() {
      this.userType = 'guest'
      this.workerSession = {
        isActive: false,
        role: '',
        permissions: [],
        allowedModules: [],
        secureToken: '',
        refreshToken: '',
        sessionExpiry: 0,
        userId: '',
        userName: ''
      }
      this.customerSession = {
        id: '',
        profile: null,
        orderHistory: [],
        allowedCurrency: 'CNY'
      }
      
      if (typeof window !== 'undefined') {
        localStorage.removeItem('erp_session')
      }
    },

    // Check session validity
    async checkSessionValidity(): Promise<boolean> {
      if (this.userType === 'worker' && this.workerSession.isActive) {
        return Date.now() < this.workerSession.sessionExpiry
      }
      return false
    },

    // Check if user has specific permission
    hasPermission(permission: string): boolean {
      return this.workerSession.permissions.some(p => p.name === permission)
    },

    // Check if user has any of the specified permissions
    hasAnyPermission(permissions: string[]): boolean {
      return permissions.some(permission => this.hasPermission(permission))
    },

    // Check if user can access a module
    canAccessModule(module: string): boolean {
      return this.workerSession.allowedModules.includes(module)
    },

    // Save session to localStorage
    saveSession() {
      if (typeof window !== 'undefined') {
        localStorage.setItem('erp_session', JSON.stringify({
          userType: this.userType,
          workerSession: this.workerSession,
          customerSession: this.customerSession
        }))
      }
    },

    // Refresh token
    async refreshToken(): Promise<boolean> {
      try {
        // Mock token refresh - replace with real API call
        this.workerSession.secureToken = 'refreshed_token_' + Date.now()
        this.workerSession.sessionExpiry = Date.now() + (24 * 60 * 60 * 1000)
        this.saveSession()
        return true
      } catch (error) {
        return false
      }
    },

    // Worker logout
    logoutWorker() {
      this.userType = 'guest'
      this.workerSession = {
        isActive: false,
        role: '',
        permissions: [],
        allowedModules: [],
        secureToken: '',
        refreshToken: '',
        sessionExpiry: 0,
        userId: '',
        userName: ''
      }
      
      if (typeof window !== 'undefined') {
        localStorage.removeItem('erp_session')
      }
    },

    // Save to storage (alias for saveSession)
    saveToStorage() {
      this.saveSession()
    }
  }
})
