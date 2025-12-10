<template>
  <div class="products-manage">
    <div class="d-flex align-center justify-space-between mb-6">
      <h1 class="text-h4 font-weight-bold">Product Management</h1>
      <v-btn
        color="primary"
        prepend-icon="mdi-plus"
        @click="showCreateDialog = true"
        v-if="auth.hasPermission('product:edit')"
      >
        Add Product
      </v-btn>
    </div>

    <!-- Search and Filters -->
    <v-card class="mb-4">
      <v-card-text>
        <v-row>
          <v-col cols="12" md="4">
            <v-text-field
              v-model="searchQuery"
              label="Search products..."
              prepend-inner-icon="mdi-magnify"
              clearable
              @update:model-value="searchProducts"
            />
          </v-col>
          <v-col cols="12" md="3">
            <v-select
              v-model="selectedCategory"
              :items="categories"
              label="Category"
              clearable
              @update:model-value="filterProducts"
            />
          </v-col>
          <v-col cols="12" md="3">
            <v-select
              v-model="selectedStatus"
              :items="statusOptions"
              label="Status"
              clearable
              @update:model-value="filterProducts"
            />
          </v-col>
          <v-col cols="12" md="2">
            <v-btn
              variant="text"
              prepend-icon="mdi-refresh"
              @click="loadProducts"
              :loading="loading"
            >
              Refresh
            </v-btn>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <!-- Products Table -->
    <v-card>
      <v-card-text>
        <v-data-table
          :headers="tableHeaders"
          :items="products"
          :loading="loading"
          :items-per-page="itemsPerPage"
          class="elevation-1"
        >
          <!-- Product Image -->
          <template #item.image="{ item }">
            <v-avatar size="40">
              <v-img
                :src="item.images?.[0] || '/placeholder.png'"
                :alt="item.name"
              />
            </v-avatar>
          </template>

          <!-- Product Info -->
          <template #item.name="{ item }">
            <div>
              <div class="font-weight-medium">{{ item.name }}</div>
              <div class="text-caption text-medium-emphasis">{{ item.sku }}</div>
            </div>
          </template>

          <!-- Category -->
          <template #item.category="{ item }">
            <v-chip size="small" color="primary">
              {{ item.category?.name }}
            </v-chip>
          </template>

          <!-- Inventory -->
          <template #item.inventory="{ item }">
            <div>
              <div :class="getInventoryClass(item.inventory?.available)">
                {{ item.inventory?.available || 0 }} units
              </div>
              <div class="text-caption text-medium-emphasis">
                {{ item.inventory?.quantity || 0 }} total
              </div>
            </div>
          </template>

          <!-- Price -->
          <template #item.price="{ item }">
            <div>
              <div class="font-weight-medium">
                {{ currency.symbol }}{{ item.prices?.retail?.toFixed(2) }}
              </div>
              <div class="text-caption text-medium-emphasis">
                Retail
              </div>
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

          <!-- Actions -->
          <template #item.actions="{ item }">
            <div class="d-flex gap-1">
              <v-btn
                icon="mdi-eye"
                size="small"
                variant="text"
                @click="viewProduct(item)"
              />
              <v-btn
                icon="mdi-pencil"
                size="small"
                variant="text"
                color="primary"
                @click="editProduct(item)"
                v-if="auth.hasPermission('product:edit')"
              />
              <v-btn
                icon="mdi-delete"
                size="small"
                variant="text"
                color="error"
                @click="confirmDelete(item)"
                v-if="auth.hasPermission('product:admin')"
              />
            </div>
          </template>
        </v-data-table>
      </v-card-text>
    </v-card>

    <!-- Pagination -->
    <div class="d-flex justify-center mt-4">
      <v-pagination
        v-model="currentPage"
        :length="totalPages"
        @update:model-value="loadProducts"
      />
    </div>

    <!-- Create/Edit Dialog -->
    <ProductDialog
      v-model="showCreateDialog"
      :product="selectedProduct"
      :categories="categories"
      @save="handleSaveProduct"
    />

    <!-- Delete Confirmation -->
    <v-dialog v-model="showDeleteDialog" max-width="400">
      <v-card>
        <v-card-title class="text-h5">Delete Product</v-card-title>
        <v-card-text>
          Are you sure you want to delete "{{ productToDelete?.name }}"? This action cannot be undone.
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn @click="showDeleteDialog = false">Cancel</v-btn>
          <v-btn
            color="error"
            @click="deleteProduct"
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
import type { Product, ProductCategory } from '~/types/api'
import ProductDialog from '~/components/ProductDialog.vue'

