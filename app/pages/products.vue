<template>
  <div class="products-page">
    <v-container>
      <!-- Header -->
      <v-row class="mb-6">
        <v-col cols="12">
          <div class="d-flex align-center justify-space-between mb-4">
            <div>
              <h1 class="text-h4 font-weight-bold mb-2">All Products</h1>
              <p class="text-body-1 text-medium-emphasis">
                Browse our complete product catalog
              </p>
            </div>
            <v-btn
              color="primary"
              prepend-icon="mdi-view-grid"
              @click="$router.push('/categories')"
            >
              Browse Categories
            </v-btn>
          </div>
        </v-col>
      </v-row>

      <!-- Search and Filters -->
      <v-row class="mb-6">
        <v-col cols="12" md="4">
          <v-text-field
            v-model="searchQuery"
            label="Search products..."
            prepend-inner-icon="mdi-magnify"
            variant="outlined"
            clearable
            hide-details
          />
        </v-col>
        <v-col cols="12" md="3">
          <v-select
            v-model="selectedCategory"
            :items="categories"
            label="Category"
            variant="outlined"
            clearable
            hide-details
          />
        </v-col>
        <v-col cols="12" md="3">
          <v-select
            v-model="sortBy"
            :items="sortOptions"
            label="Sort by"
            variant="outlined"
            hide-details
          />
        </v-col>
        <v-col cols="12" md="2">
          <v-select
            v-model="itemsPerPage"
            :items="[12, 24, 48]"
            label="Per page"
            variant="outlined"
            hide-details
          />
        </v-col>
      </v-row>

      <!-- Loading State -->
      <div v-if="loading" class="text-center py-8">
        <v-progress-circular indeterminate size="48" />
        <p class="mt-4">Loading products...</p>
      </div>

      <!-- Products Grid -->
      <div v-else-if="filteredProducts.length > 0">
        <v-row>
          <v-col
            v-for="product in paginatedProducts"
            :key="product.id"
            cols="12"
            sm="6"
            md="4"
            lg="3"
          >
            <v-card
              class="product-card h-100"
              elevation="2"
              hover
              @click="navigateToProduct(product.id)"
            >
              <v-img
                :src="product.image || '/placeholder.png'"
                :alt="product.name"
                height="200"
                cover
                class="align-end"
              >
                <v-chip
                  v-if="product.isNew"
                  color="success"
                  size="small"
                  class="ma-2"
                >
                  New
                </v-chip>
                <v-chip
                  v-if="product.discount"
                  color="error"
                  size="small"
                  class="ma-2"
                >
                  {{ product.discount }}% OFF
                </v-chip>
              </v-img>
              
              <v-card-text>
                <h3 class="text-h6 font-weight-bold mb-2 text-truncate">
                  {{ product.name }}
                </h3>
                <p class="text-body-2 text-medium-emphasis mb-3">
                  {{ product.description }}
                </p>
                
                <div class="d-flex align-center justify-space-between mb-3">
                  <div>
                    <span class="text-h6 font-weight-bold text-primary">
                      {{ formatCurrency(product.price) }}
                    </span>
                    <span
                      v-if="product.originalPrice"
                      class="text-body-2 text-decoration-line-through text-medium-emphasis ml-2"
                    >
                      {{ formatCurrency(product.originalPrice) }}
                    </span>
                  </div>
                  <v-chip
                    :color="getStockColor(product.inventory)"
                    size="small"
                    variant="flat"
                  >
                    {{ getStockText(product.inventory) }}
                  </v-chip>
                </div>
                
                <div class="d-flex gap-2">
                  <v-btn
                    color="primary"
                    variant="outlined"
                    size="small"
                    @click.stop="navigateToProduct(product.id)"
                  >
                    View Details
                  </v-btn>
                  <v-btn
                    color="error"
                    variant="outlined"
                    size="small"
                    icon="mdi-heart"
                    @click.stop="addToWishlist(product)"
                  />
                </div>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>

        <!-- Pagination -->
        <div class="d-flex justify-center mt-8">
          <v-pagination
            v-model="currentPage"
            :length="totalPages"
            :total-visible="7"
          />
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-8">
        <v-icon size="64" color="medium-emphasis">mdi-package-variant</v-icon>
        <h3 class="text-h5 mt-4 mb-2">No products found</h3>
        <p class="text-body-1 text-medium-emphasis mb-4">
          Try adjusting your search or filters
        </p>
        <v-btn color="primary" @click="clearFilters">
          Clear Filters
        </v-btn>
      </div>
    </v-container>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useCurrencyStore } from '~/stores/currencyStore'

definePageMeta({ layout: 'main' })

// Stores
const currencyStore = useCurrencyStore()

