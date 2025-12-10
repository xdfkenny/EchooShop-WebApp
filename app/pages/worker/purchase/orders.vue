<template>
  <div class="purchase-orders">
    <div class="d-flex align-center justify-space-between mb-6">
      <h1 class="text-h4 font-weight-bold">Purchase Orders</h1>
      <div class="d-flex gap-2">
        <v-btn
          color="primary"
          prepend-icon="mdi-plus"
          @click="showCreateDialog = true"
          v-if="auth.hasPermission('purchase:edit')"
        >
          New Purchase Order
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
                <v-icon>mdi-clipboard-list</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold">{{ purchaseStats.total }}</div>
                <div class="text-body-2 text-medium-emphasis">Total Orders</div>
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
                <v-icon>mdi-clock</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold">{{ purchaseStats.pending }}</div>
                <div class="text-body-2 text-medium-emphasis">Pending</div>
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
                <div class="text-h4 font-weight-bold">{{ purchaseStats.received }}</div>
                <div class="text-body-2 text-medium-emphasis">Received</div>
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
                <v-icon>mdi-cash-usd</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold">{{ currency.currentCurrency?.symbol }}{{ purchaseStats.totalValue.toFixed(2) }}</div>
                <div class="text-body-2 text-medium-emphasis">Total Value</div>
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
                icon="mdi-pencil"
                size="small"
                variant="text"
                color="primary"
                @click="editOrder(item)"
                v-if="auth.hasPermission('purchase:edit') && item.status === 'pending'"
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
                    prepend-icon="mdi-download"
                    @click="downloadPDF(item)"
                  >
                    Download PDF
                  </v-list-item>
                  <v-list-item
                    prepend-icon="mdi-email"
                    @click="emailOrder(item)"
                  >
                    Email Supplier
                  </v-list-item>
                  <v-divider v-if="item.status === 'ordered'" />
                  <v-list-item
                    v-if="item.status === 'ordered'"
                    prepend-icon="mdi-package-down"
                    @click="receiveOrder(item)"
                  >
                    Receive Items
                  </v-list-item>
                  <v-list-item
                    v-if="item.status === 'pending'"
                    prepend-icon="mdi-close"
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
    <v-dialog v-model="showDetailsDialog" max-width="1000">
      <v-card v-if="selectedOrder">
        <v-card-title class="d-flex align-center">
          <v-icon class="mr-2">mdi-clipboard-list</v-icon>
          Purchase Order Details - {{ selectedOrder.purchaseNumber }}
        </v-card-title>
        <v-card-text>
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
                  <div><strong>Last Updated:</strong> {{ formatDate(selectedOrder.updatedAt) }}</div>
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
                  <div><strong>Contact:</strong> {{ selectedOrder.supplier.contactPerson || 'N/A' }}</div>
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
                  <v-divider class="my-2" />
                  <div class="d-flex justify-space-between font-weight-bold">
                    <span>Total:</span>
                    <span>{{ currency.currentCurrency?.symbol }}{{ selectedOrder.total.toFixed(2) }}</span>
                  </div>
                </v-card-text>
              </v-card>
            </v-col>
            <v-col cols="12" md="6" v-if="selectedOrder.notes">
              <v-card variant="outlined">
                <v-card-title class="text-subtitle-1">Notes</v-card-title>
                <v-card-text>
                  {{ selectedOrder.notes }}
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn @click="showDetailsDialog = false">Close</v-btn>
          <v-btn
            color="primary"
            @click="editOrder(selectedOrder)"
            v-if="auth.hasPermission('purchase:edit') && selectedOrder.status === 'pending'"
          >
            Edit
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Create/Edit Order Dialog -->
    <v-dialog v-model="showCreateDialog" max-width="1200">
      <v-card>
        <v-card-title>
          {{ selectedOrder ? 'Edit Purchase Order' : 'Create New Purchase Order' }}
        </v-card-title>
        <v-card-text>
          <v-form ref="orderForm" v-model="validForm">
            <v-row>
              <v-col cols="12" md="6">
                <v-select
                  v-model="orderData.supplierId"
                  :items="supplierOptions"
                  label="Supplier *"
                  item-title="name"
                  item-value="id"
                  :rules="[required]"
                  required
                />
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="orderData.notes"
                  label="Order Notes"
                  placeholder="Additional information for the supplier..."
                />
              </v-col>
            </v-row>

            <!-- Order Items -->
            <v-card variant="outlined" class="mt-4">
              <v-card-title class="d-flex justify-space-between align-center">
                <span>Order Items</span>
                <v-btn
                  color="primary"
                  size="small"
                  prepend-icon="mdi-plus"
                  @click="addOrderItem"
                >
                  Add Item
                </v-btn>
              </v-card-title>
              <v-card-text>
                <v-row v-for="(item, index) in orderData.items" :key="index" class="mb-2">
                  <v-col cols="12" md="4">
                    <v-select
                      v-model="item.productId"
                      :items="productOptions"
                      label="Product *"
                      item-title="name"
                      item-value="id"
                      :rules="[required]"
                      required
                      @update:model-value="updateItemPrice(index)"
                    />
                  </v-col>
                  <v-col cols="12" md="2">
                    <v-text-field
                      v-model="item.quantity"
                      label="Quantity *"
                      type="number"
                      min="1"
                      :rules="[required, positiveNumber]"
                      required
                      @update:model-value="updateItemTotal(index)"
                    />
                  </v-col>
                  <v-col cols="12" md="2">
                    <v-text-field
                      v-model="item.unitPrice"
                      label="Unit Price *"
                      type="number"
                      min="0"
                      step="0.01"
                      :rules="[required, positiveNumber]"
                      required
                      @update:model-value="updateItemTotal(index)"
                    />
                  </v-col>
                  <v-col cols="12" md="2">
                    <v-text-field
                      :model-value="item.totalPrice.toFixed(2)"
                      label="Total"
                      readonly
                    />
                  </v-col>
                  <v-col cols="12" md="2">
                    <v-btn
                      icon="mdi-delete"
                      size="small"
                      variant="text"
                      color="error"
                      @click="removeOrderItem(index)"
                    />
                  </v-col>
                </v-row>
              </v-card-text>
            </v-card>

            <!-- Order Summary -->
            <v-card variant="outlined" class="mt-4">
              <v-card-title class="text-subtitle-1">Order Summary</v-card-title>
              <v-card-text>
                <div class="d-flex justify-space-between mb-2">
                  <span>Subtotal:</span>
                  <span>{{ currency.currentCurrency?.symbol }}{{ orderSummary.subtotal.toFixed(2) }}</span>
                </div>
                <div class="d-flex justify-space-between mb-2">
                  <span>Tax (10%):</span>
                  <span>{{ currency.currentCurrency?.symbol }}{{ orderSummary.tax.toFixed(2) }}</span>
                </div>
                <v-divider class="my-2" />
                <div class="d-flex justify-space-between font-weight-bold">
                  <span>Total:</span>
                  <span>{{ currency.currentCurrency?.symbol }}{{ orderSummary.total.toFixed(2) }}</span>
                </div>
              </v-card-text>
            </v-card>
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn @click="showCreateDialog = false">Cancel</v-btn>
          <v-btn
            color="primary"
            @click="saveOrder"
            :loading="saving"
            :disabled="!validForm || orderData.items.length === 0"
          >
            {{ selectedOrder ? 'Update' : 'Create' }}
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
import type { Purchase, Supplier, Product } from '~/types/api'

