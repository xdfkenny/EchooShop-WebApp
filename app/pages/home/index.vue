<template>
  <div class="home-page">
    <!-- Categories Strip -->
    <section class="categories-section" aria-label="Categories">
      <div class="container">
        <div class="categories-scroll" ref="categoriesScroll">
          <div 
            v-for="category in categories" 
            :key="category.id"
            class="category-tile"
            @click="browseCategory(category)"
          >
            <div class="category-icon">🛍️</div>
            <span class="category-name">{{ category.name }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <main class="main-content">
      <div class="container">
        <!-- Section Header -->
        <div class="section-header">
          <div class="section-title-group">
            <h2 class="section-title">Featured Products</h2>
            <p class="section-subtitle">Discover our curated selection</p>
          </div>
          <div class="currency-info">
            <CurrencySelector />
            <span class="currency-badge">
              {{ currencyStore.currentCurrency?.flag }} {{ currencyStore.currentCurrency?.code }}
            </span>
          </div>
        </div>
        
        <!-- Products Grid -->
        <div class="products-grid">
          <ProductCard
            v-for="product in featuredProducts"
            :key="product.id"
            :product="product"
            @view="viewProduct"
            @addToCart="addToCart"
          />
        </div>

        <!-- Load More Button -->
        <div class="load-more-section">
          <button 
            class="load-more-btn"
            @click="loadMoreProducts"
            :disabled="isLoading || !hasMoreProducts"
          >
            <svg 
              v-if="isLoading" 
              class="animate-spin h-5 w-5 mr-2" 
              fill="none" 
              viewBox="0 0 24 24"
            >
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            {{ isLoading ? 'Loading...' : hasMoreProducts ? 'Load More Products' : 'All Products Loaded' }}
          </button>
        </div>

        <!-- Categories Section -->
        <CategoryGrid 
          :categories="categoriesData" 
          title="Shop by Category"
          :limit="6"
          :show-view-more="true"
        />
        
        <!-- Recommendations Section -->
        <div class="recommendations-section">
          <div class="section-header">
            <div class="section-title-group">
              <h2 class="section-title">Recommended for You</h2>
              <p class="section-subtitle">Personalized suggestions based on your preferences</p>
            </div>
            <v-btn 
              variant="outlined" 
              @click="$router.push('/recommendations')"
            >
              View All
            </v-btn>
          </div>
          
          <div class="recommendations-grid">
            <div 
              v-for="item in recommendedItems" 
              :key="item.id"
              class="recommendation-card"
              @click="viewRecommendation(item)"
            >
              <div class="recommendation-image">
                <img :src="item.image || '/placeholder.png'" :alt="item.name" />
                <div class="recommendation-badge">{{ item.type }}</div>
              </div>
              <div class="recommendation-content">
                <h3>{{ item.name }}</h3>
                <p class="recommendation-price">{{ formatCurrency(item.price) }}</p>
                <div class="recommendation-reason">{{ item.reason }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useCurrencyStore } from '~/stores/currencyStore'
import { useCart } from '~/composables/useCart'
import { navigateTo } from '#app'
import CurrencySelector from '~/components/CurrencySelector.vue'
import ProductCard from '~/components/ProductCard.vue'
import CategoryGrid from '~/components/CategoryGrid.vue'

definePageMeta({ 
  layout: 'main',
  title: 'Echoo Shop - Home'
})

// Stores
const currencyStore = useCurrencyStore()
const cart = useCart()

// State
const products = ref<any[]>([])
const categories = ref([
  { id: 1, name: 'Electronics', icon: '📱' },
  { id: 2, name: 'Clothing', icon: '👕' },
  { id: 3, name: 'Food', icon: '🍔' },
  { id: 4, name: 'Drinks', icon: '🥤' },
  { id: 5, name: 'Beauty', icon: '💄' },
  { id: 6, name: 'Sports', icon: '⚽' },
  { id: 7, name: 'Books', icon: '📚' },
  { id: 8, name: 'Toys', icon: '🎮' },
  { id: 9, name: 'Home', icon: '🏠' },
  { id: 10, name: 'More', icon: '➕' }
])
const isLoading = ref(false)
const currentPage = ref(1)
const hasMoreProducts = ref(true)
const recommendedItems = ref([
  {
    id: 'rec1',
    name: 'Organic Green Tea',
    price: 12.99,
    image: '/placeholder.png',
    type: 'Trending',
    reason: 'Based on your recent views'
  },
  {
    id: 'rec2',
    name: 'Fresh Milk Pack',
    price: 8.50,
    image: '/placeholder.png',
    type: 'Popular',
    reason: 'Customers also bought'
  },
  {
    id: 'rec3',
    name: 'Chocolate Cake',
    price: 18.99,
    image: '/placeholder.png',
    type: 'New',
    reason: 'Just added to catalog'
  },
  {
    id: 'rec4',
    name: 'Instant Noodles',
    price: 4.99,
    image: '/placeholder.png',
    type: 'Sale',
    reason: 'Limited time offer'
  }
])

// Initialize
onMounted(async () => {
  await Promise.all([
    loadProducts(),
    currencyStore.initialize()
  ])
})

// Computed
const featuredProducts = computed(() => {
  const productList = products.value.slice(0, 8)
  
  return productList.map((product: any, index: number) => ({
    ...product,
    isNew: index < 2,
    discount: index === 1 ? 15 : index === 3 ? 10 : 0,
    originalPrice: index === 1 || index === 3 ? (product.prices?.retail || product.price) * 1.2 : undefined
  }))
})

const categoriesData = computed(() => {
  return categories.value.map(cat => ({
    id: cat.id,
    name: cat.name,
    description: `Browse ${cat.name} products`,
    image: '/placeholder.png',
    productCount: Math.floor(Math.random() * 100) + 10,
    status: 'active' as const
  }))
})

// Methods
const loadProducts = async () => {
  try {
    isLoading.value = true
    const response = await $fetch('/api/products')
    products.value = Array.isArray(response) ? response : []
    currentPage.value = 1
    hasMoreProducts.value = products.value.length >= 8
  } catch (error) {
    // Fallback to mock data
    products.value = [
      { id: 1, name: '绿茶瓶装', sku: 'GT-001', category: '饮料', image: '/placeholder.png', prices: { retail: 8.5, wholesale: 7.0, box: 80, member: 7.5 }, inventory: 120, status: 'active' },
      { id: 2, name: '纯牛奶', sku: 'MILK-02', category: '乳制品', image: '/placeholder.png', prices: { retail: 5.0, wholesale: 4.2, box: 48, member: 4.5 }, inventory: 40, status: 'inactive' },
      { id: 3, name: '蛋糕切片', sku: 'CK-003', category: '糕点', image: '/placeholder.png', prices: { retail: 15.0, wholesale: 12.0, box: 150, member: 13.5 }, inventory: 25, status: 'active' },
      { id: 4, name: '即食面', sku: 'NOOD-04', category: '方便食品', image: '/placeholder.png', prices: { retail: 3.5, wholesale: 3.0, box: 30, member: 3.2 }, inventory: 300, status: 'active' }
    ]
    hasMoreProducts.value = false
  } finally {
    isLoading.value = false
  }
}

const loadMoreProducts = async () => {
  if (isLoading.value || !hasMoreProducts.value) return
  
  try {
    isLoading.value = true
    // Simulate loading more products
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // In a real app, you'd fetch the next page
    // For now, just simulate that there are no more products
    hasMoreProducts.value = false
  } catch (error) {
    // Handle error silently
  } finally {
    isLoading.value = false
  }
}

const viewProduct = (id: number | string) => {
  navigateTo(`/product/${id}`)
}

const addToCart = (product: any) => {
  if (cart && typeof cart.addToCart === 'function') {
    cart.addToCart({
      id: product.id,
      name: product.name,
      price: product.prices?.retail || product.price,
      image: product.image
    })
  }
}

const browseCategory = (category: any) => {
  navigateTo(`/products/categories?category=${category.id}`)
}

const viewRecommendation = (item: any) => {
  navigateTo(`/recommendations?item=${item.id}`)
}

const formatCurrency = (amount: number) => {
  return currencyStore.formatAmount(amount)
}
</script>

<style scoped>
/* Modern Home Page Design - Matching Landing Page Aesthetic */
.home-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
}

