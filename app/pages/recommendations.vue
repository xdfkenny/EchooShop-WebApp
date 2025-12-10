<template>
  <div class="recommendations-page">
    <div class="recommendations-container">
      <!-- Header -->
      <header class="recommendations-header">
        <div class="header-content">
          <div class="header-left">
            <BaseButton variant="ghost" @click="$router.go(-1)">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              Back
            </BaseButton>
            <h1 class="page-title">Recommended for You</h1>
          </div>
          <div class="header-actions">
            <BaseButton variant="outline" @click="refreshRecommendations">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              Refresh
            </BaseButton>
          </div>
        </div>
      </header>

      <!-- Recommendation Stats -->
      <div class="stats-overview">
        <div class="stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M13 10V3L4 14h7v7l9-11h-7z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="stat-content">
            <h3>{{ totalRecommendations }}</h3>
            <p>Total Products</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="stat-content">
            <h3>{{ personalizedCount }}</h3>
            <p>Personalized</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="stat-content">
            <h3>${{ avgPrice.toFixed(0) }}</h3>
            <p>Avg. Price</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="stat-content">
            <h3>{{ trendingCount }}</h3>
            <p>Trending</p>
          </div>
        </div>
      </div>

      <!-- Recommendation Categories -->
      <div class="recommendation-categories">
        <button 
          v-for="category in categories" 
          :key="category.id"
          :class="['category-tab', { active: activeCategory === category.id }]"
          @click="activeCategory = category.id"
        >
          <div class="category-icon">
            <component :is="category.icon" />
          </div>
          <span class="category-label">{{ category.label }}</span>
          <span class="category-count">{{ category.count }}</span>
        </button>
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
            placeholder="Search recommended products..."
            class="search-input"
          />
        </div>
        <div class="filter-controls">
          <select v-model="sortBy" class="sort-select">
            <option value="relevance">Most Relevant</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="trending">Trending</option>
          </select>
          <select v-model="priceRange" class="filter-select">
            <option value="all">All Prices</option>
            <option value="0-50">Under $50</option>
            <option value="50-100">$50 - $100</option>
            <option value="100-200">$100 - $200</option>
            <option value="200+">Over $200</option>
          </select>
        </div>
      </div>

      <!-- Recommendations Content -->
      <div class="recommendations-content">
        <div v-if="filteredRecommendations.length === 0" class="empty-state">
          <div class="empty-icon">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
              <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <h3>{{ searchQuery ? 'No recommendations found' : 'No recommendations available' }}</h3>
          <p>{{ searchQuery ? 'Try adjusting your search terms' : 'Start browsing to get personalized recommendations!' }}</p>
          <BaseButton v-if="!searchQuery" @click="$router.push('/products')">
            Browse Products
          </BaseButton>
        </div>

        <div v-else class="recommendations-grid">
          <div 
            v-for="product in filteredRecommendations" 
            :key="product.id"
            class="recommendation-card"
          >
            <div class="product-image">
              <img 
                :src="product.image" 
                :alt="product.name"
                @error="handleImageError"
              />
              <div class="product-overlay">
                <div class="overlay-actions">
                  <BaseButton 
                    variant="ghost" 
                    size="sm"
                    @click="quickView(product)"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" stroke="currentColor" stroke-width="2"/>
                      <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" stroke="currentColor" stroke-width="2"/>
                    </svg>
                  </BaseButton>
                  <BaseButton 
                    variant="ghost" 
                    size="sm"
                    @click="addToWishlist(product)"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                  </BaseButton>
                </div>
              </div>
              <div v-if="product.discount" class="discount-badge">
                -{{ product.discount }}%
              </div>
              <div v-if="product.trending" class="trending-badge">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                  <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
                Trending
              </div>
              <div class="recommendation-score">
                <span class="score-label">{{ getRecommendationLabel(product.score) }}</span>
                <div class="score-bar">
                  <div class="score-fill" :style="{ width: product.score + '%' }"></div>
                </div>
              </div>
            </div>
            
            <div class="product-details">
              <div class="product-category">{{ product.category }}</div>
              <h3 class="product-name">{{ product.name }}</h3>
              <div class="product-rating">
                <StarRating :rating="product.rating" :size="14" readonly />
                <span class="rating-count">({{ product.reviewCount }})</span>
              </div>
              <div class="product-price">
                <span v-if="product.originalPrice" class="original-price">${{ product.originalPrice.toFixed(2) }}</span>
                <span class="current-price">${{ product.price.toFixed(2) }}</span>
              </div>
              <div class="recommendation-reason">
                <span class="reason-label">Why recommended:</span>
                <span class="reason-text">{{ product.reason }}</span>
              </div>
            </div>

            <div class="product-actions">
              <BaseButton 
                variant="outline" 
                size="sm"
                @click="viewProduct(product)"
              >
                View Details
              </BaseButton>
              <BaseButton 
                variant="primary" 
                size="sm"
                @click="addToCart(product)"
                :loading="product.addingToCart"
              >
                Add to Cart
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
          <h2>Product Details</h2>
          <button class="close-button" @click="closeQuickView">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </button>
        </div>
        
        <div v-if="selectedProduct" class="quick-view-content">
          <div class="quick-view-image">
            <img 
              :src="selectedProduct.image" 
              :alt="selectedProduct.name"
              @error="handleImageError"
            />
          </div>
          <div class="quick-view-details">
            <div class="product-category">{{ selectedProduct.category }}</div>
            <h3>{{ selectedProduct.name }}</h3>
            <div class="product-rating">
              <StarRating :rating="selectedProduct.rating" :size="16" readonly />
              <span class="rating-count">({{ selectedProduct.reviewCount }} reviews)</span>
            </div>
            <div class="price-section">
              <span v-if="selectedProduct.originalPrice" class="original-price">${{ selectedProduct.originalPrice.toFixed(2) }}</span>
              <span class="current-price">${{ selectedProduct.price.toFixed(2) }}</span>
            </div>
            <p class="product-description">{{ selectedProduct.description }}</p>
            <div class="recommendation-details">
              <h4>Why we recommend this</h4>
              <p>{{ selectedProduct.reason }}</p>
              <div class="recommendation-factors">
                <span v-for="factor in selectedProduct.factors" :key="factor" class="factor-tag">
                  {{ factor }}
                </span>
              </div>
            </div>
            <div class="quick-view-actions">
              <BaseButton 
                variant="outline" 
                @click="addToWishlist(selectedProduct)"
              >
                Add to Wishlist
              </BaseButton>
              <BaseButton 
                variant="primary" 
                @click="addToCart(selectedProduct)"
                :loading="selectedProduct.addingToCart"
              >
                Add to Cart
              </BaseButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, h } from 'vue'

