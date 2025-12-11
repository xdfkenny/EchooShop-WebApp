import { ref, computed } from 'vue'
import { apiService } from '~/services/apiService'
import type { ApiError, ValidationError } from '~/types/api'

// Error state management
const globalError = ref<ApiError | null>(null)
const errorHistory = ref<ApiError[]>([])
const isLoading = ref(false)

// Error types
export enum ErrorType {
  NETWORK = 'NETWORK',
  AUTHENTICATION = 'AUTHENTICATION',
  AUTHORIZATION = 'AUTHORIZATION',
  VALIDATION = 'VALIDATION',
  NOT_FOUND = 'NOT_FOUND',
  SERVER_ERROR = 'SERVER_ERROR',
  UNKNOWN = 'UNKNOWN'
}

// Error severity levels
export enum ErrorSeverity {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical'
}

// Computed properties
const getGlobalError = computed(() => globalError.value)
const getErrorHistory = computed(() => errorHistory.value)
const getIsLoading = computed(() => isLoading.value)

// Main error handler function
export function useErrorHandler() {
  
  // Handle API errors
  function handleApiError(error: any, context?: string): ApiError {
    const apiError: ApiError = {
      type: ErrorType.UNKNOWN,
      message: error?.message || 'An unexpected error occurred',
      statusCode: error?.status || error?.statusCode,
      details: error?.details,
      timestamp: new Date().toISOString(),
      context,
      severity: ErrorSeverity.MEDIUM
    }
    
    // Categorize error based on status code
    if (error?.status || error?.statusCode) {
      const status = error.status || error.statusCode
      
      switch (status) {
        case 400:
          apiError.type = ErrorType.VALIDATION
          apiError.severity = ErrorSeverity.LOW
          break
        case 401:
          apiError.type = ErrorType.AUTHENTICATION
          apiError.severity = ErrorSeverity.HIGH
          break
        case 403:
          apiError.type = ErrorType.AUTHORIZATION
          apiError.severity = ErrorSeverity.MEDIUM
          break
        case 404:
          apiError.type = ErrorType.NOT_FOUND
          apiError.severity = ErrorSeverity.LOW
          break
        case 500:
        case 502:
        case 503:
        case 504:
          apiError.type = ErrorType.SERVER_ERROR
          apiError.severity = ErrorSeverity.CRITICAL
          break
      }
    }
    
    // Handle network errors
    if (error?.name === 'TypeError' && error?.message?.includes('fetch')) {
      apiError.type = ErrorType.NETWORK
      apiError.message = 'Network connection failed. Please check your internet connection.'
      apiError.severity = ErrorSeverity.HIGH
    }
    
    // Add to history
    addToHistory(apiError)
    
    return apiError
  }
  
  // Add error to history
  function addToHistory(error: ApiError) {
    errorHistory.value.unshift(error)
    
    // Keep only last 50 errors
    if (errorHistory.value.length > 50) {
      errorHistory.value = errorHistory.value.slice(0, 50)
    }
  }
  
  // Set global error
  function setGlobalError(error: ApiError | null) {
    globalError.value = error
    if (error) {
      addToHistory(error)
    }
  }
  
  // Clear global error
  function clearGlobalError() {
    globalError.value = null
  }
  
  // Clear error history
  function clearErrorHistory() {
    errorHistory.value = []
  }
  
  // Handle async operations with error catching
  async function withErrorHandling<T>(
    operation: () => Promise<T>,
    context?: string,
    options: {
      showGlobalError?: boolean
      retryCount?: number
      onRetry?: (attempt: number) => void
    } = {}
  ): Promise<T | null> {
    const { showGlobalError = true, retryCount = 0, onRetry } = options
    let lastError: any
    
    for (let attempt = 0; attempt <= retryCount; attempt++) {
      try {
        isLoading.value = true
        clearGlobalError()
        
        const result = await operation()
        return result
        
      } catch (error: any) {
        lastError = error
        
        if (attempt < retryCount) {
          if (onRetry) {
            onRetry(attempt + 1)
          }
          
          // Wait before retrying (exponential backoff)
          const delay = Math.pow(2, attempt) * 1000
          await new Promise(resolve => setTimeout(resolve, delay))
          
          continue
        }
        
        const apiError = handleApiError(error, context)
        
        if (showGlobalError) {
          setGlobalError(apiError)
        }
        
        // For authentication errors, try to refresh token
        if (apiError.type === ErrorType.AUTHENTICATION && attempt === 0) {
          try {
            await apiService.refreshAccessToken()
            continue // Retry with new token
          } catch (refreshError) {
            console.error('Token refresh failed:', refreshError)
          }
        }
        
        throw apiError
      } finally {
        isLoading.value = false
      }
    }
    
    throw lastError
  }
  
  // Get user-friendly error message
  function getUserMessage(error: ApiError): string {
    switch (error.type) {
      case ErrorType.NETWORK:
        return 'Unable to connect. Please check your internet connection and try again.'
      
      case ErrorType.AUTHENTICATION:
        return 'Your session has expired. Please log in again.'
      
      case ErrorType.AUTHORIZATION:
        return 'You don\'t have permission to perform this action.'
      
      case ErrorType.VALIDATION:
        return error.message || 'Please check your input and try again.'
      
      case ErrorType.NOT_FOUND:
        return 'The requested information was not found.'
      
      case ErrorType.SERVER_ERROR:
        return 'Server error occurred. Please try again later.'
      
      default:
        return error.message || 'An unexpected error occurred. Please try again.'
    }
  }
  
  // Get error action suggestions
  function getErrorAction(error: ApiError): string | null {
    switch (error.type) {
      case ErrorType.NETWORK:
        return 'Check your internet connection'
      
      case ErrorType.AUTHENTICATION:
        return 'Please log in again'
      
      case ErrorType.VALIDATION:
        return 'Please correct the highlighted fields'
      
      case ErrorType.NOT_FOUND:
        return 'Try searching for something else'
      
      case ErrorType.SERVER_ERROR:
        return 'Try again in a few minutes'
      
      default:
        return null
    }
  }
  
  // Log error to external service (placeholder)
  async function logError(error: ApiError) {
    try {
      // In a real implementation, this would send to a logging service
      console.error('Application Error:', error)
      
      // You could integrate with services like:
      // - Sentry
      // - LogRocket
      // - Custom logging endpoint
      // - Google Analytics
      
    } catch (logError) {
      console.error('Failed to log error:', logError)
    }
  }
  
  // Report error (with optional user feedback)
  async function reportError(
    error: ApiError, 
    userFeedback?: string,
    userEmail?: string
  ) {
    const report = {
      error,
      userFeedback,
      userEmail,
      userAgent: typeof window !== 'undefined' ? window.navigator.userAgent : 'Unknown',
      url: typeof window !== 'undefined' ? window.location.href : 'Unknown',
      timestamp: new Date().toISOString()
    }
    
    try {
      // Send to error reporting service
      await apiService.request('/error-reports', {
        method: 'POST',
        body: JSON.stringify(report)
      })
    } catch (reportError) {
      console.error('Failed to report error:', reportError)
    }
  }
  
  // Retry failed operation
  async function retry<T>(
    operation: () => Promise<T>,
    maxRetries = 3,
    delay = 1000
  ): Promise<T> {
    let lastError: any
    
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        return await operation()
      } catch (error) {
        lastError = error
        
        if (attempt < maxRetries) {
          await new Promise(resolve => setTimeout(resolve, delay * Math.pow(2, attempt)))
        }
      }
    }
    
    throw lastError
  }
  
  // Check if error should be retried
  function shouldRetry(error: ApiError): boolean {
    return [
      ErrorType.NETWORK,
      ErrorType.SERVER_ERROR
    ].includes(error.type)
  }
  
  // Get error statistics
  function getErrorStats() {
    const stats = {
      total: errorHistory.value.length,
      byType: {} as Record<ErrorType, number>,
      bySeverity: {} as Record<ErrorSeverity, number>,
      recent: errorHistory.value.slice(0, 10)
    }
    
    // Initialize counters
    Object.values(ErrorType).forEach(type => {
      stats.byType[type] = 0
    })
    
    Object.values(ErrorSeverity).forEach(severity => {
      stats.bySeverity[severity] = 0
    })
    
    // Count errors
    errorHistory.value.forEach(error => {
      stats.byType[error.type]++
      stats.bySeverity[error.severity]++
    })
    
    return stats
  }
  
  return {
    // State
    globalError: getGlobalError,
    errorHistory: getErrorHistory,
    isLoading: getIsLoading,
    
    // Actions
    handleApiError,
    setGlobalError,
    clearGlobalError,
    clearErrorHistory,
    withErrorHandling,
    logError,
    reportError,
    retry,
    
    // Utilities
    getUserMessage,
    getErrorAction,
    shouldRetry,
    getErrorStats
  }
}

