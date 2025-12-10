<template>
  <div class="wishlist-page">
    <div class="wishlist-container">
      <!-- Header -->
      <header class="wishlist-header">
        <div class="header-content">
          <div class="header-left">
            <BaseButton variant="ghost" @click="$router.go(-1)">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              Back
            </BaseButton>
            <h1 class="page-title">My Wishlist</h1>
          </div>
          <div class="header-actions">
            <BaseButton variant="outline" @click="shareWishlist">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              Share
            </BaseButton>
            <BaseButton @click="clearWishlist">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              Clear All
            </BaseButton>
          </div>
        </div>
      </header>

      <!-- Wishlist Stats -->
      <div class="stats-overview">
        <div class="stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="stat-content">
            <h3>{{ wishlistItems.length }}</h3>
            <p>Total Items</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="stat-content">
            <h3>${{ totalValue.toFixed(2) }}</h3>
            <p>Total Value</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="stat-content">
            <h3>{{ onSaleItems }}</h3>
            <p>On Sale</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="stat-content">
            <h3>{{ priceDropItems }}</h3>
            <p>Price Dropped</p>
          </div>
        </div>
      </div>

      <!-- Search and Filter -->
      <div class="search-section">
        <div class="search-bar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" class="search-icon">
            <circle cx="11" cy="11" r="8" stroke="currentColor" stroke-width="2"/>
            <path d="M21 21l-4.35-4.35" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Search wishlist items..."
            class="search-input"
          />
        </div>
        <div class="filter-controls">
          <select v-model="sortBy" class="sort-select">
            <option value="date-desc">Recently Added</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Name: A to Z</option>
            <option value="name-desc">Name: Z to A</option>
          </select>
          <select v-model="filterBy" class="filter-select">
            <option value="all">All Items</option>
            <option value="sale">On Sale</option>
            <option value="price-drop">Price Dropped</option>
            <option value="in-stock">In Stock</option>
            <option value="out-of-stock">Out of Stock</option>
          </select>
        </div>
      </div>

      <!-- Wishlist Content -->
      <div class="wishlist-content">
        <div v-if="filteredItems.length === 0" class="empty-state">
          <div class="empty-icon">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
              <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <h3>{{ searchQuery ? 'No items found' : 'Your wishlist is empty' }}</h3>
          <p>{{ searchQuery ? 'Try adjusting your search terms' : 'Start adding items to your wishlist to see them here' }}</p>
          <BaseButton v-if="!searchQuery" @click="$router.push('/products')">
            Browse Products
          </BaseButton>
        </div>

        <div v-else class="wishlist-grid">
          <div 
            v-for="item in filteredItems" 
            :key="item.id"
            class="wishlist-item"
          >
            <div class="item-image">
              <img 
                :src="item.image" 
                :alt="item.name"
                @error="handleImageError"
              />
              <div class="item-overlay">
                <div class="overlay-actions">
                  <BaseButton 
                    variant="ghost" 
                    size="sm"
                    @click="quickView(item)"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" stroke="currentColor" stroke-width="2"/>
                      <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" stroke="currentColor" stroke-width="2"/>
                    </svg>
                  </BaseButton>
                  <BaseButton 
                    variant="ghost" 
                    size="sm"
                    @click="removeFromWishlist(item)"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                  </BaseButton>
                </div>
              </div>
              <div v-if="item.onSale" class="sale-badge">Sale</div>
              <div v-if="item.priceDrop" class="price-drop-badge">Price Drop</div>
              <div v-if="!item.inStock" class="out-of-stock-badge">Out of Stock</div>
            </div>
            
            <div class="item-details">
              <h3 class="item-name">{{ item.name }}</h3>
              <p class="item-category">{{ item.category }}</p>
              <div class="item-price">
                <span v-if="item.onSale" class="original-price">${{ item.originalPrice.toFixed(2) }}</span>
                <span class="current-price">${{ item.price.toFixed(2) }}</span>
              </div>
              <div class="item-date">Added {{ formatDate(item.dateAdded) }}</div>
            </div>

            <div class="item-actions">
              <BaseButton 
                variant="outline" 
                size="sm"
                @click="addToCart(item)"
                :disabled="!item.inStock"
              >
                {{ item.inStock ? 'Add to Cart' : 'Out of Stock' }}
              </BaseButton>
              <BaseButton 
                variant="primary" 
                size="sm"
                @click="viewProduct(item)"
              >
                View Details
              </BaseButton>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Quick View Modal -->
    <div v-if="showQuickView" class="modal-overlay" @click="closeQuickView">
      <div class="modal-content quick-view-modal" @click.stop>
        <div class="modal-header">
          <h2>Quick View</h2>
          <button class="close-button" @click="closeQuickView">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </button>
        </div>
        
        <div v-if="selectedItem" class="quick-view-content">
          <div class="quick-view-image">
            <img 
              :src="selectedItem.image" 
              :alt="selectedItem.name"
              @error="handleImageError"
            />
          </div>
          <div class="quick-view-details">
            <h3>{{ selectedItem.name }}</h3>
            <p class="category">{{ selectedItem.category }}</p>
            <div class="price-section">
              <span v-if="selectedItem.onSale" class="original-price">${{ selectedItem.originalPrice.toFixed(2) }}</span>
              <span class="current-price">${{ selectedItem.price.toFixed(2) }}</span>
            </div>
            <p class="description">{{ selectedItem.description }}</p>
            <div class="stock-status">
              <span :class="['stock-badge', selectedItem.inStock ? 'in-stock' : 'out-of-stock']">
                {{ selectedItem.inStock ? 'In Stock' : 'Out of Stock' }}
              </span>
            </div>
            <div class="quick-view-actions">
              <BaseButton 
                variant="outline" 
                @click="removeFromWishlist(selectedItem)"
                :loading="isRemoving"
              >
                Remove from Wishlist
              </BaseButton>
              <BaseButton 
                variant="primary" 
                @click="addToCart(selectedItem)"
                :disabled="!selectedItem.inStock"
                :loading="isAddingToCart"
              >
                {{ selectedItem.inStock ? 'Add to Cart' : 'Out of Stock' }}
              </BaseButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'

