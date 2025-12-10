<template>
  <article 
    class="product-card group"
    role="article"
    @click="$emit('view', product.id)"
    tabindex="0"
    @keyup.enter="$emit('view', product.id)"
  >
    <!-- Product Image with Badges -->
    <div class="product-image-container">
      <img 
        :src="product.image || '/placeholder.png'" 
        :alt="product.name"
        class="product-image"
        loading="lazy"
      />
      
      <!-- Product Badges -->
      <div class="product-badges" v-if="hasBadges">
        <span 
          v-if="product.isNew" 
          class="badge badge-new"
          aria-label="New product"
        >
          New
        </span>
        <span 
          v-if="product.discount" 
          class="badge badge-discount"
          :aria-label="`${product.discount}% discount`"
        >
          -{{ product.discount }}%
        </span>
      </div>
    </div>

    <!-- Product Information -->
    <div class="product-content">
      <div class="product-header">
        <h3 class="product-name">{{ product.name }}</h3>
        <p class="product-category">{{ product.category || 'Product' }}</p>
      </div>

      <!-- Price Information -->
      <div class="price-section">
        <div class="current-price">
          {{ formattedPrice }}
        </div>
        <div 
          v-if="product.originalPrice" 
          class="original-price"
        >
          {{ formattedOriginalPrice }}
        </div>
      </div>

      <!-- Product Actions -->
      <div class="product-actions">
        <button 
          class="btn-primary"
          @click.stop="$emit('addToCart', product)"
          :disabled="!isAvailable"
        >
          <svg 
            class="w-4 h-4 mr-2" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              stroke-linecap="round" 
              stroke-linejoin="round" 
              stroke-width="2" 
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          Add to Cart
        </button>
      </div>

      <!-- Availability Status -->
      <div class="availability" v-if="product.inventory !== undefined">
        <span 
          :class="['status-dot', { 'in-stock': isAvailable, 'low-stock': isLowStock, 'out-of-stock': !isAvailable }]"
        ></span>
        <span class="status-text">
          {{ availabilityText }}
        </span>
      </div>
    </div>

    <!-- Hover Overlay -->
    <div class="hover-overlay"></div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useCurrencyStore } from '~/stores/currencyStore'

interface Product {
  id: number | string
  name: string
  sku?: string
  category?: string
  price?: number
  prices?: {
    retail?: number
    member?: number
    wholesale?: number
    box?: number
  }
  originalPrice?: number
  image?: string
  inventory?: number
  status?: string
  isNew?: boolean
  discount?: number
}

interface Props {
  product: Product
}

const props = defineProps<Props>()

const emit = defineEmits<{
  view: [id: number | string]
  addToCart: [product: Product]
}>()

const currencyStore = useCurrencyStore()

// Computed properties
const hasBadges = computed(() => props.product.isNew || props.product.discount)
const isAvailable = computed(() => props.product.inventory === undefined || props.product.inventory > 0)
const isLowStock = computed(() => props.product.inventory !== undefined && props.product.inventory > 0 && props.product.inventory <= 10)

const currentPrice = computed(() => {
  return props.product.prices?.retail || props.product.price || 0
})

const formattedPrice = computed(() => {
  return currencyStore.formatAmount(currentPrice.value)
})

const formattedOriginalPrice = computed(() => {
  if (!props.product.originalPrice) return ''
  return currencyStore.formatAmount(props.product.originalPrice)
})

const availabilityText = computed(() => {
  if (props.product.inventory === undefined) return ''
  if (props.product.inventory === 0) return 'Out of stock'
  if (props.product.inventory <= 10) return `Only ${props.product.inventory} left`
  return 'In stock'
})
</script>

<style scoped>
/* Modern Product Card Design - Matching Landing Page Aesthetic */
.product-card {
  @apply bg-white dark:bg-gray-800 rounded-2xl overflow-hidden cursor-pointer;
  @apply shadow-md hover:shadow-2xl transition-all duration-300 ease-out;
  @apply transform hover:-translate-y-2 relative;
  @apply border border-gray-100 dark:border-gray-700;
  min-height: 320px;
  display: flex;
  flex-direction: column;
}

.product-image-container {
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
  @apply bg-gray-50 dark:bg-gray-900;
}

.product-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.product-card:hover .product-image {
  transform: scale(1.05);
}

.product-badges {
  position: absolute;
  top: 12px;
  left: 12px;
  display: flex;
  gap: 6px;
  z-index: 10;
}

.badge {
  @apply px-3 py-1 rounded-full text-xs font-semibold;
  @apply backdrop-blur-sm;
}

.badge-new {
  @apply bg-green-500/90 text-white;
}

.badge-discount {
  @apply bg-red-500/90 text-white;
}

.product-content {
  @apply p-5 flex-1 flex flex-col;
  @apply bg-white dark:bg-gray-800;
}

.product-header {
  @apply mb-3;
}

.product-name {
  @apply text-lg font-semibold text-gray-900 dark:text-white;
  @apply line-clamp-2 leading-tight;
  margin: 0 0 4px 0;
}

.product-category {
  @apply text-sm text-gray-500 dark:text-gray-400;
  margin: 0;
}

.price-section {
  @apply mb-4;
}

.current-price {
  @apply text-2xl font-bold text-primary-600 dark:text-primary-400;
  margin-bottom: 4px;
}

.original-price {
  @apply text-sm text-gray-400 line-through;
}

.product-actions {
  @apply mt-auto mb-3;
}

.btn-primary {
  @apply w-full bg-primary-600 hover:bg-primary-700 text-white;
  @apply font-medium py-3 px-4 rounded-xl;
  @apply transition-colors duration-200;
  @apply flex items-center justify-center;
  @apply focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2;
  @apply disabled:opacity-50 disabled:cursor-not-allowed;
}

.btn-primary:hover:not(:disabled) {
  @apply bg-primary-700;
  transform: translateY(-1px);
}

.availability {
  @apply flex items-center gap-2 text-xs;
}

.status-dot {
  @apply w-2 h-2 rounded-full;
}

.status-dot.in-stock {
  @apply bg-green-500;
}

.status-dot.low-stock {
  @apply bg-yellow-500;
}

.status-dot.out-of-stock {
  @apply bg-red-500;
}

.status-text {
  @apply text-gray-600 dark:text-gray-400 font-medium;
}

.hover-overlay {
  @apply absolute inset-0 bg-gradient-to-t from-black/5 to-transparent;
  @apply opacity-0 group-hover:opacity-100;
  @apply transition-opacity duration-300;
  pointer-events: none;
}

/* Responsive Design */
@media (max-width: 640px) {
  .product-card {
    min-height: 280px;
  }
  
  .product-content {
    @apply p-4;
  }
  
  .product-name {
    @apply text-base;
  }
  
  .current-price {
    @apply text-xl;
  }
}

/* Focus and Accessibility */
.product-card:focus-visible {
  @apply ring-2 ring-primary-500 ring-offset-2;
}

/* Dark Mode Enhancements */
.dark .product-card {
  @apply shadow-gray-900/30;
}

.dark .product-card:hover {
  @apply shadow-gray-900/50;
}

/* Smooth Animations */
* {
  transition-property: color, background-color, border-color, transform, box-shadow, opacity;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 200ms;
}
</style>
