import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// User type definition
export interface User {
  id: number | string
  firstName: string
  lastName: string
  email: string
  phone?: string
  avatar?: string
  createdAt: string
  lastLogin?: string
  provider?: string // OAuth provider (google, github, facebook)
  providerId?: string // Provider-specific user ID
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
    async checkAuthStatus() {
      const token = localStorage.getItem('auth_token') || sessionStorage.getItem('auth_token')
      const userData = localStorage.getItem('user_data') || sessionStorage.getItem('user_data')

      if (token && userData) {
        try {
          // Try to validate session with API
          const sessionData = await $fetch('/api/auth/session', {
            headers: {
              'Authorization': `Bearer ${token}`,
              'x-user-data': encodeURIComponent(userData)
            }
          }).catch(() => null)

          if (sessionData?.user) {
            const user = JSON.parse(userData)
            this.user = user
            this.token = token
            this.isAuthenticated = true
          } else {
            // Session invalid, clear stored data
            this.logout()
          }
        } catch (error) {
          console.error('Failed to validate session:', error)
          // Fallback to local validation for mock
          try {
            const user = JSON.parse(userData)
            this.user = user
            this.token = token
            this.isAuthenticated = true
          } catch (parseError) {
            console.error('Failed to parse user data:', parseError)
            this.logout()
          }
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

    // OAuth Login with provider
    async loginWithProvider(provider: string) {
      this.isLoading = true
      this.error = null

      try {
        // Use Nuxt Auth to sign in with provider
        const { data, error } = await $fetch(`/api/auth/signin/${provider}`, {
          method: 'POST'
        }).catch((err) => {
          throw new Error(`Failed to sign in with ${provider}: ${err.message}`)
        })

        if (error) {
          throw new Error(error)
        }

        // The OAuth flow will redirect, so we handle the callback in the session check
        return { success: true, redirectUrl: data?.url }
      } catch (error: any) {
        this.error = error.message || `${provider} login failed`
        return { success: false, error: error.message }
      } finally {
        this.isLoading = false
      }
    },

    // Handle OAuth callback
    async handleOAuthCallback() {
      this.isLoading = true
      this.error = null

      try {
        // Get session data after OAuth callback
        const sessionData = await $fetch('/api/auth/session').catch(() => null)

        if (sessionData?.user) {
          // Transform OAuth user data to our User interface
          const oauthUser: User = {
            id: sessionData.user.id,
            firstName: sessionData.user.firstName || sessionData.user.name?.split(' ')[0] || '',
            lastName: sessionData.user.lastName || sessionData.user.name?.split(' ').slice(1).join(' ') || '',
            email: sessionData.user.email,
            avatar: sessionData.user.image || '/placeholder.png',
            createdAt: new Date().toISOString(),
            lastLogin: new Date().toISOString(),
            provider: sessionData.user.provider,
            providerId: sessionData.user.id
          }

          this.user = oauthUser
          this.token = 'oauth-token-' + Date.now() // Mock token for OAuth
          this.isAuthenticated = true

          // Store OAuth user data
          localStorage.setItem('auth_token', this.token)
          localStorage.setItem('user_data', JSON.stringify(oauthUser))

          return { success: true, user: oauthUser }
        } else {
          throw new Error('Failed to retrieve user data from OAuth provider')
        }
      } catch (error: any) {
        this.error = error.message || 'OAuth authentication failed'
        return { success: false, error: error.message }
      } finally {
        this.isLoading = false
      }
    },

    // Link OAuth provider to existing account
    async linkProvider(provider: string) {
      this.isLoading = true
      this.error = null

      try {
        if (!this.isAuthenticated) {
          throw new Error('Must be logged in to link a provider')
        }

        // This would typically call an API to link the provider
        console.log(`Linking ${provider} to user ${this.user?.email}`)
        
        // Update user with provider info
        if (this.user) {
          this.user.provider = provider
          // Update stored user data
          const storage = localStorage.getItem('auth_token') ? localStorage : sessionStorage
          storage.setItem('user_data', JSON.stringify(this.user))
        }

        return { success: true }
      } catch (error: any) {
        this.error = error.message || `Failed to link ${provider}`
        return { success: false, error: error.message }
      } finally {
        this.isLoading = false
      }
    },

    // Unlink OAuth provider
    async unlinkProvider() {
      this.isLoading = true
      this.error = null

      try {
        if (!this.isAuthenticated || !this.user?.provider) {
          throw new Error('No provider linked to unlink')
        }

        // This would typically call an API to unlink the provider
        console.log(`Unlinking ${this.user.provider} from user ${this.user.email}`)
        
        // Remove provider info from user
        if (this.user) {
          this.user.provider = undefined
          this.user.providerId = undefined
          // Update stored user data
          const storage = localStorage.getItem('auth_token') ? localStorage : sessionStorage
          storage.setItem('user_data', JSON.stringify(this.user))
        }

        return { success: true }
      } catch (error: any) {
        this.error = error.message || 'Failed to unlink provider'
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
    loginWithProvider: userStore.loginWithProvider,
    handleOAuthCallback: userStore.handleOAuthCallback,
    linkProvider: userStore.linkProvider,
    unlinkProvider: userStore.unlinkProvider,
    clearError: userStore.clearError
  }
}