// Stores
const auth = useERPAuthStore()
const currency = useCurrencyStore()

// State
const purchaseOrders = ref<Purchase[]>([])
const suppliers = ref<Supplier[]>([])
const products = ref<Product[]>([])
const loading = ref(false)
const saving = ref(false)
const searchQuery = ref('')
const selectedStatus = ref('')
const selectedSupplier = ref('')
const dateRange = ref('')
const currentPage = ref(1)
const itemsPerPage = ref(10)

// Dialogs
const showCreateDialog = ref(false)
const showDetailsDialog = ref(false)
const selectedOrder = ref<Purchase | null>(null)

// Form
const validForm = ref(false)
const orderForm = ref()

const orderData = ref({
  supplierId: '',
  notes: '',
  items: [] as Array<{
    productId: string
    quantity: number
    unitPrice: number
    totalPrice: number
  }>
})

// Purchase order statistics
const purchaseStats = ref({
  total: 0,
  pending: 0,
  received: 0,
  totalValue: 0
})

// Options
const statusOptions = [
  { title: 'Pending', value: 'pending' },
  { title: 'Ordered', value: 'ordered' },
  { title: 'Partial Received', value: 'partial_received' },
  { title: 'Received', value: 'received' },
  { title: 'Cancelled', value: 'cancelled' }
]

const supplierOptions = computed(() => suppliers.value.map(s => ({ 
  id: s.id, 
  name: s.name 
})))

const productOptions = computed(() => products.value.map(p => ({ 
  id: p.id, 
  name: `${p.name} (${p.sku})` 
})))

// Validation rules
const required = (v: string) => !!v || 'This field is required'
const positiveNumber = (v: number) => v > 0 || 'Must be greater than 0'

