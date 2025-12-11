import { defineStore } from 'pinia'
import { apiService } from '~/services/apiService'
import type { User, AuthResponse, LoginCredentials } from '~/types/api'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as User | null,
    accessToken: null as string | null,
    refreshToken: null as string | null,
    isAuthenticated: false,
    isLoading: false,
    error: null as string | null,
  }),

  getters: {
    currentUser: (state) => state.user,
    isLoggedIn: (state) => state.isAuthenticated && !!state.accessToken,
    userName: (state) => state.user?.name || '',
    userRole: (state) => state.user?.role || '',
    userPermissions: (state) => state.user?.permissions || [],
  },

  actions: {
    // Initialize auth state from localStorage
    initializeAuth() {
      if (typeof window !== 'undefined') {
        const accessToken = localStorage.getItem('access_token')
        const refreshToken = localStorage.getItem('refresh_token')
        
        if (accessToken && refreshToken) {
          this.accessToken = accessToken
          this.refreshToken = refreshToken
          this.isAuthenticated = true
          
          // Verify token by fetching current user
          this.fetchCurrentUser().catch(() => {
            // If token is invalid, clear auth state
            this.clearAuth()
          })
        }
      }
    },

    // Login with username and password
    async login(credentials: LoginCredentials): Promise<AuthResponse> {
      this.isLoading = true
      this.error = null

      try {
        const response = await apiService.login(credentials.username, credentials.password)
        
        this.accessToken = response.accessToken
        this.refreshToken = response.refreshToken
        this.user = response.user
        this.isAuthenticated = true
        
        // Save tokens to localStorage
        if (typeof window !== 'undefined') {
          localStorage.setItem('access_token', response.accessToken)
          localStorage.setItem('refresh_token', response.refreshToken)
        }

        return response
      } catch (error: any) {
        this.error = error.message || 'Login failed'
        throw error
      } finally {
        this.isLoading = false
      }
    },

    // Register new user/customer
    async register(userData: any): Promise<AuthResponse> {
      this.isLoading = true
      this.error = null

      try {
        const response = await apiService.register(userData)
        
        this.accessToken = response.accessToken
        this.refreshToken = response.refreshToken
        this.user = response.user
        this.isAuthenticated = true
        
        // Save tokens to localStorage
        if (typeof window !== 'undefined') {
          localStorage.setItem('access_token', response.accessToken)
          localStorage.setItem('refresh_token', response.refreshToken)
        }

        return response
      } catch (error: any) {
        this.error = error.message || 'Registration failed'
        throw error
      } finally {
        this.isLoading = false
      }
    },

    // Logout user
    async logout(): Promise<void> {
      this.isLoading = true

      try {
        await apiService.logout()
      } catch (error) {
        // Continue with logout even if API call fails
        console.error('Logout API call failed:', error)
      } finally {
        this.clearAuth()
        this.isLoading = false
      }
    },

    // Clear auth state
    clearAuth() {
      this.user = null
      this.accessToken = null
      this.refreshToken = null
      this.isAuthenticated = false
      this.error = null

      // Clear localStorage
      if (typeof window !== 'undefined') {
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
      }
    },

    // Fetch current user details
    async fetchCurrentUser(): Promise<User> {
      if (!this.accessToken) {
        throw new Error('No access token available')
      }

      try {
        const user = await apiService.getCurrentUser()
        this.user = user
        return user
      } catch (error) {
        // If token is expired or invalid, clear auth state
        this.clearAuth()
        throw error
      }
    },

    // Update user profile
    async updateProfile(userData: Partial<User>): Promise<User> {
      if (!this.user) {
        throw new Error('No user logged in')
      }

      this.isLoading = true
      this.error = null

      try {
        const updatedUser = await apiService.updateUser(this.user.id, userData)
        this.user = updatedUser
        return updatedUser
      } catch (error: any) {
        this.error = error.message || 'Profile update failed'
        throw error
      } finally {
        this.isLoading = false
      }
    },

    // Refresh access token
    async refreshTokens(): Promise<boolean> {
      if (!this.refreshToken) {
        return false
      }

      try {
        // The API service handles token refresh automatically
        // This method is mainly for manual refresh triggers
        const response = await apiService.refreshAccessToken()
        
        if (response) {
          return true
        } else {
          this.clearAuth()
          return false
        }
      } catch (error) {
        this.clearAuth()
        return false
      }
    },

    // Check if user has specific permission
    hasPermission(permission: string): boolean {
      if (!this.user || !this.user.permissions) {
        return false
      }
      
      return this.user.permissions.some(p => p.name === permission)
    },

    // Check if user has specific role
    hasRole(role: string): boolean {
      return this.user?.role === role
    },

    // Check if user is admin
    isAdmin(): boolean {
      return this.hasRole('admin') || this.hasRole('super_admin')
    },

    // Set error message
    setError(message: string) {
      this.error = message
    },

    // Clear error message
    clearError() {
      this.error = null
    },
  },

  persist: {
    key: 'auth-store',
    storage: typeof window !== 'undefined' ? localStorage : undefined,
    pick: ['user', 'accessToken', 'refreshToken', 'isAuthenticated'],
  },
})