definePageMeta({ 
  layout: 'main'
})

// State
const searchQuery = ref('')
const sortBy = ref('date-desc')
const filterBy = ref('all')
const showQuickView = ref(false)
const selectedItem = ref<any>(null)
const isRemoving = ref(false)
const isAddingToCart = ref(false)

// Wishlist data
const wishlistItems = ref<any[]>([
  {
    id: 1,
    name: 'Wireless Headphones',
    category: 'Electronics',
    price: 89.99,
    originalPrice: 129.99,
    image: '/placeholder.png',
    onSale: true,
    priceDrop: false,
    inStock: true,
    dateAdded: '2024-01-20',
    description: 'Premium wireless headphones with noise cancellation and 30-hour battery life.'
  },
  {
    id: 2,
    name: 'Smart Watch',
    category: 'Electronics',
    price: 249.99,
    originalPrice: 299.99,
    image: '/placeholder.png',
    onSale: true,
    priceDrop: true,
    inStock: true,
    dateAdded: '2024-01-18',
    description: 'Advanced smartwatch with health tracking and GPS functionality.'
  },
  {
    id: 3,
    name: 'Laptop Stand',
    category: 'Accessories',
    price: 39.99,
    originalPrice: 39.99,
    image: '/placeholder.png',
    onSale: false,
    priceDrop: false,
    inStock: true,
    dateAdded: '2024-01-15',
    description: 'Ergonomic aluminum laptop stand for better posture.'
  },
  {
    id: 4,
    name: 'Mechanical Keyboard',
    category: 'Electronics',
    price: 119.99,
    originalPrice: 149.99,
    image: '/placeholder.png',
    onSale: false,
    priceDrop: true,
    inStock: false,
    dateAdded: '2024-01-12',
    description: 'RGB mechanical keyboard with cherry MX switches.'
  },
  {
    id: 5,
    name: 'Bluetooth Speaker',
    category: 'Audio',
    price: 79.99,
    originalPrice: 99.99,
    image: '/placeholder.png',
    onSale: true,
    priceDrop: false,
    inStock: true,
    dateAdded: '2024-01-10',
    description: 'Portable bluetooth speaker with 360-degree sound.'
  }
])

// Computed properties
const onSaleItems = computed(() => 
  wishlistItems.value.filter(item => item.onSale).length
)

const priceDropItems = computed(() => 
  wishlistItems.value.filter(item => item.priceDrop).length
)

const totalValue = computed(() => 
  wishlistItems.value.reduce((sum, item) => sum + item.price, 0)
)

const filteredItems = computed(() => {
  let filtered = wishlistItems.value

  // Apply search
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(item =>
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query)
    )
  }

  // Apply filter
  if (filterBy.value !== 'all') {
    switch (filterBy.value) {
      case 'sale':
        filtered = filtered.filter(item => item.onSale)
        break
      case 'price-drop':
        filtered = filtered.filter(item => item.priceDrop)
        break
      case 'in-stock':
        filtered = filtered.filter(item => item.inStock)
        break
      case 'out-of-stock':
        filtered = filtered.filter(item => !item.inStock)
        break
    }
  }

  // Apply sorting
  filtered.sort((a, b) => {
    switch (sortBy.value) {
      case 'date-desc':
        return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime()
      case 'price-asc':
        return a.price - b.price
      case 'price-desc':
        return b.price - a.price
      case 'name-asc':
        return a.name.localeCompare(b.name)
      case 'name-desc':
        return b.name.localeCompare(a.name)
      default:
        return 0
    }
  })

  return filtered
})

