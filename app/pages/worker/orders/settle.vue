<template>
  <div class="orders-settle">
    <div class="d-flex align-center justify-space-between mb-6">
      <h1 class="text-h4 font-weight-bold">Order Settlement</h1>
      <div class="d-flex gap-2">
        <v-btn
          color="primary"
          prepend-icon="mdi-filter"
          @click="showFilters = !showFilters"
        >
          Filters
        </v-btn>
        <v-btn
          color="success"
          prepend-icon="mdi-refresh"
          @click="loadOrders"
          :loading="loading"
        >
          Refresh
        </v-btn>
      </div>
    </div>

    <!-- Settlement Summary Cards -->
    <v-row class="mb-6">
      <v-col cols="12" sm="6" md="3">
        <v-card class="stat-card" elevation="2">
          <v-card-text>
            <div class="d-flex align-center">
              <v-avatar color="warning" size="48" class="mr-3">
                <v-icon>mdi-clock</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold">{{ settlementStats.pending }}</div>
                <div class="text-body-2 text-medium-emphasis">Pending Payment</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="3">
        <v-card class="stat-card" elevation="2">
          <v-card-text>
            <div class="d-flex align-center">
              <v-avatar color="info" size="48" class="mr-3">
                <v-icon>mdi-cash-usd</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold">{{ currency.currentCurrency?.symbol }}{{ settlementStats.pendingAmount.toFixed(2) }}</div>
                <div class="text-body-2 text-medium-emphasis">Pending Amount</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="3">
        <v-card class="stat-card" elevation="2">
          <v-card-text>
            <div class="d-flex align-center">
              <v-avatar color="success" size="48" class="mr-3">
                <v-icon>mdi-check-circle</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold">{{ settlementStats.settledToday }}</div>
                <div class="text-body-2 text-medium-emphasis">Settled Today</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="3">
        <v-card class="stat-card" elevation="2">
          <v-card-text>
            <div class="d-flex align-center">
              <v-avatar color="primary" size="48" class="mr-3">
                <v-icon>mdi-cash-register</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold">{{ currency.currentCurrency?.symbol }}{{ settlementStats.settledTodayAmount.toFixed(2) }}</div>
                <div class="text-body-2 text-medium-emphasis">Today's Revenue</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Filters Panel -->
    <v-expand-transition>
      <v-card v-show="showFilters" class="mb-4">
        <v-card-text>
          <v-row>
            <v-col cols="12" md="3">
              <v-select
                v-model="filters.paymentStatus"
                :items="paymentStatusOptions"
                label="Payment Status"
                clearable
                multiple
                @update:model-value="applyFilters"
              />
            </v-col>
            <v-col cols="12" md="3">
              <v-text-field
                v-model="filters.search"
                label="Search by order # or customer"
                prepend-inner-icon="mdi-magnify"
                clearable
                @update:model-value="applyFilters"
              />
            </v-col>
            <v-col cols="12" md="3">
              <v-text-field
                v-model="filters.dateRange"
                label="Date Range"
                type="date"
                clearable
                @update:model-value="applyFilters"
              />
            </v-col>
            <v-col cols="12" md="3">
              <v-btn
                variant="text"
                prepend-icon="mdi-close"
                @click="clearFilters"
                block
              >
                Clear Filters
              </v-btn>
            </v-col>
          </v-row>
        </v-card-text>
      </v-card>
    </v-expand-transition>

    <!-- Orders Table -->
    <v-card>
      <v-card-text>
        <v-data-table
          :headers="tableHeaders"
          :items="filteredOrders"
          :loading="loading"
          :items-per-page="itemsPerPage"
          class="elevation-0"
        >
          <!-- Order Info -->
          <template #item.order="{ item }">
            <div>
              <div class="font-weight-medium">{{ item.orderNumber }}</div>
              <div class="text-caption text-medium-emphasis">{{ formatDate(item.createdAt) }}</div>
            </div>
          </template>

          <!-- Customer -->
          <template #item.customer="{ item }">
            <div>
              <div class="font-weight-medium">{{ item.customer.name }}</div>
              <div class="text-caption text-medium-emphasis">{{ item.customer.email }}</div>
            </div>
          </template>

          <!-- Amount -->
          <template #item.amount="{ item }">
            <div class="font-weight-medium">
              {{ currency.currentCurrency?.symbol }}{{ item.total.toFixed(2) }}
            </div>
          </template>

          <!-- Payment Status -->
          <template #item.paymentStatus="{ item }">
            <v-chip
              :color="getPaymentStatusColor(item.paymentStatus)"
              size="small"
              variant="flat"
            >
              {{ item.paymentStatus }}
            </v-chip>
          </template>

          <!-- Payment Method -->
          <template #item.paymentMethod="{ item }">
            <div v-if="item.paymentMethod">
              <v-chip size="small" variant="outlined">
                {{ item.paymentMethod.name }}
              </v-chip>
            </div>
            <div v-else class="text-caption text-medium-emphasis">
              Not set
            </div>
          </template>

          <!-- Actions -->
          <template #item.actions="{ item }">
            <div class="d-flex gap-1">
              <v-btn
                icon="mdi-eye"
                size="small"
                variant="text"
                @click="viewOrder(item)"
              />
              <v-btn
                v-if="item.paymentStatus === 'pending'"
                icon="mdi-cash"
                size="small"
                variant="text"
                color="success"
                @click="openPaymentDialog(item)"
              />
              <v-btn
                v-if="item.paymentStatus === 'paid'"
                icon="mdi-receipt"
                size="small"
                variant="text"
                color="primary"
                @click="printReceipt(item)"
              />
            </div>
          </template>
        </v-data-table>
      </v-card-text>
    </v-card>

    <!-- Payment Dialog -->
    <v-dialog v-model="showPaymentDialog" max-width="600">
      <v-card v-if="selectedOrder">
        <v-card-title class="d-flex align-center">
          <v-icon class="mr-2">mdi-cash-register</v-icon>
          Process Payment - {{ selectedOrder.orderNumber }}
        </v-card-title>
        <v-card-text>
          <v-row>
            <v-col cols="12" md="6">
              <v-card variant="outlined">
                <v-card-title class="text-subtitle-1">Order Summary</v-card-title>
                <v-card-text>
                  <div class="d-flex justify-space-between mb-2">
                    <span>Subtotal:</span>
                    <span>{{ currency.currentCurrency?.symbol }}{{ selectedOrder.subtotal.toFixed(2) }}</span>
                  </div>
                  <div class="d-flex justify-space-between mb-2">
                    <span>Tax:</span>
                    <span>{{ currency.currentCurrency?.symbol }}{{ selectedOrder.tax.toFixed(2) }}</span>
                  </div>
                  <div class="d-flex justify-space-between mb-2">
                    <span>Discount:</span>
                    <span>-{{ currency.currentCurrency?.symbol }}{{ selectedOrder.discount.toFixed(2) }}</span>
                  </div>
                  <v-divider class="my-2" />
                  <div class="d-flex justify-space-between font-weight-bold">
                    <span>Total:</span>
                    <span>{{ currency.currentCurrency?.symbol }}{{ selectedOrder.total.toFixed(2) }}</span>
                  </div>
                </v-card-text>
              </v-card>
            </v-col>

            <v-col cols="12" md="6">
              <v-card variant="outlined">
                <v-card-title class="text-subtitle-1">Payment Details</v-card-title>
                <v-card-text>
                  <v-select
                    v-model="paymentData.methodId"
                    :items="paymentMethods"
                    label="Payment Method"
                    item-title="name"
                    item-value="id"
                    required
                  />
                  
                  <v-text-field
                    v-model="paymentData.amount"
                    label="Amount"
                    type="number"
                    :value="selectedOrder.total"
                    readonly
                  />

                  <v-text-field
                    v-model="paymentData.reference"
                    label="Reference Number"
                    placeholder="Transaction ID, check number, etc."
                  />

                  <v-textarea
                    v-model="paymentData.notes"
                    label="Payment Notes"
                    rows="3"
                    placeholder="Additional payment information..."
                  />
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn @click="showPaymentDialog = false">Cancel</v-btn>
          <v-btn
            color="success"
            @click="processPayment"
            :loading="processing"
            :disabled="!paymentData.methodId"
          >
            Process Payment
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Order Details Dialog -->
    <v-dialog v-model="showOrderDialog" max-width="800">
      <v-card v-if="selectedOrder">
        <v-card-title class="d-flex align-center">
          <v-icon class="mr-2">mdi-receipt</v-icon>
          Order Details - {{ selectedOrder.orderNumber }}
        </v-card-title>
        <v-card-text>
          <!-- Order details content similar to process page -->
          <v-row>
            <v-col cols="12" md="6">
              <v-card variant="outlined">
                <v-card-title class="text-subtitle-1">Customer Information</v-card-title>
                <v-card-text>
                  <div><strong>Name:</strong> {{ selectedOrder.customer.name }}</div>
                  <div><strong>Email:</strong> {{ selectedOrder.customer.email }}</div>
                  <div><strong>Phone:</strong> {{ selectedOrder.customer.phone || 'N/A' }}</div>
                </v-card-text>
              </v-card>
            </v-col>
            <v-col cols="12" md="6">
              <v-card variant="outlined">
                <v-card-title class="text-subtitle-1">Payment Information</v-card-title>
                <v-card-text>
                  <div><strong>Status:</strong> 
                    <v-chip
                      :color="getPaymentStatusColor(selectedOrder.paymentStatus)"
                      size="small"
                      class="ml-2"
                    >
                      {{ selectedOrder.paymentStatus }}
                    </v-chip>
                  </div>
                  <div><strong>Method:</strong> {{ selectedOrder.paymentMethod?.name || 'Not set' }}</div>
                  <div><strong>Total:</strong> {{ currency.currentCurrency?.symbol }}{{ selectedOrder.total.toFixed(2) }}</div>
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn @click="showOrderDialog = false">Close</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup lang="ts">
// Page meta
definePageMeta({
  layout: 'worker'
})

