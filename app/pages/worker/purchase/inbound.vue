<template>
  <div class="purchase-inbound">
    <div class="d-flex align-center justify-space-between mb-6">
      <h1 class="text-h4 font-weight-bold">Inbound Receiving</h1>
      <div class="d-flex gap-2">
        <v-btn
          color="primary"
          prepend-icon="mdi-barcode-scan"
          @click="startScanning"
          v-if="auth.hasPermission('purchase:edit')"
        >
          Start Scanning
        </v-btn>
        <v-btn
          color="success"
          prepend-icon="mdi-refresh"
          @click="loadPurchaseOrders"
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
                <v-icon>mdi-package-down</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold">{{ inboundStats.pendingReceiving }}</div>
                <div class="text-body-2 text-medium-emphasis">Pending Receiving</div>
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
                <v-icon>mdi-package-variant</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold">{{ inboundStats.partiallyReceived }}</div>
                <div class="text-body-2 text-medium-emphasis">Partially Received</div>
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
                <v-icon>mdi-check-all</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold">{{ inboundStats.receivedToday }}</div>
                <div class="text-body-2 text-medium-emphasis">Received Today</div>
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
                <v-icon>mdi-cube-outline</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold">{{ inboundStats.totalItemsReceived }}</div>
                <div class="text-body-2 text-medium-emphasis">Items Received Today</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Search and Filters -->
    <v-card class="mb-4">
      <v-card-text>
        <v-row>
          <v-col cols="12" md="3">
            <v-text-field
              v-model="searchQuery"
              label="Search orders..."
              prepend-inner-icon="mdi-magnify"
              clearable
              @update:model-value="searchOrders"
            />
          </v-col>
          <v-col cols="12" md="2">
            <v-select
              v-model="selectedStatus"
              :items="statusOptions"
              label="Status"
              clearable
              @update:model-value="filterOrders"
            />
          </v-col>
          <v-col cols="12" md="3">
            <v-select
              v-model="selectedSupplier"
              :items="supplierOptions"
              label="Supplier"
              clearable
              item-title="name"
              item-value="id"
              @update:model-value="filterOrders"
            />
          </v-col>
          <v-col cols="12" md="2">
            <v-text-field
              v-model="dateRange"
              label="Date Range"
              type="date"
              clearable
              @update:model-value="filterOrders"
            />
          </v-col>
          <v-col cols="12" md="2">
            <v-btn
              variant="text"
              prepend-icon="mdi-refresh"
              @click="loadPurchaseOrders"
              :loading="loading"
            >
              Refresh
            </v-btn>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <!-- Purchase Orders Table -->
    <v-card>
      <v-card-text>
        <v-data-table
          :headers="tableHeaders"
          :items="filteredPurchaseOrders"
          :loading="loading"
          :items-per-page="itemsPerPage"
          class="elevation-1"
        >
          <!-- Order Info -->
          <template #item.purchaseNumber="{ item }">
            <div>
              <div class="font-weight-medium">{{ item.purchaseNumber }}</div>
              <div class="text-caption text-medium-emphasis">{{ formatDate(item.createdAt) }}</div>
            </div>
          </template>

          <!-- Supplier -->
          <template #item.supplier="{ item }">
            <div>
              <div class="font-weight-medium">{{ item.supplier.name }}</div>
              <div class="text-caption text-medium-emphasis">{{ item.supplier.email }}</div>
            </div>
          </template>

          <!-- Items Summary -->
          <template #item.items="{ item }">
            <div>
              <div class="font-weight-medium">{{ item.items.length }} items</div>
              <div class="text-caption text-medium-emphasis">
                {{ getReceivedCount(item) }} / {{ getTotalCount(item) }} received
              </div>
            </div>
          </template>

          <!-- Progress -->
          <template #item.progress="{ item }">
            <v-progress-linear
              :model-value="getReceivingProgress(item)"
              height="8"
              rounded
              :color="getProgressColor(item)"
            />
            <div class="text-caption text-medium-emphasis mt-1">
              {{ getReceivingProgress(item) }}% received
            </div>
          </template>

          <!-- Status -->
          <template #item.status="{ item }">
            <v-chip
              :color="getStatusColor(item.status)"
              size="small"
              variant="flat"
            >
              {{ getStatusText(item.status) }}
            </v-chip>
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
                icon="mdi-package-down"
                size="small"
                variant="text"
                color="primary"
                @click="receiveItems(item)"
                v-if="canReceive(item)"
              />
              <v-menu>
                <template #activator="{ props }">
                  <v-btn
                    icon="mdi-dots-vertical"
                    size="small"
                    variant="text"
                    v-bind="props"
                  />
                </template>
                <v-list>
                  <v-list-item
                    prepend-icon="mdi-barcode"
                    @click="printBarcode(item)"
                  >
                    Print Barcode
                  </v-list-item>
                  <v-list-item
                    prepend-icon="mdi-clipboard-check"
                    @click="viewReceivingHistory(item)"
                  >
                    Receiving History
                  </v-list-item>
                  <v-divider v-if="canCompleteReceiving(item)" />
                  <v-list-item
                    v-if="canCompleteReceiving(item)"
                    prepend-icon="mdi-check-all"
                    @click="completeReceiving(item)"
                  >
                    Complete Receiving
                  </v-list-item>
                </v-list>
              </v-menu>
            </div>
          </template>
        </v-data-table>
      </v-card-text>
    </v-card>

    <!-- Receiving Dialog -->
    <v-dialog v-model="showReceivingDialog" max-width="1200">
      <v-card v-if="selectedOrder">
        <v-card-title class="d-flex align-center">
          <v-icon class="mr-2">mdi-package-down</v-icon>
          Receive Items - {{ selectedOrder.purchaseNumber }}
        </v-card-title>
        <v-card-text>
          <v-row>
            <v-col cols="12" md="6">
              <v-card variant="outlined">
                <v-card-title class="text-subtitle-1">Order Information</v-card-title>
                <v-card-text>
                  <div><strong>Order Number:</strong> {{ selectedOrder.purchaseNumber }}</div>
                  <div><strong>Supplier:</strong> {{ selectedOrder.supplier.name }}</div>
                  <div><strong>Created:</strong> {{ formatDate(selectedOrder.createdAt) }}</div>
                  <div><strong>Status:</strong> 
                    <v-chip
                      :color="getStatusColor(selectedOrder.status)"
                      size="small"
                      class="ml-2"
                    >
                      {{ getStatusText(selectedOrder.status) }}
                    </v-chip>
                  </div>
                </v-card-text>
              </v-card>
            </v-col>
            <v-col cols="12" md="6">
              <v-card variant="outlined">
                <v-card-title class="text-subtitle-1">Receiving Information</v-card-title>
                <v-card-text>
                  <v-text-field
                    v-model="receivingData.receivedBy"
                    label="Received By *"
                    :rules="[required]"
                    required
                  />
                  <v-text-field
                    v-model="receivingData.notes"
                    label="Receiving Notes"
                    placeholder="Any notes about the receiving process..."
                  />
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>

          <v-card variant="outlined" class="mt-4">
            <v-card-title class="d-flex justify-space-between align-center">
              <span>Items to Receive</span>
              <v-btn
                color="primary"
                size="small"
                prepend-icon="mdi-barcode-scan"
                @click="scanBarcode"
              >
                Scan Barcode
              </v-btn>
            </v-card-title>
            <v-card-text>
              <v-data-table
                :headers="receivingHeaders"
                :items="receivingData.items"
                hide-default-footer
                density="compact"
              >
                <template #item.product="{ item }">
                  <div>
                    <div class="font-weight-medium">{{ item.product.name }}</div>
                    <div class="text-caption text-medium-emphasis">{{ item.product.sku }}</div>
                  </div>
                </template>
                <template #item.ordered="{ item }">
                  {{ item.quantity }}
                </template>
                <template #item.received="{ item }">
                  <v-text-field
                    v-model="item.receivedQuantity"
                    type="number"
                    min="0"
                    :max="item.quantity"
                    label="Quantity"
                    density="compact"
                    hide-details
                    @update:model-value="updateReceivingProgress"
                  />
                </template>
                <template #item.remaining="{ item }">
                  {{ item.quantity - (item.receivedQuantity || 0) }}
                </template>
                <template #item.status="{ item }">
                  <v-chip
                    :color="getReceivingStatusColor(item)"
                    size="small"
                    variant="flat"
                  >
                    {{ getReceivingStatusText(item) }}
                  </v-chip>
                </template>
              </v-data-table>
            </v-card-text>
          </v-card>

          <v-card variant="outlined" class="mt-4">
            <v-card-title class="text-subtitle-1">Receiving Summary</v-card-title>
            <v-card-text>
              <div class="d-flex justify-space-between mb-2">
                <span>Total Items Ordered:</span>
                <span>{{ receivingSummary.totalOrdered }}</span>
              </div>
              <div class="d-flex justify-space-between mb-2">
                <span>Items Received:</span>
                <span>{{ receivingSummary.totalReceived }}</span>
              </div>
              <div class="d-flex justify-space-between mb-2">
                <span>Items Remaining:</span>
                <span>{{ receivingSummary.totalRemaining }}</span>
              </div>
              <v-divider class="my-2" />
              <div class="d-flex justify-space-between font-weight-bold">
                <span>Completion:</span>
                <span>{{ receivingSummary.completionPercentage }}%</span>
              </div>
            </v-card-text>
          </v-card>
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn @click="showReceivingDialog = false">Cancel</v-btn>
          <v-btn
            color="success"
            @click="saveReceiving"
            :loading="saving"
            :disabled="receivingSummary.totalReceived === 0"
          >
            Save Receiving
          </v-btn>
          <v-btn
            color="primary"
            @click="completeReceiving"
            v-if="canCompleteReceiving(selectedOrder)"
          >
            Complete Order
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Order Details Dialog -->
    <v-dialog v-model="showDetailsDialog" max-width="1000">
      <v-card v-if="selectedOrder">
        <v-card-title class="d-flex align-center">
          <v-icon class="mr-2">mdi-clipboard-list</v-icon>
          Order Details - {{ selectedOrder.purchaseNumber }}
        </v-card-title>
        <v-card-text>
          <!-- Similar to purchase orders details -->
          <v-row>
            <v-col cols="12" md="6">
              <v-card variant="outlined">
                <v-card-title class="text-subtitle-1">Order Information</v-card-title>
                <v-card-text>
                  <div><strong>Order Number:</strong> {{ selectedOrder.purchaseNumber }}</div>
                  <div><strong>Status:</strong> 
                    <v-chip
                      :color="getStatusColor(selectedOrder.status)"
                      size="small"
                      class="ml-2"
                    >
                      {{ getStatusText(selectedOrder.status) }}
                    </v-chip>
                  </div>
                  <div><strong>Created:</strong> {{ formatDate(selectedOrder.createdAt) }}</div>
                  <div v-if="selectedOrder.receivedAt"><strong>Received:</strong> {{ formatDate(selectedOrder.receivedAt) }}</div>
                </v-card-text>
              </v-card>
            </v-col>
            <v-col cols="12" md="6">
              <v-card variant="outlined">
                <v-card-title class="text-subtitle-1">Supplier Information</v-card-title>
                <v-card-text>
                  <div><strong>Name:</strong> {{ selectedOrder.supplier.name }}</div>
                  <div><strong>Email:</strong> {{ selectedOrder.supplier.email }}</div>
                  <div><strong>Phone:</strong> {{ selectedOrder.supplier.phone || 'N/A' }}</div>
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>

          <v-card variant="outlined" class="mt-4">
            <v-card-title class="text-subtitle-1">Items</v-card-title>
            <v-card-text>
              <v-data-table
                :headers="itemDetailsHeaders"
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
                <template #item.received="{ item }">
                  <div v-if="item.receivedQuantity > 0">
                    {{ item.receivedQuantity }} / {{ item.quantity }}
                  </div>
                  <div v-else class="text-caption text-medium-emphasis">
                    Not received
                  </div>
                </template>
              </v-data-table>
            </v-card-text>
          </v-card>
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn @click="showDetailsDialog = false">Close</v-btn>
          <v-btn
            color="primary"
            @click="receiveItems(selectedOrder)"
            v-if="canReceive(selectedOrder)"
          >
            Receive Items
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
import type { Purchase, Supplier } from '~/types/api'

