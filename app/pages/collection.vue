<template>
  <div class="collection-page">
    <!-- Header with Search -->
    <div class="collection-header">
      <h1 class="page-title">{{ $t('collection.title') }}</h1>
      <div class="search-container">
        <div class="search-box">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" class="search-icon">
            <path d="M21 21l-4.35-4.35" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="11" cy="11" r="6" stroke="currentColor" stroke-width="1.4" fill="none"/>
          </svg>
          <input 
            v-model="searchQuery" 
            type="text" 
            :placeholder="$t('search.placeholder')"
            class="search-input"
          />
        </div>
      </div>
    </div>

    <!-- Filter Pills -->
    <div class="filter-section">
      <div class="filter-pills">
        <button 
          v-for="category in categories" 
          :key="category"
          :class="['filter-pill', { active: selectedCategory === category }]"
          @click="selectedCategory = selectedCategory === category ? null : category"
        >
          {{ category }}
        </button>
      </div>
      <div class="sort-options">
        <select v-model="sortBy" class="sort-select">
          <option value="name">{{ $t('sort.name') }}</option>
          <option value="price-low">{{ $t('sort.priceLow') }}</option>
          <option value="price-high">{{ $t('sort.priceHigh') }}</option>
        </select>
      </div>
    </div>

    <!-- Products Grid -->
    <div class="products-container">
      <!-- Empty State -->
      <div v-if="filteredProducts.length === 0" class="empty-state">
        <div class="empty-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
            <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </div>
        <h3>{{ $t('collection.noProducts') }}</h3>
        <p>{{ $t('collection.tryDifferent') }}</p>
      </div>

      <!-- Products Grid -->
      <div v-else class="products-grid">
        <div 
          v-for="product in filteredProducts" 
          :key="product.id" 
          class="product-card"
          @click="navigateToProduct(product.id)"
        >
          <div class="product-image">
            <img :src="product.image || '/placeholder.png'" :alt="product.name" />
          </div>
          <div class="product-info">
            <h3 class="product-name">{{ product.name }}</h3>
            <p class="product-category">{{ product.category || $t('product.noCategory') }}</p>
            <div class="product-price">{{ formatPrice(product.prices?.retail || product.price) }}</div>
          </div>
          <button class="add-to-cart" @click.stop="addToCartHandler(product)">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useProducts } from '~/composables/useProducts'
import { useCart } from '~/composables/useCart'

definePageMeta({ layout: 'main' })

const { products: allProducts, loadProducts } = useProducts()
const { addToCart } = useCart()

// State
const searchQuery = ref('')
const selectedCategory = ref<string | null>(null)
const sortBy = ref('name')

// Mock categories
const categories = ref(['All', 'Electronics', 'Clothing', 'Home', 'Sports', 'Books'])

onMounted(() => {
  loadProducts()
})

// Computed properties
const filteredProducts = computed(() => {
  let filtered = [...(allProducts.value || [])]

  // Search filter
  if (searchQuery.value) {
    filtered = filtered.filter(product => 
      product.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      product.category?.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  }

  // Category filter
  if (selectedCategory.value && selectedCategory.value !== 'All') {
    filtered = filtered.filter(product => 
      product.category === selectedCategory.value
    )
  }

  // Sort
  switch (sortBy.value) {
    case 'name':
      filtered.sort((a, b) => a.name.localeCompare(b.name))
      break
    case 'price-low':
      filtered.sort((a, b) => (a.prices?.retail || a.price || 0) - (b.prices?.retail || b.price || 0))
      break
    case 'price-high':
      filtered.sort((a, b) => (b.prices?.retail || b.price || 0) - (a.prices?.retail || a.price || 0))
      break
  }

  return filtered
})

// Methods
function formatPrice(price: number | undefined) {
  if (price == null) return '-'
  return `$${Number(price).toFixed(2)}`
}

function navigateToProduct(id: number | string) {
  navigateTo(`/product/${id}`)
}

function addToCartHandler(product: any) {
  addToCart(product)
}
</script>

<style scoped>
.collection-page {
  min-height: 100vh;
  background: var(--bg-primary);
  padding: 16px;
}

.collection-header {
  margin-bottom: 24px;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  color: var(--text-primary-dark);
  margin: 0 0 16px 0;
}

.search-container {
  max-width: 500px;
}

.search-box {
  position: relative;
  width: 100%;
}

.search-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-tertiary);
  z-index: 1;
}

