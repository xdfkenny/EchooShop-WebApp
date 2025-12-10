<template>
  <v-menu
    v-model="menu"
    :close-on-content-click="false"
    location="bottom end"
    min-width="300"
  >
    <template #activator="{ props }">
      <v-btn
        v-bind="props"
        variant="outlined"
        size="small"
        class="currency-selector"
        :loading="currencyStore.isLoading"
      >
        <span class="mr-1">{{ currencyStore.currentCurrency?.flag }}</span>
        <span class="mr-2">{{ currencyStore.currentCurrency?.code }}</span>
        <v-icon size="small">mdi-chevron-down</v-icon>
      </v-btn>
    </template>

    <v-card class="currency-menu">
      <v-card-title class="d-flex align-center pa-4">
        <v-icon class="mr-2">mdi-currency-exchange</v-icon>
        Select Currency
      </v-card-title>

      <v-divider />

      <v-card-text class="pa-0">
        <!-- Search -->
        <v-text-field
          v-model="searchQuery"
          placeholder="Search currency..."
          prepend-inner-icon="mdi-magnify"
          variant="outlined"
          density="compact"
          class="ma-3"
          hide-details
        />

        <!-- Popular Currencies -->
        <div class="px-3 pb-2">
          <div class="text-caption font-weight-medium text-medium-emphasis mb-2">
            Popular
          </div>
          <v-chip-group>
            <v-chip
              v-for="currency in currencyStore.popularCurrencies"
              :key="currency.code"
              :variant="currency.code === currencyStore.selectedCurrency ? 'flat' : 'outlined'"
              :color="currency.code === currencyStore.selectedCurrency ? 'primary' : undefined"
              size="small"
              @click="selectCurrency(currency.code)"
            >
              <span class="mr-1">{{ currency.flag }}</span>
              {{ currency.code }}
            </v-chip>
          </v-chip-group>
        </div>

        <v-divider class="my-2" />

        <!-- All Currencies List -->
        <v-list density="compact" max-height="300" class="currency-list">
          <v-list-item
            v-for="currency in filteredCurrencies"
            :key="currency.code"
            :active="currency.code === currencyStore.selectedCurrency"
            @click="selectCurrency(currency.code)"
          >
            <template #prepend>
              <span class="mr-2 text-h6">{{ currency.flag }}</span>
            </template>
            <v-list-item-title>
              <div class="d-flex justify-space-between align-center">
                <div>
                  <div class="font-weight-medium">{{ currency.name }}</div>
                  <div class="text-caption text-medium-emphasis">{{ currency.code }}</div>
                </div>
                <div class="text-right">
                  <div class="font-weight-medium">1 {{ currencyStore.baseCurrency }}</div>
                  <div class="text-caption text-medium-emphasis">
                    {{ formatRate(currency.rate) }} {{ currency.code }}
                  </div>
                </div>
              </div>
            </v-list-item-title>
          </v-list-item>
        </v-list>
      </v-card-text>

      <v-divider />

      <v-card-actions class="pa-3">
        <v-btn
          variant="text"
          size="small"
          prepend-icon="mdi-refresh"
          :loading="currencyStore.isLoading"
          @click="refreshRates"
        >
          Update Rates
        </v-btn>
        <v-spacer />
        <v-btn
          variant="text"
          size="small"
          @click="menu = false"
        >
          Close
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-menu>

  <!-- Exchange Rate Info Dialog -->
  <v-dialog v-model="showRateInfo" max-width="400">
    <v-card>
      <v-card-title class="d-flex align-center">
        <v-icon class="mr-2">mdi-chart-line</v-icon>
        Exchange Rate Information
      </v-card-title>
      <v-card-text>
        <div v-if="selectedCurrencyInfo">
          <div class="d-flex align-center mb-3">
            <span class="mr-2 text-h4">{{ selectedCurrencyInfo.flag }}</span>
            <div>
              <div class="font-weight-medium">{{ selectedCurrencyInfo.name }}</div>
              <div class="text-caption text-medium-emphasis">{{ selectedCurrencyInfo.code }}</div>
            </div>
          </div>
          
          <v-divider class="my-3" />
          
          <div class="mb-3">
            <div class="text-caption text-medium-emphasis mb-1">Current Exchange Rate</div>
            <div class="text-h6 font-weight-medium">
              1 {{ currencyStore.baseCurrency }} = {{ formatRate(selectedCurrencyInfo.rate) }} {{ selectedCurrencyInfo.code }}
            </div>
          </div>

          <div v-if="rateHistory.length > 0">
            <div class="text-caption text-medium-emphasis mb-2">Recent Trend</div>
            <div class="d-flex align-center">
              <v-icon
                :color="rateTrend === 'up' ? 'success' : rateTrend === 'down' ? 'error' : 'grey'"
                class="mr-1"
              >
                {{ rateTrend === 'up' ? 'mdi-trending-up' : rateTrend === 'down' ? 'mdi-trending-down' : 'mdi-trending-neutral' }}
              </v-icon>
              <span class="text-body-2">{{ rateTrendText }}</span>
            </div>
          </div>
        </div>
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn @click="showRateInfo = false">Close</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { useCurrencyStore } from '~/stores/currencyStore'

