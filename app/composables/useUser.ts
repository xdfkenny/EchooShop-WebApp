import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// User type definition
export interface User {
  id: number
  firstName: string
  lastName: string
  email: string
  phone?: string
  avatar?: string
  createdAt: string
  lastLogin?: string
}

// Auth state interface
export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

export const useUserStore = defineStore('user', {
  state: (): AuthState => ({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: false,
    error: null
  }),

  getters: {
    currentUser: (state) => state.user,
    isLoggedIn: (state) => state.isAuthenticated,
    userFullName: (state) => {
      if (!state.user) return ''
      return `${state.user.firstName} ${state.user.lastName}`
    },
    userInitials: (state) => {
      if (!state.user) return ''
      return `${state.user.firstName[0]}${state.user.lastName[0]}`.toUpperCase()
    }
  },

  actions: {
    // Login user
    async login(email: string, password: string, rememberMe = false) {
      this.isLoading = true
      this.error = null

      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500))

        // Mock authentication - in real app, this would be an API call
        if (email === 'user@example.com' && password === 'password') {
          const mockUser: User = {
            id: 1,
            firstName: 'John',
            lastName: 'Doe',
            email: 'user@example.com',
            phone: '+1 234 567 8900',
            avatar: '/placeholder.png',
            createdAt: new Date().toISOString(),
            lastLogin: new Date().toISOString()
          }

          const mockToken = 'mock-jwt-token-' + Date.now()

          this.user = mockUser
          this.token = mockToken
          this.isAuthenticated = true

          // Store token in localStorage if remember me is checked
          if (rememberMe) {
            localStorage.setItem('auth_token', mockToken)
            localStorage.setItem('user_data', JSON.stringify(mockUser))
          } else {
            sessionStorage.setItem('auth_token', mockToken)
            sessionStorage.setItem('user_data', JSON.stringify(mockUser))
          }

          return { success: true, user: mockUser }
        } else {
          throw new Error('Invalid email or password')
        }
      } catch (error: any) {
        this.error = error.message || 'Login failed'
        return { success: false, error: error.message }
      } finally {
        this.isLoading = false
      }
    },

    // Register new user
    async register(userData: {
      firstName: string
      lastName: string
      email: string
      password: string
      phone?: string
      subscribeToNewsletter?: boolean
    }) {
      this.isLoading = true
      this.error = null

      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000))

        // Mock registration - in real app, this would be an API call
        const newUser: User = {
          id: Date.now(),
          firstName: userData.firstName,
          lastName: userData.lastName,
          email: userData.email,
          phone: userData.phone,
          createdAt: new Date().toISOString()
        }

        console.log('User registered:', newUser)

        // Auto-login after registration
        return await this.login(userData.email, userData.password, true)
      } catch (error: any) {
        this.error = error.message || 'Registration failed'
        return { success: false, error: error.message }
      } finally {
        this.isLoading = false
      }
    },

    // Logout user
    logout() {
      this.user = null
      this.token = null
      this.isAuthenticated = false
      this.error = null

      // Clear stored auth data
      localStorage.removeItem('auth_token')
      localStorage.removeItem('user_data')
      sessionStorage.removeItem('auth_token')
      sessionStorage.removeItem('user_data')
    },

    // Check authentication status on app load
    checkAuthStatus() {
      const token = localStorage.getItem('auth_token') || sessionStorage.getItem('auth_token')
      const userData = localStorage.getItem('user_data') || sessionStorage.getItem('user_data')

      if (token && userData) {
        try {
          const user = JSON.parse(userData)
          this.user = user
          this.token = token
          this.isAuthenticated = true
        } catch (error) {
          console.error('Failed to parse user data:', error)
          this.logout()
        }
      }
    },

    // Update user profile
    async updateProfile(updates: Partial<User>) {
      this.isLoading = true
      this.error = null

      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))

        if (this.user) {
          this.user = { ...this.user, ...updates }
          
          // Update stored user data
          const storage = localStorage.getItem('auth_token') ? localStorage : sessionStorage
          storage.setItem('user_data', JSON.stringify(this.user))
        }

        return { success: true, user: this.user }
      } catch (error: any) {
        this.error = error.message || 'Profile update failed'
        return { success: false, error: error.message }
      } finally {
        this.isLoading = false
      }
    },

    // Change password
    async changePassword(currentPassword: string, newPassword: string) {
      this.isLoading = true
      this.error = null

      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500))

        // Mock password change - in real app, this would verify current password first
        console.log('Password changed for user:', this.user?.email)

        return { success: true }
      } catch (error: any) {
        this.error = error.message || 'Password change failed'
        return { success: false, error: error.message }
      } finally {
        this.isLoading = false
      }
    },

    // Clear error
    clearError() {
      this.error = null
    }
  }
})

// Export composable function for easier usage
export function useUser() {
  const userStore = useUserStore()
  
  return {
    // State
    user: computed(() => userStore.user),
    isAuthenticated: computed(() => userStore.isAuthenticated),
    isLoading: computed(() => userStore.isLoading),
    error: computed(() => userStore.error),
    userFullName: computed(() => userStore.userFullName),
    userInitials: computed(() => userStore.userInitials),
    
    // Actions
    login: userStore.login,
    register: userStore.register,
    logout: userStore.logout,
    checkAuthStatus: userStore.checkAuthStatus,
    updateProfile: userStore.updateProfile,
    changePassword: userStore.changePassword,
    clearError: userStore.clearError
  }
}
