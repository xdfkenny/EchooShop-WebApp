import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// Currency types
export interface Currency {
  code: string
  name: string
  symbol: string
  flag: string
  rate: number
  isDefault?: boolean
}

export interface ExchangeRate {
  fromCurrency: string
  toCurrency: string
  rate: number
  lastUpdated: string
}

export interface CurrencyHistory {
  date: string
  rate: number
}

// State interface
interface CurrencyState {
  availableCurrencies: Currency[]
  baseCurrency: string
  selectedCurrency: string
  exchangeRates: Record<string, ExchangeRate>
  currencyHistory: Record<string, CurrencyHistory[]>
  isLoading: boolean
  error: string | null
}

export const useCurrencyStore = defineStore('currency', {
  state: (): CurrencyState => ({
    availableCurrencies: [
      {
        code: 'USD',
        name: 'US Dollar',
        symbol: '$',
        flag: '🇺🇸',
        rate: 1.0,
        isDefault: true
      },
      {
        code: 'EUR',
        name: 'Euro',
        symbol: '€',
        flag: '🇪🇺',
        rate: 0.85
      },
      {
        code: 'GBP',
        name: 'British Pound',
        symbol: '£',
        flag: '🇬🇧',
        rate: 0.73
      },
      {
        code: 'JPY',
        name: 'Japanese Yen',
        symbol: '¥',
        flag: '🇯🇵',
        rate: 110.5
      },
      {
        code: 'CAD',
        name: 'Canadian Dollar',
        symbol: 'C$',
        flag: '🇨🇦',
        rate: 1.25
      },
      {
        code: 'AUD',
        name: 'Australian Dollar',
        symbol: 'A$',
        flag: '🇦🇺',
        rate: 1.35
      },
      {
        code: 'CHF',
        name: 'Swiss Franc',
        symbol: 'Fr',
        flag: '🇨🇭',
        rate: 0.92
      },
      {
        code: 'CNY',
        name: 'Chinese Yuan',
        symbol: '¥',
        flag: '🇨🇳',
        rate: 6.45
      },
      {
        code: 'MXN',
        name: 'Mexican Peso',
        symbol: '$',
        flag: '🇲🇽',
        rate: 20.15
      },
      {
        code: 'VES',
        name: 'Venezuelan Bolívar',
        symbol: 'Bs',
        flag: '🇻🇪',
        rate: 2400000
      }
    ],
    baseCurrency: 'USD',
    selectedCurrency: 'USD',
    exchangeRates: {},
    currencyHistory: {},
    isLoading: false,
    error: null
  }),

  getters: {
    // Get current currency info
    currentCurrency: (state) => {
      return state.availableCurrencies.find(c => c.code === state.selectedCurrency) || state.availableCurrencies[0]
    },

    // Get currency by code
    getCurrency: (state) => (code: string) => {
      return state.availableCurrencies.find(c => c.code === code)
    },

    // Get current currency info (alias for currentCurrency)
    getCurrentCurrency: (state) => {
      return state.availableCurrencies.find(c => c.code === state.selectedCurrency) || state.availableCurrencies[0]
    },

    // Convert amount from one currency to another
    convertAmount: (state) => (amount: number, fromCurrency?: string, toCurrency?: string) => {
      const from = fromCurrency || state.baseCurrency
      const to = toCurrency || state.selectedCurrency

      if (from === to) return amount

      const fromCurrencyInfo = state.availableCurrencies.find(c => c.code === from)
      const toCurrencyInfo = state.availableCurrencies.find(c => c.code === to)

      if (!fromCurrencyInfo || !toCurrencyInfo) return amount

      // Convert through base currency (USD)
      const usdAmount = amount / fromCurrencyInfo.rate
      const convertedAmount = usdAmount * toCurrencyInfo.rate

      return convertedAmount
    },

    // Format amount with currency symbol
    formatAmount: (state) => (amount: number, currency?: string, showCode: boolean = false) => {
      const targetCurrency = currency || state.selectedCurrency
      const currencyInfo = state.availableCurrencies.find(c => c.code === targetCurrency)
      
      if (!currencyInfo) return amount.toString()

      const formattedAmount = new Intl.NumberFormat('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }).format(amount)

      let result = `${currencyInfo.symbol}${formattedAmount}`
      
      if (showCode) {
        result += ` ${currencyInfo.code}`
      }

      return result
    },

    // Get exchange rate between two currencies
    getExchangeRate: (state) => (fromCurrency: string, toCurrency: string) => {
      const key = `${fromCurrency}-${toCurrency}`
      return state.exchangeRates[key]?.rate || null
    },

    // Get currencies sorted by name
    sortedCurrencies: (state) => {
      return [...state.availableCurrencies].sort((a, b) => a.name.localeCompare(b.name))
    },

    // Get popular currencies
    popularCurrencies: (state) => {
      const popular = ['USD', 'EUR', 'GBP', 'JPY', 'CAD']
      return state.availableCurrencies.filter(c => popular.includes(c.code))
    }
  },

  actions: {
    // Set selected currency
    setCurrency(currencyCode: string) {
      const currency = this.availableCurrencies.find(c => c.code === currencyCode)
      if (currency) {
        this.selectedCurrency = currencyCode
        this.saveToStorage()
      }
    },

    // Update exchange rates (would call API in production)
    async updateExchangeRates() {
      this.isLoading = true
      this.error = null

      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))

        // Mock new rates (in production, this would be from a real API)
        const newRates = {
          'EUR': 0.84,
          'GBP': 0.72,
          'JPY': 109.8,
          'CAD': 1.26,
          'AUD': 1.34,
          'CHF': 0.91,
          'CNY': 6.42,
          'MXN': 20.25,
          'VES': 2450000
        }

        // Update rates
        this.availableCurrencies = this.availableCurrencies.map(currency => {
          if (currency.code !== 'USD' && newRates[currency.code as keyof typeof newRates]) {
            return {
              ...currency,
              rate: newRates[currency.code as keyof typeof newRates]
            }
          }
          return currency
        })

        // Store exchange rate history
        this.updateRateHistory()

      } catch (error: any) {
        this.error = error.message || 'Failed to update exchange rates'
      } finally {
        this.isLoading = false
      }
    },

    // Update rate history for charts
    updateRateHistory() {
      const today = new Date().toISOString().split('T')[0]
      
      this.availableCurrencies.forEach(currency => {
        if (currency.code === 'USD') return
        
        const key = `${currency.code}-USD`
        if (!this.currencyHistory[key]) {
          this.currencyHistory[key] = []
        }

        // Add today's rate
        const today = new Date().toISOString().split('T')[0]
        if (this.currencyHistory[key]) {
          this.currencyHistory[key].push({
            date: today || '',
            rate: currency.rate
          })
        }

        // Keep only last 30 days
        if (this.currencyHistory[key].length > 30) {
          this.currencyHistory[key] = this.currencyHistory[key].slice(-30)
        }
      })
    },

    // Get currency history for charts
    getCurrencyHistory(currencyCode: string): CurrencyHistory[] {
      const key = `${currencyCode}-USD`
      return this.currencyHistory[key] || []
    },

    // Auto-update rates (could be called periodically)
    async autoUpdateRates() {
      const lastUpdate = localStorage.getItem('currency_last_update')
      const now = Date.now()
      
      // Update if last update was more than 1 hour ago
      if (!lastUpdate || (now - parseInt(lastUpdate)) > 3600000) {
        await this.updateExchangeRates()
        localStorage.setItem('currency_last_update', now.toString())
      }
    },

    // Save to localStorage
    saveToStorage() {
      if (typeof window !== 'undefined') {
        localStorage.setItem('selectedCurrency', this.selectedCurrency)
      }
    },

    // Load from localStorage
    loadFromStorage() {
      if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('selectedCurrency')
        if (saved) {
          this.selectedCurrency = saved
        }
      }
    },

    // Initialize store
    async initialize() {
      this.loadFromStorage()
      await this.autoUpdateRates()
    }
  }
})
