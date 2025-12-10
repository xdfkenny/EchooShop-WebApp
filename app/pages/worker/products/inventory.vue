<template>
  <div class="products-inventory">
    <div class="d-flex align-center justify-space-between mb-6">
      <h1 class="text-h4 font-weight-bold">Inventory Management</h1>
      <div class="d-flex gap-2">
        <v-btn
          color="primary"
          prepend-icon="mdi-upload"
          @click="importInventory"
        >
          Import
        </v-btn>
        <v-btn
          color="success"
          prepend-icon="mdi-download"
          @click="exportInventory"
        >
          Export
        </v-btn>
      </div>
    </div>

    <!-- Stats Cards -->
    <v-row class="mb-6">
      <v-col cols="12" sm="6" md="3">
        <v-card class="stat-card" elevation="2">
          <v-card-text>
            <div class="d-flex align-center">
              <v-avatar color="primary" size="48" class="mr-3">
                <v-icon>mdi-package-variant</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold">1,234</div>
                <div class="text-body-2 text-medium-emphasis">Total Items</div>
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
                <div class="text-h4 font-weight-bold">892</div>
                <div class="text-body-2 text-medium-emphasis">In Stock</div>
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
                <v-icon>mdi-alert</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold">47</div>
                <div class="text-body-2 text-medium-emphasis">Low Stock</div>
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
                <v-icon>mdi-close-circle</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold">295</div>
                <div class="text-body-2 text-medium-emphasis">Out of Stock</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Inventory Table -->
    <v-card elevation="2">
      <v-card-text>
        <v-data-table
          :headers="tableHeaders"
          :items="inventoryItems"
          :loading="loading"
          class="elevation-0"
        >
          <!-- Product Info -->
          <template #item.product="{ item }">
            <div class="d-flex align-center">
              <v-avatar size="40" class="mr-3">
                <v-img :src="item.image" :alt="item.name" />
              </v-avatar>
              <div>
                <div class="font-weight-medium">{{ item.name }}</div>
                <div class="text-caption text-medium-emphasis">{{ item.sku }}</div>
              </div>
            </div>
          </template>

          <!-- Stock Status -->
          <template #item.stock="{ item }">
            <div>
              <div class="font-weight-medium">{{ item.quantity }} units</div>
              <div class="text-caption text-medium-emphasis">
                {{ item.reserved }} reserved
              </div>
            </div>
          </template>

          <!-- Status -->
          <template #item.status="{ item }">
            <v-chip
              :color="getStatusColor(item.quantity, item.minStock)"
              size="small"
              variant="flat"
            >
              {{ getStatusText(item.quantity, item.minStock) }}
            </v-chip>
          </template>

          <!-- Actions -->
          <template #item.actions="{ item }">
            <div class="d-flex gap-1">
              <v-btn
                icon="mdi-pencil"
                size="small"
                variant="text"
                @click="editStock(item)"
              />
              <v-btn
                icon="mdi-history"
                size="small"
                variant="text"
                @click="viewHistory(item)"
              />
            </div>
          </template>
        </v-data-table>
      </v-card-text>
    </v-card>

    <!-- Stock Adjustment Dialog -->
    <v-dialog v-model="showAdjustDialog" max-width="400">
      <v-card>
        <v-card-title>Adjust Stock</v-card-title>
        <v-card-text>
          <v-form ref="formRef">
            <v-text-field
              v-model="stockForm.currentStock"
              label="Current Stock"
              readonly
              class="mb-4"
            />
            <v-text-field
              v-model="stockForm.adjustment"
              label="Adjustment"
              type="number"
              :rules="adjustmentRules"
              class="mb-4"
              required
            />
            <v-textarea
              v-model="stockForm.reason"
              label="Reason"
              rows="3"
              class="mb-4"
            />
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn @click="showAdjustDialog = false">Cancel</v-btn>
          <v-btn
            color="primary"
            @click="saveAdjustment"
            :loading="saving"
          >
            Save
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

import { useERPAuthStore } from '~/stores/erpAuthStore'

// Store
const auth = useERPAuthStore()

// State
const loading = ref(false)
const showAdjustDialog = ref(false)
const saving = ref(false)
const formRef = ref()
const selectedItem = ref(null)

const inventoryItems = ref([
  {
    id: '1',
    name: 'Laptop Pro 15"',
    sku: 'LP-15-001',
    image: '/placeholder.png',
    quantity: 45,
    reserved: 5,
    minStock: 10,
    location: 'Warehouse A',
    lastUpdated: '2024-01-15'
  },
  {
    id: '2',
    name: 'Wireless Mouse',
    sku: 'WM-001',
    image: '/placeholder.png',
    quantity: 8,
    reserved: 2,
    minStock: 20,
    location: 'Warehouse B',
    lastUpdated: '2024-01-14'
  },
  {
    id: '3',
    name: 'USB-C Cable',
    sku: 'UC-001',
    image: '/placeholder.png',
    quantity: 0,
    reserved: 0,
    minStock: 50,
    location: 'Warehouse A',
    lastUpdated: '2024-01-13'
  }
])

const stockForm = ref({
  currentStock: 0,
  adjustment: 0,
  reason: ''
})

const tableHeaders = [
  { title: 'Product', key: 'product', sortable: false },
  { title: 'Stock', key: 'stock', sortable: true },
  { title: 'Location', key: 'location', sortable: true },
  { title: 'Status', key: 'status', sortable: true },
  { title: 'Last Updated', key: 'lastUpdated', sortable: true },
  { title: 'Actions', key: 'actions', sortable: false, width: '100px' }
]

const adjustmentRules = [
  (v: number) => v !== 0 || 'Adjustment cannot be zero',
  (v: number) => v > -1000 || 'Adjustment too large'
]

// Methods
const getStatusColor = (quantity: number, minStock: number) => {
  if (quantity === 0) return 'error'
  if (quantity < minStock) return 'warning'
  return 'success'
}

const getStatusText = (quantity: number, minStock: number) => {
  if (quantity === 0) return 'Out of Stock'
  if (quantity < minStock) return 'Low Stock'
  return 'In Stock'
}

const editStock = (item: any) => {
  selectedItem.value = item
  stockForm.value.currentStock = item.quantity
  stockForm.value.adjustment = 0
  stockForm.value.reason = ''
  showAdjustDialog.value = true
}

const viewHistory = (item: any) => {
  console.log('View history for:', item)
}

const saveAdjustment = async () => {
  const { valid } = await formRef.value.validate()
  if (!valid) return

  saving.value = true
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Update the item
    if (selectedItem.value) {
      selectedItem.value.quantity += stockForm.value.adjustment
    }
    
    showAdjustDialog.value = false
  } catch (error) {
    console.error('Failed to adjust stock:', error)
  } finally {
    saving.value = false
  }
}

const importInventory = () => {
  console.log('Import inventory')
}

const exportInventory = () => {
  console.log('Export inventory')
}
</script>

<style scoped>
.products-inventory {
  padding: 24px;
  min-height: 100vh;
}

.stat-card {
  border-left: 4px solid;
  border-left-color: rgb(var(--v-theme-primary));
}
</style>