// Methods
function formatDate(dateString: string) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric' 
  })
}

function handleImageError(event: Event) {
  const img = event.target as HTMLImageElement
  img.src = '/placeholder.png'
}

function quickView(item: any) {
  selectedItem.value = item
  showQuickView.value = true
}

function closeQuickView() {
  showQuickView.value = false
  selectedItem.value = null
}

function viewProduct(item: any) {
  // Navigate to product details page
  console.log('View product:', item.name)
  // In a real app, this would navigate to the product page
}

async function addToCart(item: any) {
  if (!item.inStock) return
  
  isAddingToCart.value = true
  
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    console.log('Added to cart:', item.name)
    alert(`${item.name} added to cart!`)
    
    // Optionally remove from wishlist after adding to cart
    // removeFromWishlist(item)
  } catch (error) {
    console.error('Failed to add to cart:', error)
    alert('Failed to add item to cart. Please try again.')
  } finally {
    isAddingToCart.value = false
  }
}

async function removeFromWishlist(item: any) {
  isRemoving.value = true
  
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const index = wishlistItems.value.findIndex(i => i.id === item.id)
    if (index > -1) {
      wishlistItems.value.splice(index, 1)
    }
    
    closeQuickView()
    console.log('Removed from wishlist:', item.name)
  } catch (error) {
    console.error('Failed to remove from wishlist:', error)
    alert('Failed to remove item from wishlist. Please try again.')
  } finally {
    isRemoving.value = false
  }
}

function shareWishlist() {
  if (wishlistItems.value.length === 0) {
    alert('Your wishlist is empty!')
    return
  }

  // Create shareable link
  const wishlistUrl = `${window.location.origin}/wishlist/shared/${Date.now()}`
  
  if (navigator.share) {
    navigator.share({
      title: 'My Wishlist',
      text: `Check out my wishlist with ${wishlistItems.value.length} items!`,
      url: wishlistUrl
    })
  } else {
    // Fallback: copy to clipboard
    navigator.clipboard.writeText(wishlistUrl)
    alert('Wishlist link copied to clipboard!')
  }
}

function clearWishlist() {
  if (wishlistItems.value.length === 0) {
    alert('Your wishlist is already empty!')
    return
  }

  if (confirm(`Are you sure you want to clear all ${wishlistItems.value.length} items from your wishlist?`)) {
    wishlistItems.value = []
    console.log('Wishlist cleared')
  }
}

onMounted(() => {
  // Load wishlist from localStorage or API
  const saved = localStorage.getItem('user_wishlist')
  if (saved) {
    try {
      const savedItems = JSON.parse(saved)
      wishlistItems.value = [...wishlistItems.value, ...savedItems]
    } catch (error) {
      console.error('Failed to load saved wishlist:', error)
    }
  }
})
</script>

<style scoped>
.wishlist-page {
  min-height: 100vh;
  background: #fafafa;
  padding: 20px;
}

.wishlist-container {
  max-width: 1200px;
  margin: 0 auto;
}

