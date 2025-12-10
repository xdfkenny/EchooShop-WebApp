<template>
  <div class="orders-parked">
    <div class="d-flex align-center justify-space-between mb-6">
      <h1 class="text-h4 font-weight-bold">Parked Orders</h1>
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
          @click="loadParkedOrders"
          :loading="loading"
        >
          Refresh
        </v-btn>
      </div>
    </div>

    <!-- Summary Cards -->
    <v-row class="mb-6">
      <v-col cols="12" sm="6" md="3">
        <v-card class="stat-card" elevation="2">
          <v-card-text>
            <div class="d-flex align-center">
              <v-avatar color="info" size="48" class="mr-3">
                <v-icon>mdi-pause-circle</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold">{{ parkedStats.total }}</div>
                <div class="text-body-2 text-medium-emphasis">Total Parked</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="3">
        <v-card class="stat-card" elevation="2">
          <v-card-text>
            <div class="d-flex align-center">
              <v-avatar color="warning" size="48" class="mr-3">
                <v-icon>mdi-clock-alert</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold">{{ parkedStats.expiringSoon }}</div>
                <div class="text-body-2 text-medium-emphasis">Expiring Soon</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="3">
        <v-card class="stat-card" elevation="2">
          <v-card-text>
            <div class="d-flex align-center">
              <v-avatar color="error" size="48" class="mr-3">
                <v-icon>mdi-timer-off</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold">{{ parkedStats.expired }}</div>
                <div class="text-body-2 text-medium-emphasis">Expired</div>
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
                <v-icon>mdi-cash-usd</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold">{{ currency.currentCurrency?.symbol }}{{ parkedStats.totalValue.toFixed(2) }}</div>
                <div class="text-body-2 text-medium-emphasis">Total Value</div>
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
                v-model="filters.status"
                :items="statusOptions"
                label="Parked Status"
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
              <v-select
                v-model="filters.expiryFilter"
                :items="expiryOptions"
                label="Expiry Status"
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

    <!-- Parked Orders Table -->
    <v-card>
      <v-card-text>
        <v-data-table
          :headers="tableHeaders"
          :items="filteredParkedOrders"
          :loading="loading"
          :items-per-page="itemsPerPage"
          class="elevation-0"
        >
          <!-- Order Info -->
          <template #item.order="{ item }">
            <div>
              <div class="font-weight-medium">{{ item.orderNumber }}</div>
              <div class="text-caption text-medium-emphasis">
                Parked: {{ formatDate(item.parkedAt) }}
              </div>
            </div>
          </template>

          <!-- Customer -->
          <template #item.customer="{ item }">
            <div>
              <div class="font-weight-medium">{{ item.customer.name }}</div>
              <div class="text-caption text-medium-emphasis">{{ item.customer.email }}</div>
            </div>
          </template>

          <!-- Items -->
          <template #item.items="{ item }">
            <div>
              <div class="font-weight-medium">{{ item.items.length }} items</div>
              <div class="text-caption text-medium-emphasis">
                {{ item.items.slice(0, 2).map(i => i.product.name).join(', ') }}
                <span v-if="item.items.length > 2">...</span>
              </div>
            </div>
          </template>

          <!-- Amount -->
          <template #item.amount="{ item }">
            <div class="font-weight-medium">
              {{ currency.currentCurrency?.symbol }}{{ item.total.toFixed(2) }}
            </div>
          </template>

          <!-- Expiry -->
          <template #item.expiry="{ item }">
            <div>
              <v-chip
                :color="getExpiryColor(item.expiresAt)"
                size="small"
                variant="flat"
              >
                {{ getExpiryText(item.expiresAt) }}
              </v-chip>
              <div class="text-caption text-medium-emphasis mt-1">
                {{ formatDate(item.expiresAt) }}
              </div>
            </div>
          </template>

          <!-- Reason -->
          <template #item.reason="{ item }">
            <div class="text-body-2">
              {{ item.parkReason || 'No reason provided' }}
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
                icon="mdi-play"
                size="small"
                variant="text"
                color="success"
                @click="resumeOrder(item)"
                :disabled="isExpired(item.expiresAt)"
              />
              <v-btn
                icon="mdi-delete"
                size="small"
                variant="text"
                color="error"
                @click="deleteOrder(item)"
              />
            </div>
          </template>
        </v-data-table>
      </v-card-text>
    </v-card>

    <!-- Order Details Dialog -->
    <v-dialog v-model="showOrderDialog" max-width="800">
      <v-card v-if="selectedOrder">
        <v-card-title class="d-flex align-center">
          <v-icon class="mr-2">mdi-receipt</v-icon>
          Parked Order Details - {{ selectedOrder.orderNumber }}
        </v-card-title>
        <v-card-text>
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
                <v-card-title class="text-subtitle-1">Parking Information</v-card-title>
                <v-card-text>
                  <div><strong>Parked At:</strong> {{ formatDate(selectedOrder.parkedAt) }}</div>
                  <div><strong>Expires At:</strong> {{ formatDate(selectedOrder.expiresAt) }}</div>
                  <div><strong>Status:</strong> 
                    <v-chip
                      :color="getExpiryColor(selectedOrder.expiresAt)"
                      size="small"
                      class="ml-2"
                    >
                      {{ getExpiryText(selectedOrder.expiresAt) }}
                    </v-chip>
                  </div>
                  <div><strong>Reason:</strong> {{ selectedOrder.parkReason || 'No reason' }}</div>
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>

          <v-card variant="outlined" class="mt-4">
            <v-card-title class="text-subtitle-1">Order Items</v-card-title>
            <v-card-text>
              <v-data-table
                :headers="itemHeaders"
                :items="selectedOrder.items"
                hide-default-footer
                density="compact"
              >
                <template #item.product="{ item }">
                  <div>
                    <div class="font-weight-medium">{{ item.product.name }}</div>
                    <div class="text-caption text-medium-emphasis">{{ item.product.sku }}</div>
                  </div>
                </template>
                <template #item.totalPrice="{ item }">
                  {{ currency.currentCurrency?.symbol }}{{ item.totalPrice.toFixed(2) }}
                </template>
              </v-data-table>
            </v-card-text>
          </v-card>

          <v-row class="mt-4">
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
          </v-row>
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn @click="showOrderDialog = false">Close</v-btn>
          <v-btn
            color="success"
            @click="resumeOrder(selectedOrder)"
            :disabled="isExpired(selectedOrder.expiresAt)"
          >
            Resume Order
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Delete Confirmation -->
    <v-dialog v-model="showDeleteDialog" max-width="400">
      <v-card>
        <v-card-title>Delete Parked Order</v-card-title>
        <v-card-text>
          Are you sure you want to delete the parked order "{{ orderToDelete?.orderNumber }}"? This action cannot be undone.
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn @click="showDeleteDialog = false">Cancel</v-btn>
          <v-btn
            color="error"
            @click="deleteParkedOrder"
            :loading="deleting"
          >
            Delete
          </v-btn>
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
import type { Order } from '~/types/api'