// State
const loading = ref(true)
const searchQuery = ref('')
const selectedCategory = ref('')
const sortBy = ref('name')
const itemsPerPage = ref(12)
const currentPage = ref(1)
const products = ref<any[]>([])

// Mock data
const categories = [
  '饮料',
  '乳制品',
  '糕点',
  '方便食品',
  '零食',
  '日用品'
]

const sortOptions = [
  { title: 'Name (A-Z)', value: 'name' },
  { title: 'Price (Low to High)', value: 'price_asc' },
  { title: 'Price (High to Low)', value: 'price_desc' },
  { title: 'Newest First', value: 'newest' }
]

// Computed
const filteredProducts = computed(() => {
  let filtered = products.value

  // Search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(product =>
      product.name.toLowerCase().includes(query) ||
      product.description?.toLowerCase().includes(query) ||
      product.category?.toLowerCase().includes(query)
    )
  }

  // Category filter
  if (selectedCategory.value) {
    filtered = filtered.filter(product =>
      product.category === selectedCategory.value
    )
  }

  // Sort
  switch (sortBy.value) {
    case 'name':
      filtered.sort((a, b) => a.name.localeCompare(b.name))
      break
    case 'price_asc':
      filtered.sort((a, b) => a.price - b.price)
      break
    case 'price_desc':
      filtered.sort((a, b) => b.price - a.price)
      break
    case 'newest':
      filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
      break
  }

  return filtered
})

const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  const end = start + itemsPerPage.value
  return filteredProducts.value.slice(start, end)
})

const totalPages = computed(() => {
  return Math.ceil(filteredProducts.value.length / itemsPerPage.value)
})

// Methods
const loadProducts = async () => {
  try {
    loading.value = true
    
    // Try to load from API first
    const response = await $fetch('/api/products')
    products.value = response || []
  } catch (error) {
    console.error('Failed to load products:', error)
    
    // Fallback to mock data
    products.value = [
      {
        id: '1',
        name: '绿茶瓶装',
        category: '饮料',
        description: 'Premium green tea in a convenient bottle',
        price: 8.5,
        originalPrice: 10.0,
        discount: 15,
        inventory: 120,
        isNew: true,
        image: '/placeholder.png'
      },
      {
        id: '2',
        name: '纯牛奶',
        category: '乳制品',
        description: 'Pure and fresh milk from local farms',
        price: 5.0,
        inventory: 40,
        isNew: false,
        image: '/placeholder.png'
      },
      {
        id: '3',
        name: '蛋糕切片',
        category: '糕点',
        description: 'Delicious cake slice made with premium ingredients',
        price: 15.0,
        discount: 10,
        inventory: 25,
        isNew: false,
        image: '/placeholder.png'
      },
      {
        id: '4',
        name: '即食面',
        category: '方便食品',
        description: 'Quick and delicious instant noodles',
        price: 3.5,
        inventory: 300,
        isNew: false,
        image: '/placeholder.png'
      },
      {
        id: '5',
        name: '薯片',
        category: '零食',
        description: 'Crispy and flavorful potato chips',
        price: 4.5,
        inventory: 80,
        isNew: true,
        image: '/placeholder.png'
      },
      {
        id: '6',
        name: '洗发水',
        category: '日用品',
        description: 'Gentle shampoo for all hair types',
        price: 12.0,
        inventory: 60,
        isNew: false,
        image: '/placeholder.png'
      }
    ]
  } finally {
    loading.value = false
  }
}

const navigateToProduct = (productId: string) => {
  navigateTo(`/product/${productId}`)
}

const clearFilters = () => {
  searchQuery.value = ''
  selectedCategory.value = ''
  sortBy.value = 'name'
  currentPage.value = 1
}

const formatCurrency = (amount: number) => {
  return currencyStore.formatAmount(amount)
}

const getStockColor = (inventory: number) => {
  if (inventory <= 10) return 'warning'
  if (inventory <= 0) return 'error'
  return 'success'
}

const getStockText = (inventory: number) => {
  if (inventory <= 0) return 'Out of Stock'
  if (inventory <= 10) return 'Low Stock'
  return 'In Stock'
}

const addToWishlist = (product: any) => {
  // Navigate to wishlist page with product context
  navigateTo('/wishlist?add=' + product.id)
}

// Watch for changes to reset pagination
watch([searchQuery, selectedCategory, sortBy, itemsPerPage], () => {
  currentPage.value = 1
})

// Lifecycle
onMounted(() => {
  loadProducts()
})
</script>

<style scoped>
.products-page {
  min-height: 100vh;
  background: #fafafa;
  padding: 20px 0;
}

.product-card {
  transition: transform 0.2s ease-in-out;
}

.product-card:hover {
  transform: translateY(-2px);
}

.cursor-pointer {
  cursor: pointer;
}
</style>