/* Header */
.wishlist-header {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.page-title {
  font-size: 24px;
  font-weight: 700;
  color: #000;
  margin: 0;
}

/* Stats Overview */
.stats-overview {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 24px;
}

.stat-card {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.stat-icon {
  width: 48px;
  height: 48px;
  background: #f0f0f0;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #666;
}

.stat-content h3 {
  font-size: 24px;
  font-weight: 700;
  color: #000;
  margin: 0 0 4px 0;
}

.stat-content p {
  font-size: 14px;
  color: #666;
  margin: 0;
}

/* Search Section */
.search-section {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
}

.search-bar {
  flex: 1;
  background: #fff;
  border-radius: 12px;
  padding: 16px 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.search-icon {
  color: #666;
  flex-shrink: 0;
}

.search-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 16px;
  color: #000;
}

.search-input::placeholder {
  color: #999;
}

.filter-controls {
  display: flex;
  gap: 12px;
}

.sort-select,
.filter-select {
  padding: 12px 16px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  background: #fff;
  cursor: pointer;
}

/* Wishlist Content */
.wishlist-content {
  min-height: 400px;
}

.empty-state {
  text-align: center;
  padding: 80px 20px;
  color: #666;
}

.empty-icon {
  margin-bottom: 24px;
  color: #ccc;
}

.empty-state h3 {
  font-size: 24px;
  color: #000;
  margin: 0 0 8px 0;
}

.empty-state p {
  font-size: 16px;
  margin: 0 0 24px 0;
}

.wishlist-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
}

/* Wishlist Item */
.wishlist-item {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.wishlist-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.item-image {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.item-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.2s ease;
}

.wishlist-item:hover .item-overlay {
  opacity: 1;
}

.overlay-actions {
  display: flex;
  gap: 8px;
}

.sale-badge,
.price-drop-badge,
.out-of-stock-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  color: #fff;
}

.sale-badge {
  background: #ef4444;
}

.price-drop-badge {
  background: #f59e0b;
}

.out-of-stock-badge {
  background: #6b7280;
}

.item-details {
  padding: 16px;
}

.item-name {
  font-size: 16px;
  font-weight: 600;
  color: #000;
  margin: 0 0 4px 0;
  line-height: 1.3;
}

.item-category {
  font-size: 13px;
  color: #666;
  margin: 0 0 8px 0;
}

.item-price {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.original-price {
  font-size: 14px;
  color: #999;
  text-decoration: line-through;
}

.current-price {
  font-size: 18px;
  font-weight: 700;
  color: #000;
}

.item-date {
  font-size: 12px;
  color: #999;
  margin-bottom: 16px;
}

.item-actions {
  padding: 0 16px 16px 16px;
  display: flex;
  gap: 8px;
}

/* Quick View Modal */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.quick-view-modal {
  max-width: 800px;
  width: 100%;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px 24px 0 24px;
  margin-bottom: 24px;
}

.modal-header h2 {
  font-size: 20px;
  font-weight: 600;
  color: #000;
  margin: 0;
}

.close-button {
  background: none;
  border: none;
  color: #666;
  cursor: pointer;
  padding: 4px;
}

.close-button:hover {
  color: #000;
}

.quick-view-content {
  display: flex;
  gap: 24px;
  padding: 0 24px 24px 24px;
}

.quick-view-image {
  width: 300px;
  height: 300px;
  border-radius: 12px;
  overflow: hidden;
  flex-shrink: 0;
}

.quick-view-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.quick-view-details {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.quick-view-details h3 {
  font-size: 20px;
  font-weight: 600;
  color: #000;
  margin: 0;
}

.category {
  font-size: 14px;
  color: #666;
  margin: 0;
}

.price-section {
  display: flex;
  align-items: center;
  gap: 12px;
}

.description {
  font-size: 14px;
  color: #666;
  line-height: 1.5;
  margin: 0;
}

.stock-badge {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
}

.stock-badge.in-stock {
  background: #10b981;
  color: #fff;
}

.stock-badge.out-of-stock {
  background: #ef4444;
  color: #fff;
}

.quick-view-actions {
  display: flex;
  gap: 12px;
  margin-top: auto;
}

/* Responsive */
@media (max-width: 768px) {
  .wishlist-page {
    padding: 16px;
  }
  
  .wishlist-header {
    padding: 20px;
  }
  
  .header-content {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
  
  .stats-overview {
    grid-template-columns: 1fr;
  }
  
  .search-section {
    flex-direction: column;
  }
  
  .filter-controls {
    flex-direction: column;
  }
  
  .wishlist-grid {
    grid-template-columns: 1fr;
  }
  
  .quick-view-content {
    flex-direction: column;
  }
  
  .quick-view-image {
    width: 100%;
    height: 250px;
  }
}

/* Dark mode */
@media (prefers-color-scheme: dark) {
  .dark .wishlist-page {
    background: #121212;
  }
  
  .dark .wishlist-header,
  .dark .stat-card,
  .dark .search-bar,
  .dark .wishlist-item,
  .dark .modal-content {
    background: #1e1e1e;
    border-color: #333;
  }
  
  .dark .page-title,
  .dark .stat-content h3,
  .dark .item-name,
  .dark .current-price,
  .dark .modal-header h2,
  .dark .quick-view-details h3 {
    color: #fff;
  }
  
  .dark .search-input,
  .dark .search-input::placeholder,
  .dark .stat-content p,
  .dark .item-category,
  .dark .item-date,
  .dark .category,
  .dark .description {
    color: #ccc;
  }
  
  .dark .search-input {
    color: #fff;
  }
  
  .dark .sort-select,
  .dark .filter-select {
    background: #2a2a2a;
    border-color: #444;
    color: #fff;
  }
}
</style>
