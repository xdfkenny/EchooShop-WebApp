import { ref, computed } from 'vue'
import { apiService } from '~/services/apiService'
import type { Currency, ExchangeRate } from '~/types/api'

// Currency state management
const currencies = ref<Currency[]>([])
const exchangeRates = ref<ExchangeRate[]>([])
const currentCurrency = ref<Currency | null>(null)
const isLoading = ref(false)
const error = ref<string | null>(null)
const lastUpdated = ref<Date | null>(null)

// Default currency (fallback)
const DEFAULT_CURRENCY = 'USD'

// Computed properties
const getCurrencies = computed(() => currencies.value)
const getExchangeRates = computed(() => exchangeRates.value)
const getCurrentCurrency = computed(() => currentCurrency.value)
const getIsLoading = computed(() => isLoading.value)
const getError = computed(() => error.value)
const getLastUpdated = computed(() => lastUpdated.value)

// Main currency function
export function useCurrency() {
  
  // Load all currencies
  async function loadCurrencies(): Promise<Currency[]> {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await apiService.getCurrencies()
      currencies.value = response
      
      // Set current currency if not already set
      if (!currentCurrency.value) {
        const defaultCurrency = response.find(c => c.isDefault) || response.find(c => c.code === DEFAULT_CURRENCY)
        if (defaultCurrency) {
          currentCurrency.value = defaultCurrency
          saveCurrentCurrencyToStorage(defaultCurrency)
        }
      }
      
      return response
    } catch (err: any) {
      error.value = err.message || 'Failed to load currencies'
      throw err
    } finally {
      isLoading.value = false
    }
  }
  
  // Load exchange rates
  async function loadExchangeRates(): Promise<ExchangeRate[]> {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await apiService.getExchangeRates()
      exchangeRates.value = response
      lastUpdated.value = new Date()
      saveExchangeRatesToStorage(response, lastUpdated.value)
      return response
    } catch (err: any) {
      error.value = err.message || 'Failed to load exchange rates'
      // Try to load from cache
      loadExchangeRatesFromStorage()
      throw err
    } finally {
      isLoading.value = false
    }
  }
  
  // Update exchange rates from external API
  async function updateExchangeRates(): Promise<ExchangeRate[]> {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await apiService.updateExchangeRates()
      exchangeRates.value = response
      lastUpdated.value = new Date()
      saveExchangeRatesToStorage(response, lastUpdated.value)
      return response
    } catch (err: any) {
      error.value = err.message || 'Failed to update exchange rates'
      throw err
    } finally {
      isLoading.value = false
    }
  }
  
  // Initialize currency system
  async function initializeCurrency() {
    // Try to load current currency from storage
    loadCurrentCurrencyFromStorage()
    
    // Load currencies
    await loadCurrencies()
    
    // Load exchange rates (from cache or API)
    try {
      const cachedRates = loadExchangeRatesFromStorage()
      if (!cachedRates || isCacheExpired()) {
        await loadExchangeRates()
      }
    } catch (err) {
      console.warn('Failed to load exchange rates from cache, trying API:', err)
      try {
        await loadExchangeRates()
      } catch (apiErr) {
        console.error('Failed to load exchange rates from API:', apiErr)
      }
    }
  }
  
  // Set current currency
  function setCurrentCurrency(currency: Currency) {
    currentCurrency.value = currency
    saveCurrentCurrencyToStorage(currency)
  }
  
  // Set currency by code
  function setCurrentCurrencyByCode(currencyCode: string): boolean {
    const currency = currencies.value.find(c => c.code === currencyCode)
    if (currency) {
      setCurrentCurrency(currency)
      return true
    }
    return false
  }
  
  // Get exchange rate between two currencies
  function getExchangeRate(fromCurrency: string, toCurrency: string): number | null {
    if (fromCurrency === toCurrency) {
      return 1
    }
    
    const rate = exchangeRates.value.find(r => 
      r.fromCurrency === fromCurrency && r.toCurrency === toCurrency
    )
    
    return rate ? rate.rate : null
  }
  
  // Convert amount from one currency to another
  function convertAmount(
    amount: number, 
    fromCurrency: string, 
    toCurrency: string
  ): number | null {
    if (fromCurrency === toCurrency) {
      return amount
    }
    
    const rate = getExchangeRate(fromCurrency, toCurrency)
    return rate !== null ? amount * rate : null
  }
  
  // Convert amount to current currency
  function convertToCurrent(amount: number, fromCurrency: string): number | null {
    if (!currentCurrency.value) {
      return null
    }
    
    return convertAmount(amount, fromCurrency, currentCurrency.value.code)
  }
  
  // Format amount with currency symbol
  function formatCurrency(
    amount: number, 
    currency?: Currency | string,
    options: Intl.NumberFormatOptions = {}
  ): string {
    let targetCurrency: Currency | null = null
    
    if (currency) {
      if (typeof currency === 'string') {
        targetCurrency = currencies.value.find(c => c.code === currency) || null
      } else {
        targetCurrency = currency
      }
    } else if (currentCurrency.value) {
      targetCurrency = currentCurrency.value
    }
    
    if (!targetCurrency) {
      // Fallback to USD formatting
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        ...options
      }).format(amount)
    }
    
    try {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: targetCurrency.code,
        ...options
      }).format(amount)
    } catch (err) {
      // Fallback if currency code is not supported by Intl
      return `${targetCurrency.symbol}${amount.toFixed(2)}`
    }
  }
  
  // Format price in current currency
  function formatPrice(amount: number, fromCurrency?: string): string {
    let convertedAmount = amount
    let displayCurrency = currentCurrency.value
    
    if (fromCurrency && currentCurrency.value && fromCurrency !== currentCurrency.value.code) {
      const converted = convertAmount(amount, fromCurrency, currentCurrency.value.code)
      if (converted !== null) {
        convertedAmount = converted
      }
    }
    
    return formatCurrency(convertedAmount, displayCurrency || undefined)
  }
  
  // Get currency by code
  function getCurrencyByCode(code: string): Currency | null {
    return currencies.value.find(c => c.code === code) || null
  }
  
  // Check if exchange rates are available for a currency pair
  function hasExchangeRate(fromCurrency: string, toCurrency: string): boolean {
    return getExchangeRate(fromCurrency, toCurrency) !== null
  }
  
  // Get popular currencies (for display)
  function getPopularCurrencies(limit = 6): Currency[] {
    // Sort by common usage or popularity
    const popularCodes = ['USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD']
    const popular = currencies.value.filter(c => popularCodes.includes(c.code))
    
    // Sort by the order in popularCodes
    popular.sort((a, b) => 
      popularCodes.indexOf(a.code) - popularCodes.indexOf(b.code)
    )
    
    // If we don't have enough popular currencies, add others
    if (popular.length < limit) {
      const others = currencies.value
        .filter(c => !popularCodes.includes(c.code))
        .slice(0, limit - popular.length)
      popular.push(...others)
    }
    
    return popular.slice(0, limit)
  }
  
  // Calculate exchange rate with fallback
  function calculateRateWithFallback(
    fromCurrency: string, 
    toCurrency: string
  ): { rate: number; isDirect: boolean } {
    const directRate = getExchangeRate(fromCurrency, toCurrency)
    
    if (directRate !== null) {
      return { rate: directRate, isDirect: true }
    }
    
    // Try to get rate via USD as base currency
    const toBaseRate = getExchangeRate(fromCurrency, DEFAULT_CURRENCY)
    const fromBaseRate = getExchangeRate(DEFAULT_CURRENCY, toCurrency)
    
    if (toBaseRate !== null && fromBaseRate !== null) {
      return { rate: toBaseRate * fromBaseRate, isDirect: false }
    }
    
    // Fallback to 1:1
    return { rate: 1, isDirect: false }
  }
  
  // Storage functions
  function saveCurrentCurrencyToStorage(currency: Currency) {
    if (typeof window !== 'undefined') {
      localStorage.setItem('current_currency', JSON.stringify(currency))
    }
  }
  
  function loadCurrentCurrencyFromStorage() {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem('current_currency')
        if (stored) {
          currentCurrency.value = JSON.parse(stored)
        }
      } catch (err) {
        console.warn('Failed to load current currency from storage:', err)
      }
    }
  }
  
  function saveExchangeRatesToStorage(rates: ExchangeRate[], timestamp: Date) {
    if (typeof window !== 'undefined') {
      localStorage.setItem('exchange_rates', JSON.stringify({
        rates,
        timestamp: timestamp.toISOString()
      }))
    }
  }
  
  function loadExchangeRatesFromStorage(): ExchangeRate[] | null {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem('exchange_rates')
        if (stored) {
          const data = JSON.parse(stored)
          exchangeRates.value = data.rates
          lastUpdated.value = new Date(data.timestamp)
          return data.rates
        }
      } catch (err) {
        console.warn('Failed to load exchange rates from storage:', err)
      }
    }
    return null
  }
  
  function isCacheExpired(maxAge = 24 * 60 * 60 * 1000): boolean { // 24 hours default
    if (!lastUpdated.value) {
      return true
    }
    
    const now = new Date()
    const age = now.getTime() - lastUpdated.value.getTime()
    return age > maxAge
  }
  
  // Clear error
  function clearError() {
    error.value = null
  }
  
  // Reset state
  function resetState() {
    currencies.value = []
    exchangeRates.value = []
    currentCurrency.value = null
    error.value = null
    lastUpdated.value = null
    
    if (typeof window !== 'undefined') {
      localStorage.removeItem('current_currency')
      localStorage.removeItem('exchange_rates')
    }
  }
  
  return {
    // State
    currencies: getCurrencies,
    exchangeRates: getExchangeRates,
    currentCurrency: getCurrentCurrency,
    isLoading: getIsLoading,
    error: getError,
    lastUpdated: getLastUpdated,
    
    // Actions
    loadCurrencies,
    loadExchangeRates,
    updateExchangeRates,
    initializeCurrency,
    setCurrentCurrency,
    setCurrentCurrencyByCode,
    
    // Utilities
    getExchangeRate,
    convertAmount,
    convertToCurrent,
    formatCurrency,
    formatPrice,
    getCurrencyByCode,
    hasExchangeRate,
    getPopularCurrencies,
    calculateRateWithFallback,
    clearError,
    resetState
  }
}

// Export currency utility functions
export function formatCurrencyAmount(
  amount: number, 
  currencyCode: string, 
  symbol?: string
): string {
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currencyCode
    }).format(amount)
  } catch (err) {
    // Fallback formatting
    if (symbol) {
      return `${symbol}${amount.toFixed(2)}`
    }
    return `${currencyCode} ${amount.toFixed(2)}`
  }
}

export function getCurrencySymbol(currencyCode: string): string {
  const symbols: Record<string, string> = {
    USD: '$',
    EUR: '€',
    GBP: '£',
    JPY: '¥',
    CAD: 'C$',
    AUD: 'A$',
    CHF: 'CHF',
    CNY: '¥',
    INR: '₹'
  }
  
  return symbols[currencyCode] || currencyCode
}

export function isValidCurrencyCode(code: string): boolean {
  return /^[A-Z]{3}$/.test(code)
}