// Extended ParkedOrder interface
interface ParkedOrder extends Order {
  parkedAt: string
  expiresAt: string
  parkReason?: string
}

// Stores
const auth = useERPAuthStore()
const currency = useCurrencyStore()

// State
const parkedOrders = ref<ParkedOrder[]>([])
const loading = ref(false)
const deleting = ref(false)
const showFilters = ref(false)
const showOrderDialog = ref(false)
const showDeleteDialog = ref(false)
const selectedOrder = ref<ParkedOrder | null>(null)
const orderToDelete = ref<ParkedOrder | null>(null)

// Filters
const filters = ref({
  status: [] as string[],
  search: '',
  expiryFilter: ''
})

const itemsPerPage = ref(20)

// Parked order statistics
const parkedStats = ref({
  total: 0,
  expiringSoon: 0,
  expired: 0,
  totalValue: 0
})

// Options
const statusOptions = [
  { title: 'Active', value: 'active' },
  { title: 'Expiring Soon', value: 'expiring-soon' },
  { title: 'Expired', value: 'expired' }
]

const expiryOptions = [
  { title: 'All', value: '' },
  { title: 'Active', value: 'active' },
  { title: 'Expiring Soon (24h)', value: 'expiring-soon' },
  { title: 'Expired', value: 'expired' }
]

// Table headers
const tableHeaders = [
  { title: 'Order', key: 'order', sortable: true },
  { title: 'Customer', key: 'customer', sortable: true },
  { title: 'Items', key: 'items', sortable: false },
  { title: 'Amount', key: 'amount', sortable: true },
  { title: 'Expires', key: 'expiry', sortable: true },
  { title: 'Reason', key: 'reason', sortable: false },
  { title: 'Actions', key: 'actions', sortable: false, width: '120px' }
]

const itemHeaders = [
  { title: 'Product', key: 'product' },
  { title: 'Quantity', key: 'quantity' },
  { title: 'Unit Price', key: 'unitPrice' },
  { title: 'Total', key: 'totalPrice' }
]