// Table headers
const tableHeaders = computed(() => [
  { title: 'Order #', key: 'purchaseNumber', sortable: true },
  { title: 'Supplier', key: 'supplier', sortable: true },
  { title: 'Items', key: 'items', sortable: false },
  { title: 'Total', key: 'total', sortable: true },
  { title: 'Status', key: 'status', sortable: true },
  { title: 'Actions', key: 'actions', sortable: false, width: '120px' }
])

const itemHeaders = [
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

const orderSummary = computed(() => {
  const subtotal = orderData.value.items.reduce((sum, item) => sum + item.totalPrice, 0)
  const tax = subtotal * 0.1 // 10% tax
  const total = subtotal + tax
  
  return { subtotal, tax, total }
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
        status: 'pending',
        subtotal: 500,
        tax: 50,
        total: 550,
        currency: 'USD',
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z'
      }
    ]
    
    purchaseOrders.value = mockOrders
    calculatePurchaseStats()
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

const loadProducts = async () => {
  try {
    const response = await apiService.getProducts()
    products.value = response.products
  } catch (error) {
    console.error('Failed to load products:', error)
  }
}

const calculatePurchaseStats = () => {
  purchaseStats.value = {
    total: purchaseOrders.value.length,
    pending: purchaseOrders.value.filter(order => order.status === 'pending').length,
    received: purchaseOrders.value.filter(order => order.status === 'received').length,
    totalValue: purchaseOrders.value.reduce((sum, order) => sum + order.total, 0)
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

const viewOrder = (order: Purchase) => {
  selectedOrder.value = order
  showDetailsDialog.value = true
}

const editOrder = (order: Purchase) => {
  selectedOrder.value = order
  orderData.value = {
    supplierId: order.supplier.id,
    notes: order.notes || '',
    items: order.items.map(item => ({
      productId: item.product.id,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      totalPrice: item.totalPrice
    }))
  }
  showCreateDialog.value = true
}

const addOrderItem = () => {
  orderData.value.items.push({
    productId: '',
    quantity: 1,
    unitPrice: 0,
    totalPrice: 0
  })
}

const removeOrderItem = (index: number) => {
  orderData.value.items.splice(index, 1)
}

const updateItemPrice = (index: number) => {
  const item = orderData.value.items[index]
  if (!item) return
  
  const product = products.value.find(p => p.id === item.productId)
  if (product) {
    item.unitPrice = product.cost || product.prices.wholesale
    updateItemTotal(index)
  }
}

const updateItemTotal = (index: number) => {
  const item = orderData.value.items[index]
  if (!item) return
  
  item.totalPrice = item.quantity * item.unitPrice
}

const saveOrder = async () => {
  if (!validForm.value) return
  
  saving.value = true
  try {
    if (selectedOrder.value?.id) {
      // await apiService.updatePurchaseOrder(selectedOrder.value.id, orderData.value)
      console.log('Updating purchase order:', orderData.value)
    } else {
      // await apiService.createPurchaseOrder(orderData.value)
      console.log('Creating purchase order:', orderData.value)
    }
    
    showCreateDialog.value = false
    selectedOrder.value = null
    resetForm()
    await loadPurchaseOrders()
  } catch (error) {
    console.error('Failed to save purchase order:', error)
  } finally {
    saving.value = false
  }
}

const downloadPDF = async (order: Purchase) => {
  try {
    const blob = await apiService.generateDocument('purchase_order', { purchaseOrderId: order.id })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `purchase-order-${order.purchaseNumber}.pdf`
    a.click()
    window.URL.revokeObjectURL(url)
  } catch (error) {
    console.error('Failed to download PDF:', error)
  }
}

const emailOrder = async (order: Purchase) => {
  try {
    // await apiService.emailPurchaseOrder(order.id)
    console.log('Emailing purchase order:', order.purchaseNumber)
  } catch (error) {
    console.error('Failed to email order:', error)
  }
}

const receiveOrder = (order: Purchase) => {
  navigateTo(`/worker/purchase/inbound?orderId=${order.id}`)
}

const cancelOrder = async (order: Purchase) => {
  try {
    // await apiService.cancelPurchaseOrder(order.id)
    console.log('Cancelling purchase order:', order.purchaseNumber)
    await loadPurchaseOrders()
  } catch (error) {
    console.error('Failed to cancel order:', error)
  }
}

const resetForm = () => {
  orderData.value = {
    supplierId: '',
    notes: '',
    items: []
  }
  if (orderForm.value) {
    orderForm.value.reset()
  }
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString()
}

// Lifecycle
onMounted(() => {
  loadPurchaseOrders()
  loadSuppliers()
  loadProducts()
})
</script>

<style scoped>
.purchase-orders {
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
