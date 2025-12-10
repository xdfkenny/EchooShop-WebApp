<template>
  <div class="orders-process">
    <div class="d-flex align-center justify-space-between mb-6">
      <h1 class="text-h4 font-weight-bold">Process Orders</h1>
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

    <!-- Filters Panel -->
    <v-expand-transition>
      <v-card v-show="showFilters" class="mb-4">
        <v-card-text>
          <v-row>
            <v-col cols="12" md="3">
              <v-select
                v-model="filters.status"
                :items="statusOptions"
                label="Order Status"
                clearable
                multiple
                @update:model-value="applyFilters"
              />
            </v-col>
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

    <!-- Order Queue Tabs -->
    <v-card class="mb-4">
      <v-tabs v-model="activeTab" color="primary">
        <v-tab value="pending">Pending ({{ orderCounts.pending }})</v-tab>
        <v-tab value="preparing">Preparing ({{ orderCounts.preparing }})</v-tab>
        <v-tab value="ready">Ready ({{ orderCounts.ready }})</v-tab>
        <v-tab value="all">All Orders</v-tab>
      </v-tabs>

      <v-divider />

      <v-card-text>
        <v-data-table
          :headers="tableHeaders"
          :items="filteredOrders"
          :loading="loading"
          :items-per-page="itemsPerPage"
          class="elevation-0"
          @click:row="openOrderDetails"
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

          <!-- Total -->
          <template #item.total="{ item }">
            <div class="font-weight-medium">
              {{ currency.currentCurrency?.symbol }}{{ item.total.toFixed(2) }}
            </div>
          </template>

          <!-- Status -->
          <template #item.status="{ item }">
            <v-chip
              :color="getStatusColor(item.status)"
              size="small"
              variant="flat"
            >
              {{ item.status }}
            </v-chip>
          </template>

          <!-- Payment -->
          <template #item.payment="{ item }">
            <v-chip
              :color="getPaymentStatusColor(item.paymentStatus)"
              size="small"
              variant="flat"
            >
              {{ item.paymentStatus }}
            </v-chip>
          </template>

          <!-- Actions -->
          <template #item.actions="{ item }">
            <div class="d-flex gap-1">
              <v-btn
                icon="mdi-eye"
                size="small"
                variant="text"
                @click.stop="viewOrder(item)"
              />
              <v-menu>
                <template #activator="{ props }">
                  <v-btn
                    icon="mdi-dots-vertical"
                    size="small"
                    variant="text"
                    v-bind="props"
                    @click.stop
                  />
                </template>
                <v-list>
                  <v-list-item
                    v-if="item.status === 'pending'"
                    prepend-icon="mdi-check"
                    @click="confirmOrder(item)"
                  >
                    Confirm Order
                  </v-list-item>
                  <v-list-item
                    v-if="item.status === 'confirmed'"
                    prepend-icon="mdi-play"
                    @click="startPreparing(item)"
                  >
                    Start Preparing
                  </v-list-item>
                  <v-list-item
                    v-if="item.status === 'preparing'"
                    prepend-icon="mdi-check-all"
                    @click="markReady(item)"
              >
                Mark Ready
              </v-list-item>
              <v-list-item
                v-if="item.status === 'ready'"
                prepend-icon="mdi-truck"
                @click="completeOrder(item)"
              >
                Complete Order
              </v-list-item>
              <v-divider />
              <v-list-item
                prepend-icon="mdi-cancel"
                @click="cancelOrder(item)"
              >
                Cancel Order
              </v-list-item>
            </v-list>
          </v-menu>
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
      Order Details - {{ selectedOrder.orderNumber }}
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
              <div v-if="selectedOrder.customer.address">
                <strong>Address:</strong><br>
                {{ selectedOrder.customer.address.street }}<br>
                {{ selectedOrder.customer.address.city }}, {{ selectedOrder.customer.address.state }} {{ selectedOrder.customer.address.postalCode }}
              </div>
            </v-card-text>
          </v-card>
        </v-col>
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

      <div v-if="selectedOrder.notes" class="mt-4">
        <v-card variant="outlined">
          <v-card-title class="text-subtitle-1">Order Notes</v-card-title>
          <v-card-text>
            {{ selectedOrder.notes }}
          </v-card-text>
        </v-card>
      </div>
    </v-card-text>
    <v-card-actions>
      <v-spacer />
      <v-btn @click="showOrderDialog = false">Close</v-btn>
    </v-card-actions>
  </v-card>
</v-dialog>

<!-- Status Update Confirmation -->
<v-dialog v-model="showStatusDialog" max-width="400">
  <v-card>
    <v-card-title>Update Order Status</v-card-title>
    <v-card-text>
      Are you sure you want to update order {{ statusUpdateOrder?.orderNumber }} to "{{ statusUpdateOrder?.newStatus }}"?
    </v-card-text>
    <v-card-actions>
      <v-spacer />
      <v-btn @click="showStatusDialog = false">Cancel</v-btn>
      <v-btn
        color="primary"
        @click="updateOrderStatus"
        :loading="updating"
      >
        Update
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
import type { Order, OrderStatus, PaymentStatus } from '~/types/api'