.dark .home-page {
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}


/* Categories Section */
.categories-section {
  background: white;
  padding: 1rem 0;
  border-bottom: 1px solid #e5e7eb;
}

.dark .categories-section {
  background: #1e293b;
  border-bottom-color: #334155;
}

.categories-scroll {
  display: flex;
  gap: 0.75rem;
  overflow-x: auto;
  padding: 0.5rem 0;
  scrollbar-width: thin;
  scrollbar-color: #e5e7eb transparent;
}

.categories-scroll::-webkit-scrollbar {
  height: 4px;
}

.categories-scroll::-webkit-scrollbar-track {
  background: transparent;
}

.categories-scroll::-webkit-scrollbar-thumb {
  background: #e5e7eb;
  border-radius: 2px;
}

.category-tile {
  min-width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  border-radius: 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid #e5e7eb;
}

.dark .category-tile {
  background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
  border-color: #475569;
}

.category-tile:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  background: linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 100%);
}

.dark .category-tile:hover {
  background: linear-gradient(135deg, #4c1d95 0%, #5b21b6 100%);
}

.category-icon {
  font-size: 1.5rem;
  margin-bottom: 0.25rem;
}

.category-name {
  font-size: 0.75rem;
  font-weight: 600;
  color: #475569;
  text-align: center;
}

.dark .category-name {
  color: #cbd5e1;
}

.category-tile:hover .category-name {
  color: #1e293b;
}

.dark .category-tile:hover .category-name {
  color: #f1f5f9;
}

/* Main Content */
.main-content {
  padding: 2rem 0;
  flex: 1;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.section-title-group {
  flex: 1;
}

.section-title {
  font-size: 2rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0 0 0.5rem 0;
  background: linear-gradient(135deg, #1e293b 0%, #4338ca 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.dark .section-title {
  color: #f1f5f9;
  background: linear-gradient(135deg, #f1f5f9 0%, #a5b4fc 100%);
}

.section-subtitle {
  font-size: 1rem;
  color: #64748b;
  margin: 0;
}

.dark .section-subtitle {
  color: #94a3b8;
}

.currency-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.currency-badge {
  background: linear-gradient(135deg, #1e293b 0%, #4338ca 100%);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 600;
  box-shadow: 0 4px 15px rgba(79, 70, 229, 0.3);
}

/* Products Grid */
.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
}

/* Load More Section */
.load-more-section {
  text-align: center;
  margin-top: 3rem;
}

.load-more-btn {
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
  color: white;
  border: none;
  padding: 0.75rem 2rem;
  border-radius: 9999px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 200px;
  box-shadow: 0 4px 20px rgba(79, 70, 229, 0.3);
}

.load-more-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(79, 70, 229, 0.4);
  background: linear-gradient(135deg, #4338ca 0%, #6d28d9 100%);
}

.load-more-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

/* Responsive Design */
@media (max-width: 768px) {
  .section-title {
    font-size: 1.5rem;
  }
  
  .products-grid {
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 1rem;
  }
  
  .category-tile {
    min-width: 70px;
    height: 70px;
  }
}

@media (max-width: 480px) {
  .container {
    padding: 0 0.75rem;
  }
  
  .section-header {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .products-grid {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 0.75rem;
  }
  
  .category-tile {
    min-width: 60px;
    height: 60px;
  }
  
  .category-icon {
    font-size: 1.25rem;
  }
  
  .category-name {
    font-size: 0.625rem;
  }
}

/* Animations */
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.animate-spin {
  animation: spin 1s linear infinite;
}

/* Dark Mode Enhancements */
.dark .home-page {
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
}

.dark .categories-section {
  background: #1e293b;
  border-bottom-color: #334155;
}

.dark .category-tile {
  background: linear-gradient(135deg, #334155 0%, #475569 100%);
  border-color: #475569;
}

.dark .section-title {
  background: linear-gradient(135deg, #f1f5f9 0%, #a5b4fc 100%);
}

.dark .currency-badge {
  background: linear-gradient(135deg, #4c1d95 0%, #5b21b6 100%);
}

/* Recommendations Section */
.recommendations-section {
  margin-top: 4rem;
}

.recommendations-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
}

.recommendation-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.dark .recommendation-card {
  background: #1e293b;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.recommendation-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.recommendation-image {
  position: relative;
  height: 160px;
  overflow: hidden;
}

.recommendation-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.recommendation-card:hover .recommendation-image img {
  transform: scale(1.05);
}

.recommendation-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
  color: white;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
}

.recommendation-content {
  padding: 1.5rem;
}

.recommendation-content h3 {
  font-size: 1.125rem;
  font-weight: 600;
  color: #1e293b;
  margin: 0 0 0.5rem 0;
}

.dark .recommendation-content h3 {
  color: #f1f5f9;
}

.recommendation-price {
  font-size: 1.25rem;
  font-weight: 700;
  color: #4f46e5;
  margin: 0 0 0.75rem 0;
}

.recommendation-reason {
  font-size: 0.875rem;
  color: #64748b;
  background: #f8fafc;
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  border-left: 3px solid #4f46e5;
}

.dark .recommendation-reason {
  color: #94a3b8;
  background: #334155;
  border-left-color: #7c3aed;
}

/* Responsive Design for Recommendations */
@media (max-width: 768px) {
  .recommendations-grid {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 1rem;
  }
}

@media (max-width: 480px) {
  .recommendations-grid {
    grid-template-columns: 1fr;
  }
  
  .recommendation-image {
    height: 140px;
  }
  
  .recommendation-content {
    padding: 1rem;
  }
}
</style>