// Stores
const auth = useERPAuthStore()
const currency = useCurrencyStore()

// State
const purchaseOrders = ref<Purchase[]>([])
const suppliers = ref<Supplier[]>([])
const loading = ref(false)
const saving = ref(false)
const searchQuery = ref('')
const selectedStatus = ref('')
const selectedSupplier = ref('')
const dateRange = ref('')
const currentPage = ref(1)
const itemsPerPage = ref(10)

// Dialogs
const showReceivingDialog = ref(false)
const showDetailsDialog = ref(false)
const selectedOrder = ref<Purchase | null>(null)

// Receiving form data
const receivingData = ref({
  receivedBy: '',
  notes: '',
  items: [] as Array<{
    productId: string
    product: any
    quantity: number
    receivedQuantity: number
  }>
})

// Inbound statistics
const inboundStats = ref({
  pendingReceiving: 0,
  partiallyReceived: 0,
  receivedToday: 0,
  totalItemsReceived: 0
})

// Options
const statusOptions = [
  { title: 'Pending', value: 'pending' },
  { title: 'Ordered', value: 'ordered' },
  { title: 'Partial Received', value: 'partial_received' },
  { title: 'Received', value: 'received' }
]

const supplierOptions = computed(() => suppliers.value.map(s => ({ 
  id: s.id, 
  name: s.name 
})))