// Computed
const filteredParkedOrders = computed(() => {
  let filtered = [...parkedOrders.value]
  
  // Status filter
  if (filters.value.status.length > 0) {
    filtered = filtered.filter(order => {
      const status = getOrderStatus(order)
      return filters.value.status.includes(status)
    })
  }
  
  // Expiry filter
  if (filters.value.expiryFilter) {
    filtered = filtered.filter(order => {
      const status = getOrderStatus(order)
      return status === filters.value.expiryFilter
    })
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
const loadParkedOrders = async () => {
  loading.value = true
  try {
    // Mock parked orders - replace with actual API call
    const mockParkedOrders: ParkedOrder[] = [
      {
        id: '1',
        orderNumber: 'PO-001',
        customer: {
          id: '1',
          name: 'John Doe',
          email: 'john@example.com',
          phone: '+1234567890',
          isActive: true,
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-01T00:00:00Z'
        },
        items: [
          {
            id: '1',
            product: {
              id: '1',
              name: 'Sample Product',
              sku: 'PROD-001',
              category: { id: '1', name: 'Category', level: 1, isActive: true },
              images: [],
              prices: { retail: 100, wholesale: 80, box: 90, member: 85, currency: 'USD' },
              inventory: { quantity: 50, reserved: 0, available: 50, lowStockThreshold: 10, reorderPoint: 20 },
              status: 'active',
              createdAt: '2024-01-01T00:00:00Z',
              updatedAt: '2024-01-01T00:00:00Z'
            },
            quantity: 2,
            unitPrice: 100,
            totalPrice: 200,
            discount: 0
          }
        ],
        status: 'pending',
        subtotal: 200,
        tax: 20,
        total: 220,
        discount: 0,
        currency: 'USD',
        paymentStatus: 'pending',
        notes: 'Customer will return tomorrow',
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
        parkedAt: '2024-01-01T10:00:00Z',
        expiresAt: '2024-01-03T10:00:00Z',
        parkReason: 'Customer forgot wallet'
      }
    ]
    
    parkedOrders.value = mockParkedOrders
    calculateParkedStats()
  } catch (error) {
    console.error('Failed to load parked orders:', error)
  } finally {
    loading.value = false
  }
}

const calculateParkedStats = () => {
  const now = new Date()
  const twentyFourHoursFromNow = new Date(now.getTime() + 24 * 60 * 60 * 1000)
  
  parkedStats.value = {
    total: parkedOrders.value.length,
    expiringSoon: parkedOrders.value.filter(order => 
      new Date(order.expiresAt) <= twentyFourHoursFromNow && new Date(order.expiresAt) > now
    ).length,
    expired: parkedOrders.value.filter(order => 
      new Date(order.expiresAt) <= now
    ).length,
    totalValue: parkedOrders.value.reduce((sum, order) => sum + order.total, 0)
  }
}

const applyFilters = () => {
  // Filters are reactive, no additional action needed
}

const clearFilters = () => {
  filters.value = {
    status: [],
    search: '',
    expiryFilter: ''
  }
}

const getOrderStatus = (order: ParkedOrder) => {
  const now = new Date()
  const expiryDate = new Date(order.expiresAt)
  const twentyFourHoursFromNow = new Date(now.getTime() + 24 * 60 * 60 * 1000)
  
  if (expiryDate <= now) return 'expired'
  if (expiryDate <= twentyFourHoursFromNow) return 'expiring-soon'
  return 'active'
}

const isExpired = (expiresAt: string) => {
  return new Date(expiresAt) <= new Date()
}

const getExpiryColor = (expiresAt: string) => {
  const status = getOrderStatus({ ...selectedOrder.value!, expiresAt } as ParkedOrder)
  switch (status) {
    case 'expired': return 'error'
    case 'expiring-soon': return 'warning'
    case 'active': return 'success'
    default: return 'grey'
  }
}

const getExpiryText = (expiresAt: string) => {
  const status = getOrderStatus({ ...selectedOrder.value!, expiresAt } as ParkedOrder)
  switch (status) {
    case 'expired': return 'Expired'
    case 'expiring-soon': return 'Expiring Soon'
    case 'active': return 'Active'
    default: return 'Unknown'
  }
}

const viewOrder = (order: ParkedOrder) => {
  selectedOrder.value = order
  showOrderDialog.value = true
}

const resumeOrder = async (order: ParkedOrder) => {
  try {
    // Logic to resume the order - would call API to unpark the order
    console.log('Resuming order:', order.orderNumber)
    // await apiService.resumeParkedOrder(order.id)
    
    // Navigate back to order processing
    await navigateTo('/worker/orders/process')
  } catch (error) {
    console.error('Failed to resume order:', error)
  }
}

const deleteOrder = (order: ParkedOrder) => {
  orderToDelete.value = order
  showDeleteDialog.value = true
}

const deleteParkedOrder = async () => {
  if (!orderToDelete.value) return
  
  deleting.value = true
  try {
    // Logic to delete the parked order
    console.log('Deleting parked order:', orderToDelete.value.orderNumber)
    // await apiService.deleteParkedOrder(orderToDelete.value.id)
    
    showDeleteDialog.value = false
    orderToDelete.value = null
    await loadParkedOrders()
  } catch (error) {
    console.error('Failed to delete parked order:', error)
  } finally {
    deleting.value = false
  }
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString() + ' ' + 
         new Date(dateString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

// Lifecycle
onMounted(() => {
  loadParkedOrders()
})
</script>

<style scoped>
.orders-parked {
  padding: 24px;
  min-height: 100vh;
}

.stat-card {
  border-left: 4px solid;
  border-left-color: rgb(var(--v-theme-primary));
}
</style>
