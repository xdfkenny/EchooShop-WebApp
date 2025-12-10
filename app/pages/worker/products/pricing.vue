<template>
  <div class="products-pricing">
    <div class="d-flex align-center justify-space-between mb-6">
      <h1 class="text-h4 font-weight-bold">Pricing Management</h1>
      <v-btn
        color="primary"
        prepend-icon="mdi-plus"
        @click="showBulkUpdateDialog = true"
      >
        Bulk Update
      </v-btn>
    </div>

    <!-- Pricing Overview -->
    <v-row class="mb-6">
      <v-col cols="12" sm="6" md="3">
        <v-card class="stat-card" elevation="2">
          <v-card-text>
            <div class="d-flex align-center">
              <v-avatar color="primary" size="48" class="mr-3">
                <v-icon>mdi-currency-usd</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold">$24,567</div>
                <div class="text-body-2 text-medium-emphasis">Total Value</div>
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
                <v-icon>mdi-trending-up</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold">89.5</div>
                <div class="text-body-2 text-medium-emphasis">Avg Price</div>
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
                <v-icon>mdi-tag</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold">156</div>
                <div class="text-body-2 text-medium-emphasis">On Sale</div>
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
                <v-icon>mdi-percent</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold">12.5%</div>
                <div class="text-body-2 text-medium-emphasis">Avg Margin</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Pricing Table -->
    <v-card elevation="2">
      <v-card-text>
        <v-data-table
          :headers="tableHeaders"
          :items="pricingItems"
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

          <!-- Price -->
          <template #item.price="{ item }">
            <div>
              <div class="font-weight-medium">${{ item.price.toFixed(2) }}</div>
              <div class="text-caption text-medium-emphasis">
                Cost: ${{ item.cost.toFixed(2) }}
              </div>
            </div>
          </template>

          <!-- Margin -->
          <template #item.margin="{ item }">
            <v-chip
              :color="item.margin >= 20 ? 'success' : item.margin >= 10 ? 'warning' : 'error'"
              size="small"
              variant="flat"
            >
              {{ item.margin.toFixed(1) }}%
            </v-chip>
          </template>

          <!-- Sale Status -->
          <template #item.sale="{ item }">
            <div v-if="item.onSale">
              <v-chip color="success" size="small" variant="flat">
                {{ item.discountPercent }}% OFF
              </v-chip>
              <div class="text-caption text-medium-emphasis">
                ${{ item.salePrice.toFixed(2) }}
              </div>
            </div>
            <v-chip v-else color="grey" size="small" variant="flat">
              Regular
            </v-chip>
          </template>

          <!-- Actions -->
          <template #item.actions="{ item }">
            <div class="d-flex gap-1">
              <v-btn
                icon="mdi-pencil"
                size="small"
                variant="text"
                @click="editPrice(item)"
              />
              <v-btn
                :icon="item.onSale ? 'mdi-sale-off' : 'mdi-sale'"
                size="small"
                variant="text"
                @click="toggleSale(item)"
              />
            </div>
          </template>
        </v-data-table>
      </v-card-text>
    </v-card>

    <!-- Price Edit Dialog -->
    <v-dialog v-model="showPriceDialog" max-width="500">
      <v-card>
        <v-card-title>Edit Price</v-card-title>
        <v-card-text>
          <v-form ref="formRef">
            <v-text-field
              v-model="priceForm.currentPrice"
              label="Current Price"
              readonly
              class="mb-4"
            />
            <v-text-field
              v-model="priceForm.newPrice"
              label="New Price"
              type="number"
              step="0.01"
              :rules="priceRules"
              class="mb-4"
              required
            />
            <v-text-field
              v-model="priceForm.cost"
              label="Cost"
              type="number"
              step="0.01"
              class="mb-4"
            />
            <div class="text-body-2 mb-4">
              <strong>Margin:</strong> {{ calculateMargin(priceForm.newPrice, priceForm.cost).toFixed(1) }}%
            </div>
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn @click="showPriceDialog = false">Cancel</v-btn>
          <v-btn
            color="primary"
            @click="savePrice"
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
const showPriceDialog = ref(false)
const showBulkUpdateDialog = ref(false)
const saving = ref(false)
const formRef = ref()
const selectedItem = ref(null)

const pricingItems = ref([
  {
    id: '1',
    name: 'Laptop Pro 15"',
    sku: 'LP-15-001',
    image: '/placeholder.png',
    price: 1299.99,
    cost: 950.00,
    margin: 26.9,
    onSale: false
  },
  {
    id: '2',
    name: 'Wireless Mouse',
    sku: 'WM-001',
    image: '/placeholder.png',
    price: 29.99,
    cost: 15.50,
    margin: 48.3,
    onSale: true,
    discountPercent: 20,
    salePrice: 23.99
  },
  {
    id: '3',
    name: 'USB-C Cable',
    sku: 'UC-001',
    image: '/placeholder.png',
    price: 12.99,
    cost: 8.25,
    margin: 36.5,
    onSale: false
  }
])

const priceForm = ref({
  currentPrice: 0,
  newPrice: 0,
  cost: 0
})

const tableHeaders = [
  { title: 'Product', key: 'product', sortable: false },
  { title: 'Price', key: 'price', sortable: true },
  { title: 'Margin', key: 'margin', sortable: true },
  { title: 'Sale', key: 'sale', sortable: true },
  { title: 'Actions', key: 'actions', sortable: false, width: '100px' }
]

const priceRules = [
  (v: number) => v > 0 || 'Price must be greater than 0',
  (v: number) => v >= 0.01 || 'Price must be at least $0.01'
]

// Methods
const calculateMargin = (price: number, cost: number) => {
  return cost > 0 ? ((price - cost) / cost) * 100 : 0
}

const editPrice = (item: any) => {
  selectedItem.value = item
  priceForm.value.currentPrice = item.price
  priceForm.value.newPrice = item.price
  priceForm.value.cost = item.cost
  showPriceDialog.value = true
}

const toggleSale = (item: any) => {
  console.log('Toggle sale for:', item)
}

const savePrice = async () => {
  const { valid } = await formRef.value.validate()
  if (!valid) return

  saving.value = true
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Update item
    if (selectedItem.value) {
      selectedItem.value.price = priceForm.value.newPrice
      selectedItem.value.cost = priceForm.value.cost
      selectedItem.value.margin = calculateMargin(priceForm.value.newPrice, priceForm.value.cost)
    }
    
    showPriceDialog.value = false
  } catch (error) {
    console.error('Failed to save price:', error)
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.products-pricing {
  padding: 24px;
  min-height: 100vh;
}

.stat-card {
  border-left: 4px solid;
  border-left-color: rgb(var(--v-theme-primary));
}
</style>