// Validation rules
const required = (v: string) => !!v || 'This field is required'

// Table headers
const tableHeaders = computed(() => [
  { title: 'Order #', key: 'purchaseNumber', sortable: true },
  { title: 'Supplier', key: 'supplier', sortable: true },
  { title: 'Items', key: 'items', sortable: false },
  { title: 'Progress', key: 'progress', sortable: false },
  { title: 'Status', key: 'status', sortable: true },
  { title: 'Actions', key: 'actions', sortable: false, width: '120px' }
])

const receivingHeaders = [
  { title: 'Product', key: 'product' },
  { title: 'Ordered', key: 'ordered' },
  { title: 'Received', key: 'received' },
  { title: 'Remaining', key: 'remaining' },
  { title: 'Status', key: 'status' }
]

const itemDetailsHeaders = [
  { title: 'Product', key: 'product' },
  { title: 'Quantity', key: 'quantity' },
  { title: 'Unit Price', key: 'unitPrice' },
  { title: 'Total', key: 'totalPrice' },
  { title: 'Received', key: 'received' }
]

// Computed
const filteredPurchaseOrders = computed(() => {
  let filtered = [...purchaseOrders.value]
  
  // Status filter
  if (selectedStatus.value) {
    filtered = filtered.filter(order => order.status === selectedStatus.value)
  }
  
  // Supplier filter
  if (selectedSupplier.value) {
    filtered = filtered.filter(order => order.supplier.id === selectedSupplier.value)
  }
  
  // Search filter
  if (searchQuery.value) {
    const search = searchQuery.value.toLowerCase()
    filtered = filtered.filter(order => 
      order.purchaseNumber.toLowerCase().includes(search) ||
      order.supplier.name.toLowerCase().includes(search)
    )
  }
  
  return filtered
})

