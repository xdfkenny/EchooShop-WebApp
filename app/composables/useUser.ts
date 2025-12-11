import { computed } from 'vue'
import { useAuthStore } from '~/stores/authStore'
import type { User } from '~/types/api'

export function useUser() {
  const authStore = useAuthStore()
  
  return {
    // State
    user: computed(() => authStore.user),
    isAuthenticated: computed(() => authStore.isAuthenticated),
    isLoading: computed(() => authStore.isLoading),
    error: computed(() => authStore.error),
    userFullName: computed(() => authStore.user?.name || ''),
    userInitials: computed(() => {
      if (!authStore.user?.name) return ''
      const names = authStore.user.name.split(' ')
      return names.map(n => n[0]).join('').toUpperCase().slice(0, 2)
    }),
    
    // Actions
    login: async (username: string, password: string, rememberMe = false) => {
      try {
        await authStore.login({ username, password })
        return { success: true }
      } catch (error: any) {
        return { success: false, error: error.message }
      }
    },
    
    register: async (userData: any) => {
      try {
        await authStore.register(userData)
        return { success: true }
      } catch (error: any) {
        return { success: false, error: error.message }
      }
    },
    
    logout: () => authStore.logout(),
    checkAuthStatus: () => authStore.initializeAuth(),
    
    updateProfile: async (updates: Partial<User>) => {
      try {
        await authStore.updateProfile(updates)
        return { success: true }
      } catch (error: any) {
        return { success: false, error: error.message }
      }
    },
    
    changePassword: async (currentPassword: string, newPassword: string) => {
      // This would need to be implemented in the API service
      try {
        // Mock implementation for now
        await new Promise(resolve => setTimeout(resolve, 1000))
        return { success: true }
      } catch (error: any) {
        return { success: false, error: error.message }
      }
    },
    
    // OAuth methods (kept for backward compatibility but will not be used)
    loginWithProvider: async (provider: string) => {
      return { success: false, error: 'OAuth login not supported. Please use username and password.' }
    },
    
    handleOAuthCallback: async () => {
      return { success: false, error: 'OAuth callback not supported.' }
    },
    
    clearError: () => authStore.clearError()
  }
}

// Legacy store export for backward compatibility
export const useUserStore = useAuthStore