.search-input {
  width: 100%;
  padding: 12px 16px 12px 44px;
  border: 1px solid var(--border-primary);
  border-radius: 12px;
  background: var(--bg-secondary);
  color: var(--text-primary-dark);
  font-size: 16px;
  transition: all 0.3s ease;
}

.search-input::placeholder {
  color: var(--text-tertiary);
}

.search-input:focus {
  outline: none;
  border-color: var(--accent-primary);
  box-shadow: 0 0 0 2px var(--shadow-light);
}

.filter-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  gap: 16px;
  flex-wrap: wrap;
}

.filter-pills {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.filter-pill {
  padding: 8px 16px;
  border: 1px solid var(--border-primary);
  border-radius: 20px;
  background: var(--bg-primary);
  color: var(--text-secondary-dark);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.filter-pill:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.filter-pill.active {
  background: var(--accent-primary);
  border-color: var(--accent-primary);
  color: white;
}

.sort-select {
  padding: 8px 12px;
  border: 1px solid var(--border-primary);
  border-radius: 8px;
  background: var(--bg-secondary);
  color: var(--text-primary-dark);
  font-size: 14px;
}

.products-container {
  min-height: 400px;
}

.empty-state {
  text-align: center;
  padding: 80px 20px;
  color: var(--text-secondary-dark);
}

.empty-icon {
  margin-bottom: 16px;
  color: var(--text-tertiary);
}

.empty-state h3 {
  font-size: 20px;
  margin: 0 0 8px 0;
  color: var(--text-primary-dark);
}

.empty-state p {
  font-size: 14px;
  margin: 0;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}

.product-card {
  background: var(--bg-secondary);
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  box-shadow: 0 2px 8px var(--shadow-light);
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px var(--shadow-medium);
}

.product-image {
  height: 200px;
  overflow: hidden;
  background: var(--bg-tertiary);
  display: flex;
  align-items: center;
  justify-content: center;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product-info {
  padding: 16px;
}

.product-name {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary-dark);
  margin: 0 0 4px 0;
  line-height: 1.3;
}

.product-category {
  font-size: 14px;
  color: var(--text-secondary-dark);
  margin: 0 0 8px 0;
}

.product-price {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary-dark);
}

.add-to-cart {
  position: absolute;
  bottom: 12px;
  right: 12px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--accent-primary);
  border: none;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px var(--shadow-light);
}

.add-to-cart:hover {
  background: var(--accent-hover);
  transform: scale(1.1);
}

/* Responsive Design */
@media (max-width: 768px) {
  .collection-page {
    padding: 12px;
  }
  
  .page-title {
    font-size: 24px;
  }
  
  .filter-section {
    flex-direction: column;
    align-items: stretch;
  }
  
  .filter-pills {
    justify-content: center;
  }
  
  .sort-select {
    width: 100%;
  }
  
  .products-grid {
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 12px;
  }
  
  .product-image {
    height: 160px;
  }
  
  .product-info {
    padding: 12px;
  }
  
  .product-name {
    font-size: 14px;
  }
  
  .product-category {
    font-size: 12px;
  }
  
  .product-price {
    font-size: 16px;
  }
}

@media (max-width: 480px) {
  .products-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
  }
  
  .product-image {
    height: 140px;
  }
  
  .product-info {
    padding: 8px;
  }
  
  .add-to-cart {
    width: 36px;
    height: 36px;
    bottom: 8px;
    right: 8px;
  }
}

/* Dark mode adjustments */
.dark .product-card:hover {
  box-shadow: 0 8px 20px var(--shadow-medium);
}

.dark .add-to-cart {
  box-shadow: 0 2px 8px var(--shadow-light);
}

.dark .add-to-cart:hover {
  box-shadow: 0 4px 12px var(--shadow-medium);
}
</style>