definePageMeta({ 
  layout: 'main'
})

// Star Rating Component
const StarRating = {
  props: {
    rating: { type: Number, default: 0 },
    size: { type: Number, default: 16 },
    readonly: { type: Boolean, default: false }
  },
  emits: ['update:rating'],
  setup(props: any, { emit }: any) {
    const stars = computed(() => {
      const fullStars = Math.floor(props.rating)
      const hasHalfStar = props.rating % 1 !== 0
      const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0)
      
      return [
        ...Array(fullStars).fill('full'),
        ...(hasHalfStar ? ['half'] : []),
        ...Array(emptyStars).fill('empty')
      ]
    })

    const setRating = (value: number) => {
      if (!props.readonly) {
        emit('update:rating', value)
      }
    }

    return { stars, setRating }
  },
  template: `
    <div class="star-rating" :style="{ fontSize: size + 'px' }">
      <span 
        v-for="(star, index) in stars" 
        :key="index"
        :class="['star', star]"
        @click="!readonly && setRating(index + 1)"
      >
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      </span>
    </div>
  `
}

// Icons
const TrendingIcon = () => h('svg', { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none' }, [
  h('path', { d: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round' })
])

const PersonalIcon = () => h('svg', { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none' }, [
  h('path', { d: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round' })
])

const PopularIcon = () => h('svg', { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none' }, [
  h('path', { d: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round' })
])

const NewIcon = () => h('svg', { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none' }, [
  h('path', { d: 'M12 4v16m8-8H4', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round' })
])

// State
const searchQuery = ref('')
const activeCategory = ref('all')
const sortBy = ref('relevance')
const priceRange = ref('all')
const showQuickView = ref(false)
const selectedProduct = ref<any>(null)

const categories = ref([
  { id: 'all', label: 'All', icon: null, count: 0 },
  { id: 'trending', label: 'Trending', icon: TrendingIcon, count: 0 },
  { id: 'personalized', label: 'For You', icon: PersonalIcon, count: 0 },
  { id: 'popular', label: 'Popular', icon: PopularIcon, count: 0 },
  { id: 'new', label: 'New', icon: NewIcon, count: 0 }
])

// Recommendations data
const recommendations = ref([
  {
    id: 1,
    name: 'Wireless Noise-Canceling Headphones',
    category: 'Electronics',
    price: 199.99,
    originalPrice: 299.99,
    discount: 33,
    rating: 4.5,
    reviewCount: 234,
    image: '/placeholder.png',
    trending: true,
    score: 95,
    reason: 'Based on your recent audio purchases and preferences',
    factors: ['Audio', 'Premium', 'Wireless'],
    description: 'Premium wireless headphones with active noise cancellation and 30-hour battery life.',
    addingToCart: false
  },
  {
    id: 2,
    name: 'Smart Fitness Watch',
    category: 'Wearables',
    price: 149.99,
    originalPrice: null,
    discount: 0,
    rating: 4.3,
    reviewCount: 156,
    image: '/placeholder.png',
    trending: false,
    score: 88,
    reason: 'Matches your interest in fitness and health tracking',
    factors: ['Fitness', 'Health', 'Smart'],
    description: 'Advanced fitness tracking with heart rate monitoring and GPS.',
    addingToCart: false
  },
  {
    id: 3,
    name: 'Ergonomic Office Chair',
    category: 'Furniture',
    price: 349.99,
    originalPrice: 449.99,
    discount: 22,
    rating: 4.7,
    reviewCount: 89,
    image: '/placeholder.png',
    trending: true,
    score: 82,
    reason: 'Popular among customers who viewed similar products',
    factors: ['Ergonomic', 'Office', 'Comfort'],
    description: 'Premium ergonomic chair with lumbar support and adjustable height.',
    addingToCart: false
  },
  {
    id: 4,
    name: 'Portable Bluetooth Speaker',
    category: 'Audio',
    price: 79.99,
    originalPrice: null,
    discount: 0,
    rating: 4.2,
    reviewCount: 312,
    image: '/placeholder.png',
    trending: false,
    score: 75,
    reason: 'Frequently bought with items in your cart',
    factors: ['Portable', 'Bluetooth', 'Audio'],
    description: 'Waterproof portable speaker with 360-degree sound.',
    addingToCart: false
  },
  {
    id: 5,
    name: 'Organic Cotton T-Shirt',
    category: 'Clothing',
    price: 29.99,
    originalPrice: 39.99,
    discount: 25,
    rating: 4.6,
    reviewCount: 445,
    image: '/placeholder.png',
    trending: true,
    score: 70,
    reason: 'Sustainable products matching your values',
    factors: ['Organic', 'Sustainable', 'Comfort'],
    description: 'Soft organic cotton t-shirt in various colors.',
    addingToCart: false
  },
  {
    id: 6,
    name: 'Smart Home Security Camera',
    category: 'Smart Home',
    price: 89.99,
    originalPrice: null,
    discount: 0,
    rating: 4.4,
    reviewCount: 178,
    image: '/placeholder.png',
    trending: false,
    score: 68,
    reason: 'Complements your smart home ecosystem',
    factors: ['Security', 'Smart Home', 'HD'],
    description: 'HD security camera with night vision and motion detection.',
    addingToCart: false
  }
])

// Computed properties
const totalRecommendations = computed(() => recommendations.value.length)

const personalizedCount = computed(() => 
  recommendations.value.filter(p => p.score >= 80).length
)

const trendingCount = computed(() => 
  recommendations.value.filter(p => p.trending).length
)

const avgPrice = computed(() => {
  if (recommendations.value.length === 0) return 0
  return recommendations.value.reduce((sum, p) => sum + p.price, 0) / recommendations.value.length
})

const filteredRecommendations = computed(() => {
  let filtered = recommendations.value

  // Apply category filter
  if (activeCategory.value !== 'all') {
    switch (activeCategory.value) {
      case 'trending':
        filtered = filtered.filter(p => p.trending)
        break
      case 'personalized':
        filtered = filtered.filter(p => p.score >= 80)
        break
      case 'popular':
        filtered = filtered.filter(p => p.reviewCount > 200)
        break
      case 'new':
        filtered = filtered.filter(p => p.discount > 0)
        break
    }
  }

  // Apply search
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(product =>
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.reason.toLowerCase().includes(query)
    )
  }

  // Apply price range filter
  if (priceRange.value !== 'all') {
    switch (priceRange.value) {
      case '0-50':
        filtered = filtered.filter(p => p.price < 50)
        break
      case '50-100':
        filtered = filtered.filter(p => p.price >= 50 && p.price < 100)
        break
      case '100-200':
        filtered = filtered.filter(p => p.price >= 100 && p.price < 200)
        break
      case '200+':
        filtered = filtered.filter(p => p.price >= 200)
        break
    }
  }

  // Apply sorting
  filtered.sort((a, b) => {
    switch (sortBy.value) {
      case 'relevance':
        return b.score - a.score
      case 'price-asc':
        return a.price - b.price
      case 'price-desc':
        return b.price - a.price
      case 'rating':
        return b.rating - a.rating
      case 'trending':
        return (b.trending ? 1 : 0) - (a.trending ? 1 : 0)
      default:
        return 0
    }
  })

  return filtered
})

// Update category counts
const updateCategoryCounts = () => {
  if (categories.value[0]) categories.value[0].count = recommendations.value.length
  if (categories.value[1]) categories.value[1].count = trendingCount.value
  if (categories.value[2]) categories.value[2].count = personalizedCount.value
  if (categories.value[3]) categories.value[3].count = recommendations.value.filter(p => p.reviewCount > 200).length
  if (categories.value[4]) categories.value[4].count = recommendations.value.filter(p => p.discount > 0).length
}

// Methods
function getRecommendationLabel(score: number) {
  if (score >= 90) return 'Perfect Match'
  if (score >= 80) return 'Great Match'
  if (score >= 70) return 'Good Match'
  return 'Recommended'
}

function handleImageError(event: Event) {
  const img = event.target as HTMLImageElement
  img.src = '/placeholder.png'
}

function quickView(product: any) {
  selectedProduct.value = product
  showQuickView.value = true
}

function closeQuickView() {
  showQuickView.value = false
  selectedProduct.value = null
}

function viewProduct(product: any) {
  console.log('View product:', product.name)
  // In a real app, this would navigate to the product page
}

async function addToCart(product: any) {
  product.addingToCart = true
  
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    console.log('Added to cart:', product.name)
    alert(`${product.name} added to cart!`)
  } catch (error) {
    console.error('Failed to add to cart:', error)
    alert('Failed to add item to cart. Please try again.')
  } finally {
    product.addingToCart = false
  }
}

function addToWishlist(product: any) {
  console.log('Added to wishlist:', product.name)
  alert(`${product.name} added to wishlist!`)
}

async function refreshRecommendations() {
  // Simulate refreshing recommendations
  console.log('Refreshing recommendations...')
  
  // In a real app, this would call an API to get new recommendations
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  alert('Recommendations refreshed!')
}

onMounted(() => {
  updateCategoryCounts()
  console.log('Recommendations page loaded')
})
</script>

<style scoped>
.recommendations-page {
  min-height: 100vh;
  background: #fafafa;
  padding: 20px;
}

.recommendations-container {
  max-width: 1200px;
  margin: 0 auto;
}

/* Header */
.recommendations-header {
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

/* Recommendation Categories */
.recommendation-categories {
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
  background: #fff;
  padding: 8px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  overflow-x: auto;
}

.category-tab {
  flex: 1;
  min-width: 120px;
  padding: 12px 16px;
  border: none;
  background: transparent;
  color: #666;
  font-size: 14px;
  font-weight: 500;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.category-tab:hover {
  background: #f5f5f5;
}

.category-tab.active {
  background: #000;
  color: #fff;
}

.category-icon {
  display: flex;
  align-items: center;
  justify-content: center;
}

.category-label {
  font-size: 12px;
  font-weight: 600;
}

.category-count {
  font-size: 10px;
  opacity: 0.8;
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

/* Recommendations Content */
.recommendations-content {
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

.recommendations-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
}

/* Recommendation Card */
.recommendation-card {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.recommendation-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.product-image {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product-overlay {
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

.recommendation-card:hover .product-overlay {
  opacity: 1;
}

.overlay-actions {
  display: flex;
  gap: 8px;
}

.discount-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  background: #ef4444;
  color: #fff;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
}

.trending-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  background: #10b981;
  color: #fff;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  display: flex;
  align-items: center;
  gap: 4px;
}

.recommendation-score {
  position: absolute;
  bottom: 12px;
  left: 12px;
  background: rgba(0, 0, 0, 0.8);
  color: #fff;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 11px;
}

.score-label {
  font-weight: 600;
  display: block;
  margin-bottom: 4px;
}

.score-bar {
  width: 80px;
  height: 4px;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 2px;
  overflow: hidden;
}

.score-fill {
  height: 100%;
  background: #10b981;
  transition: width 0.3s ease;
}

.product-details {
  padding: 16px;
}

.product-category {
  font-size: 12px;
  color: #666;
  text-transform: uppercase;
  font-weight: 500;
  margin-bottom: 8px;
}

.product-name {
  font-size: 16px;
  font-weight: 600;
  color: #000;
  margin: 0 0 8px 0;
  line-height: 1.3;
}

.product-rating {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.rating-count {
  font-size: 12px;
  color: #666;
}

.product-price {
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

.recommendation-reason {
  font-size: 12px;
  color: #666;
  margin-bottom: 16px;
}

.reason-label {
  font-weight: 600;
  display: block;
  margin-bottom: 2px;
}

.reason-text {
  line-height: 1.3;
}

.product-actions {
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

.price-section {
  display: flex;
  align-items: center;
  gap: 12px;
}

.product-description {
  font-size: 14px;
  color: #666;
  line-height: 1.5;
  margin: 0;
}

.recommendation-details h4 {
  font-size: 16px;
  font-weight: 600;
  color: #000;
  margin: 0 0 8px 0;
}

.recommendation-details p {
  font-size: 14px;
  color: #666;
  margin: 0 0 12px 0;
}

.recommendation-factors {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.factor-tag {
  background: #f0f0f0;
  color: #666;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.quick-view-actions {
  display: flex;
  gap: 12px;
  margin-top: auto;
}

/* Star Rating */
.star-rating {
  display: inline-flex;
  gap: 2px;
}

.star {
  color: #d1d5db;
  cursor: pointer;
  transition: color 0.2s ease;
}

.star.full {
  color: #fbbf24;
}

.star.half {
  color: #fbbf24;
}

.star:hover {
  color: #fbbf24;
}

/* Responsive */
@media (max-width: 768px) {
  .recommendations-page {
    padding: 16px;
  }
  
  .recommendations-header {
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
  
  .recommendation-categories {
    flex-direction: column;
  }
  
  .category-tab {
    flex-direction: row;
    justify-content: space-between;
    min-width: auto;
  }
  
  .search-section {
    flex-direction: column;
  }
  
  .filter-controls {
    flex-direction: column;
  }
  
  .recommendations-grid {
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
  .dark .recommendations-page {
    background: #121212;
  }
  
  .dark .recommendations-header,
  .dark .stat-card,
  .dark .search-bar,
  .dark .recommendation-card,
  .dark .modal-content {
    background: #1e1e1e;
    border-color: #333;
  }
  
  .dark .page-title,
  .dark .stat-content h3,
  .dark .product-name,
  .dark .current-price,
  .dark .modal-header h2,
  .dark .quick-view-details h3 {
    color: #fff;
  }
  
  .dark .search-input,
  .dark .search-input::placeholder,
  .dark .stat-content p,
  .dark .product-category,
  .dark .rating-count,
  .dark .recommendation-reason,
  .dark .product-description,
  .dark .recommendation-details p {
    color: #ccc;
  }
  
  .dark .search-input {
    color: #fff;
  }
  
  .dark .category-tab {
    color: #ccc;
  }
  
  .dark .category-tab:hover {
    background: #2a2a2a;
  }
  
  .dark .sort-select,
  .dark .filter-select {
    background: #2a2a2a;
    border-color: #444;
    color: #fff;
  }
  
  .dark .factor-tag {
    background: #2a2a2a;
    color: #ccc;
  }
}
</style>