// Stores
const auth = useERPAuthStore()
const currency = useCurrencyStore()

// State
const orders = ref<Order[]>([])
const loading = ref(false)
const updating = ref(false)
const showFilters = ref(false)
const showOrderDialog = ref(false)
const showStatusDialog = ref(false)
const selectedOrder = ref<Order | null>(null)
const statusUpdateOrder = ref<{ order: Order; newStatus: string } | null>(null)

// Filters
const filters = ref({
  status: [] as string[],
  paymentStatus: [] as string[],
  search: ''
})

const activeTab = ref('pending')
const itemsPerPage = ref(20)

// Options
const statusOptions = [
  { title: 'Pending', value: 'pending' },
  { title: 'Confirmed', value: 'confirmed' },
  { title: 'Preparing', value: 'preparing' },
  { title: 'Ready', value: 'ready' },
  { title: 'Completed', value: 'completed' },
  { title: 'Cancelled', value: 'cancelled' }
]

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
  { title: 'Items', key: 'items', sortable: false },
  { title: 'Total', key: 'total', sortable: true },
  { title: 'Status', key: 'status', sortable: true },
  { title: 'Payment', key: 'payment', sortable: true },
  { title: 'Actions', key: 'actions', sortable: false, width: '120px' }
]

const itemHeaders = [
  { title: 'Product', key: 'product' },
  { title: 'Quantity', key: 'quantity' },
  { title: 'Unit Price', key: 'unitPrice' },
  { title: 'Total', key: 'totalPrice' }
]

// Computed
const orderCounts = computed(() => {
  const counts = {
    pending: 0,
    preparing: 0,
    ready: 0,
    completed: 0
  }
  
  orders.value.forEach(order => {
    if (order.status === 'pending') counts.pending++
    else if (order.status === 'preparing') counts.preparing++
    else if (order.status === 'ready') counts.ready++
    else if (order.status === 'completed') counts.completed++
  })
  
  return counts
})

const filteredOrders = computed(() => {
  let filtered = [...orders.value]
  
  // Tab filter
  if (activeTab.value !== 'all') {
    filtered = filtered.filter(order => order.status === activeTab.value)
  }
  
  // Status filter
  if (filters.value.status.length > 0) {
    filtered = filtered.filter(order => 
      filters.value.status.includes(order.status)
    )
  }
  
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
  } catch (error) {
    console.error('Failed to load orders:', error)
  } finally {
    loading.value = false
  }
}

const applyFilters = () => {
  // Filters are reactive, no additional action needed
}

const clearFilters = () => {
  filters.value = {
    status: [],
    paymentStatus: [],
    search: ''
  }
}

const openOrderDetails = (event: any, { item }: { item: any }) => {
  viewOrder(item)
}

const viewOrder = (order: Order) => {
  selectedOrder.value = order
  showOrderDialog.value = true
}

const confirmOrder = (order: Order) => {
  statusUpdateOrder.value = { order, newStatus: 'confirmed' }
  showStatusDialog.value = true
}

const startPreparing = (order: Order) => {
  statusUpdateOrder.value = { order, newStatus: 'preparing' }
  showStatusDialog.value = true
}

const markReady = (order: Order) => {
  statusUpdateOrder.value = { order, newStatus: 'ready' }
  showStatusDialog.value = true
}

const completeOrder = (order: Order) => {
  statusUpdateOrder.value = { order, newStatus: 'completed' }
  showStatusDialog.value = true
}

const cancelOrder = (order: Order) => {
  statusUpdateOrder.value = { order, newStatus: 'cancelled' }
  showStatusDialog.value = true
}

const updateOrderStatus = async () => {
  if (!statusUpdateOrder.value) return
  
  updating.value = true
  try {
    await apiService.updateOrder(statusUpdateOrder.value.order.id, {
      status: statusUpdateOrder.value.newStatus as OrderStatus
    })
    
    showStatusDialog.value = false
    statusUpdateOrder.value = null
    await loadOrders()
  } catch (error) {
    console.error('Failed to update order status:', error)
  } finally {
    updating.value = false
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'pending': return 'warning'
    case 'confirmed': return 'info'
    case 'preparing': return 'primary'
    case 'ready': return 'success'
    case 'completed': return 'success'
    case 'cancelled': return 'error'
    default: return 'grey'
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
})
</script>

<style scoped>
.orders-process {
  padding: 24px;
  min-height: 100vh;
}

:deep(.v-data-table tbody tr:hover) {
  cursor: pointer;
}
</style>