const receivingSummary = computed(() => {
  const totalOrdered = receivingData.value.items.reduce((sum, item) => sum + item.quantity, 0)
  const totalReceived = receivingData.value.items.reduce((sum, item) => sum + (item.receivedQuantity || 0), 0)
  const totalRemaining = totalOrdered - totalReceived
  const completionPercentage = totalOrdered > 0 ? Math.round((totalReceived / totalOrdered) * 100) : 0
  
  return { totalOrdered, totalReceived, totalRemaining, completionPercentage }
})

// Methods
const loadPurchaseOrders = async () => {
  loading.value = true
  try {
    // Mock purchase orders data - replace with actual API call
    const mockOrders: Purchase[] = [
      {
        id: '1',
        purchaseNumber: 'PO-001',
        supplier: {
          id: '1',
          name: 'Global Supplies Inc.',
          email: 'contact@globalsupplies.com',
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
            quantity: 10,
            unitPrice: 50,
            totalPrice: 500,
            receivedQuantity: 0
          }
        ],
        status: 'ordered',
        subtotal: 500,
        tax: 50,
        total: 550,
        currency: 'USD',
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z'
      }
    ]
    
    purchaseOrders.value = mockOrders
    calculateInboundStats()
  } catch (error) {
    console.error('Failed to load purchase orders:', error)
  } finally {
    loading.value = false
  }
}

const loadSuppliers = async () => {
  try {
    // Mock suppliers - replace with actual API call
    suppliers.value = [
      {
        id: '1',
        name: 'Global Supplies Inc.',
        email: 'contact@globalsupplies.com',
        isActive: true,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z'
      }
    ]
  } catch (error) {
    console.error('Failed to load suppliers:', error)
  }
}

const calculateInboundStats = () => {
  const today = new Date().toDateString()
  
  inboundStats.value = {
    pendingReceiving: purchaseOrders.value.filter(order => order.status === 'ordered').length,
    partiallyReceived: purchaseOrders.value.filter(order => order.status === 'partial_received').length,
    receivedToday: purchaseOrders.value.filter(order => 
      order.status === 'received' && 
      new Date(order.receivedAt || order.updatedAt).toDateString() === today
    ).length,
    totalItemsReceived: purchaseOrders.value.reduce((sum, order) => 
      sum + order.items.reduce((itemSum, item) => itemSum + (item.receivedQuantity || 0), 0), 0
    )
  }
}