import { ref, computed, onMounted } from 'vue'
import { useERPAuthStore } from '~/stores/erpAuthStore'
import { useCurrencyStore } from '~/stores/currencyStore'
import { apiService } from '~/services/apiService'
import type { Order, PaymentMethod } from '~/types/api'

// Stores
const auth = useERPAuthStore()
const currency = useCurrencyStore()

// State
const orders = ref<Order[]>([])
const paymentMethods = ref<PaymentMethod[]>([])
const loading = ref(false)
const processing = ref(false)
const showFilters = ref(false)
const showPaymentDialog = ref(false)
const showOrderDialog = ref(false)
const selectedOrder = ref<Order | null>(null)

// Payment form data
const paymentData = ref({
  methodId: '',
  amount: 0,
  reference: '',
  notes: ''
})

// Filters
const filters = ref({
  paymentStatus: [] as string[],
  search: '',
  dateRange: ''
})

const itemsPerPage = ref(20)

// Settlement statistics
const settlementStats = ref({
  pending: 0,
  pendingAmount: 0,
  settledToday: 0,
  settledTodayAmount: 0
})

// Options
const paymentStatusOptions = [
  { title: 'Pending', value: 'pending' },
  { title: 'Paid', value: 'paid' },
  { title: 'Partial', value: 'partial' },
  { title: 'Refunded', value: 'refunded' },
  { title: 'Failed', value: 'failed' }
]

