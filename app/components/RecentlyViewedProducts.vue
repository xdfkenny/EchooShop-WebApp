<template>
  <div v-if="recentlyViewedProducts.length > 0" class="recently-viewed-section">
    <div class="section-header">
      <h3 class="section-title">Recently Viewed</h3>
      <button 
        v-if="showClearButton" 
        @click="clearAll" 
        class="clear-button"
      >
        Clear All
      </button>
    </div>
    
    <div class="recently-viewed-grid">
      <div 
        v-for="product in displayedProducts" 
        :key="product.id" 
        class="recently-viewed-item"
        @click="navigateToProduct(product.id)"
      >
        <div class="product-image-container">
          <img 
            :src="product.image || '/placeholder.png'" 
            :alt="product.name"
            class="product-image"
          />
          <button 
            @click.stop="removeFromViewed(product.id)"
            class="remove-button"
            title="Remove from recently viewed"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </button>
        </div>
        
        <div class="product-info">
          <h4 class="product-name">{{ product.name }}</h4>
          <p class="product-price">{{ formatPrice(product.price) }}</p>
          <p v-if="product.category" class="product-category">{{ product.category }}</p>
        </div>
      </div>
    </div>
    
    <div v-if="hasMoreProducts" class="view-more-container">
      <BaseButton variant="outline" size="sm" @click="showAll = !showAll">
        {{ showAll ? 'Show Less' : `View All (${recentlyViewedProducts.length})` }}
      </BaseButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRecentlyViewed } from '~/composables/useRecentlyViewed'
import { useCurrencyStore } from '~/stores/currencyStore'

interface Props {
  limit?: number
  showClearButton?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  limit: 4,
  showClearButton: true
})

const { recentlyViewed, removeFromRecentlyViewed, clearRecentlyViewed } = useRecentlyViewed()
const currencyStore = useCurrencyStore()
const showAll = ref(false)

const recentlyViewedProducts = computed(() => recentlyViewed.value)

const displayedProducts = computed(() => {
  if (showAll.value) {
    return recentlyViewedProducts.value
  }
  return recentlyViewedProducts.value.slice(0, props.limit)
})

const hasMoreProducts = computed(() => {
  return recentlyViewedProducts.value.length > props.limit
})

function formatPrice(price: number) {
  return currencyStore.formatAmount(price)
}

function navigateToProduct(productId: string | number) {
  navigateTo(`/product/${productId}`)
}

function removeFromViewed(productId: string | number) {
  removeFromRecentlyViewed(productId)
}

function clearAll() {
  clearRecentlyViewed()
}
</script>

<style scoped>
.recently-viewed-section {
  margin: 24px 0;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #000;
  margin: 0;
}

.clear-button {
  background: none;
  border: none;
  color: #666;
  font-size: 14px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;
  transition: all 0.2s ease;
}

.clear-button:hover {
  color: #ef4444;
  background: rgba(239, 68, 68, 0.1);
}

.recently-viewed-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;
}

.recently-viewed-item {
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 1px solid #e0e0e0;
  position: relative;
}

.recently-viewed-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border-color: #000;
}

.product-image-container {
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
}

.product-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.2s ease;
}

.recently-viewed-item:hover .product-image {
  transform: scale(1.05);
}

.remove-button {
  position: absolute;
  top: 8px;
  right: 8px;
  background: rgba(0, 0, 0, 0.7);
  border: none;
  color: #fff;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  opacity: 0;
  transition: all 0.2s ease;
}

.recently-viewed-item:hover .remove-button {
  opacity: 1;
}

.remove-button:hover {
  background: rgba(239, 68, 68, 0.9);
}

.product-info {
  padding: 12px;
}

.product-name {
  font-size: 14px;
  font-weight: 500;
  color: #000;
  margin: 0 0 4px 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-price {
  font-size: 16px;
  font-weight: 600;
  color: #000;
  margin: 0 0 4px 0;
}

.product-category {
  font-size: 12px;
  color: #666;
  margin: 0;
}

.view-more-container {
  text-align: center;
  margin-top: 16px;
}

/* Responsive */
@media (max-width: 768px) {
  .recently-viewed-grid {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 12px;
  }
  
  .section-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
}

@media (max-width: 480px) {
  .recently-viewed-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Dark mode */
@media (prefers-color-scheme: dark) {
  .section-title {
    color: #fff;
  }
  
  .clear-button {
    color: #ccc;
  }
  
  .clear-button:hover {
    color: #ef4444;
    background: rgba(239, 68, 68, 0.2);
  }
  
  .recently-viewed-item {
    background: #1e1e1e;
    border-color: #333;
  }
  
  .recently-viewed-item:hover {
    border-color: #444;
  }
  
  .product-name {
    color: #fff;
  }
  
  .product-price {
    color: #fff;
  }
  
  .product-category {
    color: #ccc;
  }
}
</style>