// Stores
const auth = useERPAuthStore()
const currency = useCurrencyStore()

// State
const products = ref<Product[]>([])
const categories = ref<ProductCategory[]>([])
const loading = ref(false)
const deleting = ref(false)
const searchQuery = ref('')
const selectedCategory = ref('')
const selectedStatus = ref('')
const currentPage = ref(1)
const itemsPerPage = ref(10)
const totalPages = ref(1)

// Dialogs
const showCreateDialog = ref(false)
const showDeleteDialog = ref(false)
const selectedProduct = ref<Product | null>(null)
const productToDelete = ref<Product | null>(null)

// Status options
const statusOptions = [
  { title: 'Active', value: 'active' },
  { title: 'Inactive', value: 'inactive' },
  { title: 'Discontinued', value: 'discontinued' }
]

// Table headers
const tableHeaders = computed(() => [
  { title: 'Image', key: 'image', sortable: false, width: '80px' },
  { title: 'Product', key: 'name', sortable: true },
  { title: 'Category', key: 'category', sortable: true },
  { title: 'Inventory', key: 'inventory', sortable: true },
  { title: 'Price', key: 'price', sortable: true },
  { title: 'Status', key: 'status', sortable: true },
  { title: 'Actions', key: 'actions', sortable: false, width: '120px' }
])

// Methods
const loadProducts = async () => {
  loading.value = true
  try {
    const params = {
      page: currentPage.value,
      limit: itemsPerPage.value,
      search: searchQuery.value || undefined,
      category: selectedCategory.value || undefined,
      status: selectedStatus.value || undefined
    }
    
    const response = await apiService.getProducts(params)
    products.value = response.products
    totalPages.value = Math.ceil(response.total / itemsPerPage.value)
  } catch (error) {
    console.error('Failed to load products:', error)
  } finally {
    loading.value = false
  }
}

const loadCategories = async () => {
  try {
    categories.value = await apiService.getCategories()
  } catch (error) {
    console.error('Failed to load categories:', error)
  }
}

const searchProducts = () => {
  currentPage.value = 1
  loadProducts()
}

const filterProducts = () => {
  currentPage.value = 1
  loadProducts()
}

const viewProduct = (product: Product) => {
  selectedProduct.value = product
  showCreateDialog.value = true
}

const editProduct = (product: Product) => {
  selectedProduct.value = product
  showCreateDialog.value = true
}

const confirmDelete = (product: Product) => {
  productToDelete.value = product
  showDeleteDialog.value = true
}

const deleteProduct = async () => {
  if (!productToDelete.value) return
  
  deleting.value = true
  try {
    await apiService.deleteProduct(productToDelete.value.id)
    showDeleteDialog.value = false
    productToDelete.value = null
    await loadProducts()
  } catch (error) {
    console.error('Failed to delete product:', error)
  } finally {
    deleting.value = false
  }
}

const handleSaveProduct = async (productData: any) => {
  try {
    if (selectedProduct.value?.id) {
      await apiService.updateProduct(selectedProduct.value.id, productData)
    } else {
      await apiService.createProduct(productData)
    }
    
    showCreateDialog.value = false
    selectedProduct.value = null
    await loadProducts()
  } catch (error) {
    console.error('Failed to save product:', error)
  }
}

const getInventoryClass = (quantity: number) => {
  if (quantity <= 10) return 'text-error font-weight-medium'
  if (quantity <= 25) return 'text-warning font-weight-medium'
  return 'text-success'
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'active': return 'success'
    case 'inactive': return 'warning'
    case 'discontinued': return 'error'
    default: return 'grey'
  }
}

// Lifecycle
onMounted(() => {
  loadProducts()
  loadCategories()
})
</script>

<style scoped>
.products-manage {
  padding: 24px;
  min-height: 100vh;
}

:deep(.v-data-table) {
  border-radius: 8px;
}

:deep(.v-chip) {
  font-weight: 500;
}
</style>