// Table headers
const tableHeaders = [
  { title: 'Order', key: 'order', sortable: true },
  { title: 'Customer', key: 'customer', sortable: true },
  { title: 'Amount', key: 'amount', sortable: true },
  { title: 'Payment Status', key: 'paymentStatus', sortable: true },
  { title: 'Payment Method', key: 'paymentMethod', sortable: true },
  { title: 'Actions', key: 'actions', sortable: false, width: '120px' }
]

// Computed
const filteredOrders = computed(() => {
  let filtered = [...orders.value]
  
  // Payment status filter
  if (filters.value.paymentStatus.length > 0) {
    filtered = filtered.filter(order => 
      filters.value.paymentStatus.includes(order.paymentStatus)
    )
  }
  
  // Search filter
  if (filters.value.search) {
    const search = filters.value.search.toLowerCase()
    filtered = filtered.filter(order => 
      order.orderNumber.toLowerCase().includes(search) ||
      order.customer.name.toLowerCase().includes(search) ||
      order.customer.email.toLowerCase().includes(search)
    )
  }
  
  return filtered
})

// Methods
const loadOrders = async () => {
  loading.value = true
  try {
    const response = await apiService.getOrders()
    orders.value = response.orders
    calculateSettlementStats()
  } catch (error) {
    console.error('Failed to load orders:', error)
  } finally {
    loading.value = false
  }
}