// Export error utility functions
export function isNetworkError(error: any): boolean {
  return error?.name === 'TypeError' && error?.message?.includes('fetch')
}

export function isAuthError(error: any): boolean {
  const status = error?.status || error?.statusCode
  return status === 401 || status === 403
}

export function isValidationError(error: any): boolean {
  return error?.status === 400 || error?.status === 422
}

export function isServerError(error: any): boolean {
  const status = error?.status || error?.statusCode
  return status && status >= 500
}

export function extractValidationErrors(error: any): ValidationError[] {
  if (!error?.details || !Array.isArray(error.details)) {
    return []
  }
  
  return error.details.map(detail => ({
    field: detail.field || 'unknown',
    message: detail.message || 'Validation error',
    value: detail.value
  }))
}

export function createErrorAlert(error: ApiError) {
  return {
    type: 'error',
    title: 'Error',
    message: error.message,
    details: error.details,
    timestamp: error.timestamp,
    severity: error.severity
  }
}

// Global error handler for unhandled promises
if (typeof window !== 'undefined') {
  window.addEventListener('unhandledrejection', (event) => {
    const errorHandler = useErrorHandler()
    const apiError = errorHandler.handleApiError(event.reason, 'Unhandled Promise Rejection')
    errorHandler.logError(apiError)
    console.error('Unhandled promise rejection:', event.reason)
  })
  
  window.addEventListener('error', (event) => {
    const errorHandler = useErrorHandler()
    const apiError = errorHandler.handleApiError(event.error, 'Global JavaScript Error')
    errorHandler.logError(apiError)
    console.error('Global error:', event.error)
  })
}
