import { ref } from 'vue'

interface NavigationError {
  code: string
  message: string
  route?: string
  timestamp: Date
}

export const useNavigationError = () => {
  const navigationErrors = ref<NavigationError[]>([])
  const currentError = ref<NavigationError | null>(null)

  const addError = (error: Partial<NavigationError>) => {
    const newError: NavigationError = {
      code: error.code || 'NAVIGATION_ERROR',
      message: error.message || 'An unknown navigation error occurred',
      route: error.route || '',
      timestamp: new Date()
    }

    navigationErrors.value.push(newError)
    currentError.value = newError

    // Auto-clear error after 5 seconds
    setTimeout(() => {
      if (currentError.value?.timestamp === newError.timestamp) {
        currentError.value = null
      }
    }, 5000)

    // Log error for debugging
    console.error('Navigation Error:', newError)

    return newError
  }

  const clearError = () => {
    currentError.value = null
  }

  const clearAllErrors = () => {
    navigationErrors.value = []
    currentError.value = null
  }

  const handleNavigationError = (error: any, to?: string) => {
    let errorCode = 'NAVIGATION_ERROR'
    let errorMessage = 'Failed to navigate to the requested page'

    if (error.name === 'FetchError') {
      errorCode = 'NETWORK_ERROR'
      errorMessage = 'Network error occurred while loading the page'
    } else if (error.response) {
      errorCode = `HTTP_${error.response.status}`
      errorMessage = error.response.statusText || 'Server error occurred'
    } else if (error.message) {
      errorMessage = error.message
    }

    return addError({
      code: errorCode,
      message: errorMessage,
      route: to
    })
  }

  const retryNavigation = async (route: string) => {
    try {
      await navigateTo(route)
      clearError()
      return true
    } catch (error) {
      handleNavigationError(error, route)
      return false
    }
  }

  const getErrorByCode = (code: string) => {
    return navigationErrors.value.find(error => error.code === code)
  }

  const getRecentErrors = (limit = 10) => {
    return navigationErrors.value
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, limit)
  }

  return {
    navigationErrors: readonly(navigationErrors),
    currentError: readonly(currentError),
    addError,
    clearError,
    clearAllErrors,
    handleNavigationError,
    retryNavigation,
    getErrorByCode,
    getRecentErrors
  }
}