const loadPaymentMethods = async () => {
  try {
    // Mock payment methods - replace with API call
    paymentMethods.value = [
      { id: '1', name: 'Cash', type: 'cash', isActive: true },
      { id: '2', name: 'Credit Card', type: 'card', isActive: true },
      { id: '3', name: 'Bank Transfer', type: 'transfer', isActive: true },
      { id: '4', name: 'Digital Wallet', type: 'digital', isActive: true }
    ]
  } catch (error) {
    console.error('Failed to load payment methods:', error)
  }
}

const calculateSettlementStats = () => {
  const today = new Date().toDateString()
  
  const pending = orders.value.filter(order => order.paymentStatus === 'pending')
  const settledToday = orders.value.filter(order => 
    order.paymentStatus === 'paid' && 
    new Date(order.settledAt || order.updatedAt).toDateString() === today
  )
  
  settlementStats.value = {
    pending: pending.length,
    pendingAmount: pending.reduce((sum, order) => sum + order.total, 0),
    settledToday: settledToday.length,
    settledTodayAmount: settledToday.reduce((sum, order) => sum + order.total, 0)
  }
}

const applyFilters = () => {
  // Filters are reactive, no additional action needed
}

const clearFilters = () => {
  filters.value = {
    paymentStatus: [],
    search: '',
    dateRange: ''
  }
}

const viewOrder = (order: Order) => {
  selectedOrder.value = order
  showOrderDialog.value = true
}

const openPaymentDialog = (order: Order) => {
  selectedOrder.value = order
  paymentData.value = {
    methodId: '',
    amount: order.total,
    reference: '',
    notes: ''
  }
  showPaymentDialog.value = true
}

const processPayment = async () => {
  if (!selectedOrder.value || !paymentData.value.methodId) return
  
  processing.value = true
  try {
    await apiService.settleOrder(selectedOrder.value.id, {
      paymentMethodId: paymentData.value.methodId,
      amount: paymentData.value.amount,
      reference: paymentData.value.reference,
      notes: paymentData.value.notes
    })
    
    showPaymentDialog.value = false
    selectedOrder.value = null
    await loadOrders()
  } catch (error) {
    console.error('Failed to process payment:', error)
  } finally {
    processing.value = false
  }
}

const printReceipt = async (order: Order) => {
  try {
    const blob = await apiService.generateDocument('receipt', { orderId: order.id })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `receipt-${order.orderNumber}.pdf`
    a.click()
    window.URL.revokeObjectURL(url)
  } catch (error) {
    console.error('Failed to print receipt:', error)
  }
}

const getPaymentStatusColor = (status: string) => {
  switch (status) {
    case 'pending': return 'warning'
    case 'paid': return 'success'
    case 'partial': return 'info'
    case 'refunded': return 'error'
    case 'failed': return 'error'
    default: return 'grey'
  }
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString()
}

// Lifecycle
onMounted(() => {
  loadOrders()
  loadPaymentMethods()
})
</script>

<style scoped>
.orders-settle {
  padding: 24px;
  min-height: 100vh;
}

.stat-card {
  border-left: 4px solid;
  border-left-color: rgb(var(--v-theme-primary));
}
</style>