const searchOrders = () => {
  currentPage.value = 1
}

const filterOrders = () => {
  currentPage.value = 1
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'pending': return 'warning'
    case 'ordered': return 'info'
    case 'partial_received': return 'primary'
    case 'received': return 'success'
    case 'cancelled': return 'error'
    default: return 'grey'
  }
}

const getStatusText = (status: string) => {
  switch (status) {
    case 'pending': return 'Pending'
    case 'ordered': return 'Ordered'
    case 'partial_received': return 'Partial Received'
    case 'received': return 'Received'
    case 'cancelled': return 'Cancelled'
    default: return status
  }
}

const getReceivedCount = (order: Purchase) => {
  return order.items.reduce((sum, item) => sum + (item.receivedQuantity || 0), 0)
}

const getTotalCount = (order: Purchase) => {
  return order.items.reduce((sum, item) => sum + item.quantity, 0)
}

const getReceivingProgress = (order: Purchase) => {
  const total = getTotalCount(order)
  const received = getReceivedCount(order)
  return total > 0 ? Math.round((received / total) * 100) : 0
}

const getProgressColor = (order: Purchase) => {
  const progress = getReceivingProgress(order)
  if (progress === 100) return 'success'
  if (progress > 0) return 'primary'
  return 'warning'
}

const canReceive = (order: Purchase) => {
  return ['ordered', 'partial_received'].includes(order.status)
}

const canCompleteReceiving = (order: Purchase | null) => {
  if (!order) return false
  return getReceivingProgress(order) === 100
}

const getReceivingStatusColor = (item: any) => {
  const received = item.receivedQuantity || 0
  if (received === 0) return 'warning'
  if (received === item.quantity) return 'success'
  return 'primary'
}

const getReceivingStatusText = (item: any) => {
  const received = item.receivedQuantity || 0
  if (received === 0) return 'Pending'
  if (received === item.quantity) return 'Complete'
  return 'Partial'
}

const viewOrder = (order: Purchase) => {
  selectedOrder.value = order
  showDetailsDialog.value = true
}

const receiveItems = (order: Purchase) => {
  selectedOrder.value = order
  receivingData.value = {
    receivedBy: '',
    notes: '',
    items: order.items.map(item => ({
      productId: item.product.id,
      product: item.product,
      quantity: item.quantity,
      receivedQuantity: item.receivedQuantity || 0
    }))
  }
  showReceivingDialog.value = true
}

const saveReceiving = async () => {
  if (!selectedOrder.value) return
  
  saving.value = true
  try {
    // await apiService.receiveItems(selectedOrder.value.id, receivingData.value)
    console.log('Saving receiving data:', receivingData.value)
    
    showReceivingDialog.value = false
    await loadPurchaseOrders()
  } catch (error) {
    console.error('Failed to save receiving:', error)
  } finally {
    saving.value = false
  }
}

const completeReceiving = async (order?: Purchase) => {
  const targetOrder = order || selectedOrder.value
  if (!targetOrder) return
  
  try {
    // await apiService.completeReceiving(targetOrder.id)
    console.log('Completing receiving for order:', targetOrder.purchaseNumber)
    
    showReceivingDialog.value = false
    await loadPurchaseOrders()
  } catch (error) {
    console.error('Failed to complete receiving:', error)
  }
}

const startScanning = () => {
  console.log('Starting barcode scanning...')
  // Implement barcode scanning functionality
}

const scanBarcode = () => {
  console.log('Scanning barcode...')
  // Implement barcode scanning for specific item
}

const printBarcode = (order: Purchase) => {
  try {
    console.log('Printing barcode for order:', order.purchaseNumber)
  } catch (error) {
    console.error('Failed to print barcode:', error)
  }
}

const viewReceivingHistory = (order: Purchase) => {
  console.log('Viewing receiving history for order:', order.purchaseNumber)
  // Implement receiving history view
}

const updateReceivingProgress = () => {
  // Progress is reactive, no additional action needed
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString()
}

// Lifecycle
onMounted(() => {
  loadPurchaseOrders()
  loadSuppliers()
})
</script>

<style scoped>
.purchase-inbound {
  padding: 24px;
  min-height: 100vh;
}

.stat-card {
  border-left: 4px solid;
  border-left-color: rgb(var(--v-theme-primary));
}

:deep(.v-data-table) {
  border-radius: 8px;
}
</style>