// Composables
const currencyStore = useCurrencyStore()

// State
const menu = ref(false)
const searchQuery = ref('')
const showRateInfo = ref(false)
const selectedCurrencyInfo = ref<any>(null)

// Computed
const filteredCurrencies = computed(() => {
  if (!searchQuery.value) {
    return currencyStore.sortedCurrencies
  }
  
  const query = searchQuery.value.toLowerCase()
  return currencyStore.sortedCurrencies.filter(currency => 
    currency.name.toLowerCase().includes(query) ||
    currency.code.toLowerCase().includes(query)
  )
})

const rateHistory = computed(() => {
  if (!selectedCurrencyInfo.value) return []
  return currencyStore.getCurrencyHistory(selectedCurrencyInfo.value.code)
})

const rateTrend = computed(() => {
  if (rateHistory.value.length < 2) return 'neutral'
  
  const recent = rateHistory.value.slice(-2)
  if (!recent[0] || !recent[1]) return 'neutral'
  const change = recent[1].rate - recent[0].rate
  
  if (change > 0) return 'up'
  if (change < 0) return 'down'
  return 'neutral'
})

const rateTrendText = computed(() => {
  if (rateHistory.value.length < 2) return 'No trend data available'
  
  const recent = rateHistory.value.slice(-2)
  if (!recent[0] || !recent[1]) return 'No trend data available'
  const change = recent[1].rate - recent[0].rate
  const percentChange = (change / recent[0].rate) * 100
  
  if (Math.abs(percentChange) < 0.01) return 'No significant change'
  
  const direction = change > 0 ? 'increased' : 'decreased'
  return `${Math.abs(percentChange).toFixed(2)}% ${direction} in the last period`
})

// Methods
const selectCurrency = (currencyCode: string) => {
  currencyStore.setCurrency(currencyCode)
  menu.value = false
  
  // Show rate info for selected currency
  selectedCurrencyInfo.value = currencyStore.getCurrency(currencyCode)
  setTimeout(() => {
    showRateInfo.value = true
  }, 300)
}

const refreshRates = async () => {
  await currencyStore.updateExchangeRates()
}

const formatRate = (rate: number) => {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 6
  }).format(rate)
}

// Initialize
onMounted(() => {
  currencyStore.initialize()
})
</script>

<style scoped>
.currency-selector {
  transition: all 0.2s ease;
}

.currency-selector:hover {
  transform: translateY(-1px);
}

.currency-menu {
  border-radius: 12px;
}

.currency-list {
  overflow-y: auto;
}

/* Scrollbar styling */
.currency-list::-webkit-scrollbar {
  width: 4px;
}

.currency-list::-webkit-scrollbar-track {
  background: transparent;
}

.currency-list::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.2);
  border-radius: 2px;
}

.v-theme--dark .currency-list::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
}

/* Animation */
.v-list-item {
  transition: background-color 0.2s ease;
}

.v-list-item:hover {
  background-color: rgba(var(--v-theme-primary), 0.08);
}

.v-theme--dark .v-list-item:hover {
  background-color: rgba(255, 255, 255, 0.08);
}
</style>
