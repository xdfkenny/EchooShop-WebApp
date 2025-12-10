<template>
  <div class="product-detail">
    <v-container fluid>
      <!-- Back button -->
      <v-btn
        variant="text"
        prepend-icon="mdi-arrow-left"
        @click="$router.go(-1)"
        class="mb-4"
      >
        Back
      </v-btn>

      <!-- Loading state -->
      <div v-if="loading" class="text-center py-8">
        <v-progress-circular indeterminate size="48" />
        <p class="mt-4">Loading product...</p>
      </div>

      <!-- Product content -->
      <div v-else-if="product" class="product-content">
        <v-row>
          <!-- Product images -->
          <v-col cols="12" md="6">
            <v-card elevation="0">
              <v-img
                :src="currentImage || '/placeholder.png'"
                :alt="product.name"
                height="400"
                cover
                class="rounded-lg"
              />
              
              <!-- Image thumbnails -->
              <div v-if="product.images?.length > 1" class="mt-4">
                <v-row>
                  <v-col
                    v-for="(image, index) in product.images"
                    :key="index"
                    cols="auto"
                  >
                    <v-img
                      :src="image"
                      :alt="`${product.name} ${index + 1}`"
                      width="80"
                      height="80"
                      cover
                      rounded
                      :class="{ 'border-2 border-primary': currentImage === image }"
                      @click="currentImage = image"
                      class="cursor-pointer"
                    />
                  </v-col>
                </v-row>
              </div>
            </v-card>
          </v-col>

          <!-- Product info -->
          <v-col cols="12" md="6">
            <v-card elevation="0">
              <v-card-text>
                <!-- Product name and badge -->
                <div class="d-flex align-center gap-2 mb-3">
                  <h1 class="text-h4 font-weight-bold">{{ product.name }}</h1>
                  <v-chip
                    v-if="product.isNew"
                    color="success"
                    size="small"
                  >
                    New
                  </v-chip>
                </div>

                <!-- SKU and Category -->
                <div class="mb-4">
                  <p class="text-body-2 text-medium-emphasis mb-1">
                    SKU: {{ product.sku }}
                  </p>
                  <v-chip
                    v-if="product.category"
                    color="primary"
                    variant="outlined"
                    size="small"
                  >
                    {{ product.category }}
                  </v-chip>
                </div>

                <!-- Description -->
                <p v-if="product.description" class="text-body-1 mb-4">
                  {{ product.description }}
                </p>

                <!-- Price section -->
                <div class="price-section mb-6">
                  <div class="d-flex align-center gap-3 mb-2">
                    <span class="text-h4 font-weight-bold text-primary">
                      {{ formatCurrency(product.prices?.retail) }}
                    </span>
                    <span
                      v-if="product.originalPrice"
                      class="text-h6 text-decoration-line-through text-medium-emphasis"
                    >
                      {{ formatCurrency(product.originalPrice) }}
                    </span>
                  </div>
                  
                  <!-- Discount badge -->
                  <v-chip
                    v-if="product.discount"
                    color="error"
                    size="small"
                  >
                    {{ product.discount }}% OFF
                  </v-chip>
                </div>

                <!-- Stock status -->
                <div class="stock-status mb-6">
                  <v-chip
                    :color="getStockColor(product.inventory?.available)"
                    variant="flat"
                  >
                    <v-icon start :icon="getStockIcon(product.inventory?.available)" />
                    {{ getStockText(product.inventory?.available) }}
                  </v-chip>
                  <p class="text-caption text-medium-emphasis mt-1">
                    {{ product.inventory?.available || 0 }} units available
                  </p>
                </div>

                <!-- Quantity selector -->
                <div class="quantity-section mb-6">
                  <label class="text-body-2 font-weight-medium mb-2 d-block">
                    Quantity
                  </label>
                  <div class="d-flex align-center gap-3">
                    <v-btn
                      icon="mdi-minus"
                      variant="outlined"
                      size="small"
                      @click="quantity > 1 && quantity--"
                      :disabled="quantity <= 1"
                    />
                    <v-text-field
                      v-model.number="quantity"
                      type="number"
                      min="1"
                      :max="product.inventory?.available || 1"
                      variant="outlined"
                      density="compact"
                      style="width: 80px"
                      class="text-center"
                    />
                    <v-btn
                      icon="mdi-plus"
                      variant="outlined"
                      size="small"
                      @click="quantity < (product.inventory?.available || 1) && quantity++"
                      :disabled="quantity >= (product.inventory?.available || 1)"
                    />
                  </div>
                </div>

                <!-- Add to cart button -->
                <v-btn
                  color="primary"
                  size="large"
                  block
                  :loading="addingToCart"
                  :disabled="!canAddToCart"
                  @click="addToCart"
                  class="mb-4"
                >
                  <v-icon start icon="mdi-cart-plus" />
                  Add to Cart
                </v-btn>

                <!-- Product details -->
                <v-divider class="my-6" />
                
                <div class="product-details">
                  <h3 class="text-h6 font-weight-bold mb-3">Product Details</h3>
                  
                  <v-row>
                    <v-col cols="6">
                      <p class="text-body-2">
                        <span class="font-weight-medium">Barcode:</span>
                        {{ product.barcode || 'N/A' }}
                      </p>
                      <p class="text-body-2">
                        <span class="font-weight-medium">Location:</span>
                        {{ product.inventory?.location || 'N/A' }}
                      </p>
                    </v-col>
                    <v-col cols="6">
                      <p class="text-body-2">
                        <span class="font-weight-medium">Weight:</span>
                        {{ product.weight || 'N/A' }}
                      </p>
                      <p class="text-body-2">
                        <span class="font-weight-medium">Dimensions:</span>
                        {{ formatDimensions(product.dimensions) }}
                      </p>
                    </v-col>
                  </v-row>
                </div>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </div>

      <!-- Error state -->
      <div v-else class="text-center py-8">
        <v-icon size="64" color="error">mdi-alert-circle</v-icon>
        <h2 class="text-h5 mt-4">Product Not Found</h2>
        <p class="text-body-1 text-medium-emphasis mb-4">
          The product you're looking for doesn't exist or has been removed.
        </p>
        <v-btn color="primary" @click="$router.push('/')">
          Return to Home
        </v-btn>
      </div>
    </v-container>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useCurrencyStore } from '~/stores/currencyStore'
import { useCart } from '~/composables/useCart'

// Route params
const route = useRoute()
const productId = route.params.id as string

// Stores
const currencyStore = useCurrencyStore()
const cart = useCart()

// State
const loading = ref(true)
const product = ref<any>(null)
const currentImage = ref('')
const quantity = ref(1)
const addingToCart = ref(false)

// Computed
const canAddToCart = computed(() => {
  return product.value && 
         product.value.inventory?.available > 0 && 
         quantity.value > 0 && 
         quantity.value <= (product.value.inventory?.available || 1)
})

// Methods
const loadProduct = async () => {
  try {
    loading.value = true
    
    // Try to load from API first
    const response = await $fetch(`/api/products/${productId}`)
    product.value = response
    
    // Set current image
    if (product.value.images?.length > 0) {
      currentImage.value = product.value.images[0]
    }
  } catch (error) {
    console.error('Failed to load product:', error)
    
    // Fallback to mock data for demo
    const mockProducts = [
      {
        id: '1',
        name: '绿茶瓶装',
        sku: 'GT-001',
        category: '饮料',
        description: 'Premium green tea in a convenient bottle. Fresh and refreshing taste perfect for any time of day.',
        barcode: '1234567890123',
        price: 8.5,
        originalPrice: 10.0,
        discount: 15,
        prices: { retail: 8.5, wholesale: 7.0, box: 80, member: 7.5 },
        inventory: { available: 120, quantity: 150, location: 'A1-B2' },
        images: ['/placeholder.png'],
        weight: '500ml',
        dimensions: { width: 7, height: 20, depth: 7 },
        isNew: true
      },
      {
        id: '2',
        name: '纯牛奶',
        sku: 'MILK-02',
        category: '乳制品',
        description: 'Pure and fresh milk from local farms. Rich in calcium and essential nutrients.',
        barcode: '2345678901234',
        price: 5.0,
        prices: { retail: 5.0, wholesale: 4.2, box: 48, member: 4.5 },
        inventory: { available: 40, quantity: 50, location: 'B2-C3' },
        images: ['/placeholder.png'],
        weight: '1L',
        dimensions: { width: 8, height: 25, depth: 8 },
        isNew: false
      },
      {
        id: '3',
        name: '蛋糕切片',
        sku: 'CK-003',
        category: '糕点',
        description: 'Delicious cake slice made with premium ingredients. Perfect for celebrations or daily treats.',
        barcode: '3456789012345',
        price: 15.0,
        discount: 10,
        prices: { retail: 15.0, wholesale: 12.0, box: 150, member: 13.5 },
        inventory: { available: 25, quantity: 30, location: 'C3-D4' },
        images: ['/placeholder.png'],
        weight: '200g',
        dimensions: { width: 15, height: 8, depth: 15 },
        isNew: false
      },
      {
        id: '4',
        name: '即食面',
        sku: 'NOOD-04',
        category: '方便食品',
        description: 'Quick and delicious instant noodles. Perfect for a satisfying meal in minutes.',
        barcode: '4567890123456',
        price: 3.5,
        prices: { retail: 3.5, wholesale: 3.0, box: 30, member: 3.2 },
        inventory: { available: 300, quantity: 500, location: 'D4-E5' },
        images: ['/placeholder.png'],
        weight: '100g',
        dimensions: { width: 12, height: 15, depth: 8 },
        isNew: false
      }
    ]
    
    product.value = mockProducts.find(p => p.id === productId) || null
    
    if (product.value?.images?.length > 0) {
      currentImage.value = product.value.images[0]
    }
  } finally {
    loading.value = false
  }
}

const addToCart = async () => {
  if (!canAddToCart.value) return
  
  addingToCart.value = true
  
  try {
    if (cart && typeof cart.addToCart === 'function') {
      await cart.addToCart({
        id: product.value.id,
        name: product.value.name,
        price: product.value.prices?.retail || product.value.price,
        quantity: quantity.value,
        image: currentImage.value
      } as any)
      
      // Show success message (you could use a snackbar here)
      console.log(`Added ${quantity.value} x ${product.value.name} to cart`)
    }
  } catch (error) {
    console.error('Failed to add to cart:', error)
  } finally {
    addingToCart.value = false
  }
}

const formatCurrency = (amount: number | undefined) => {
  if (amount == null) return '-'
  return currencyStore.formatAmount(amount)
}

const formatDimensions = (dimensions: any) => {
  if (!dimensions || !dimensions.width || !dimensions.height) return 'N/A'
  return `${dimensions.width}W × ${dimensions.height}H × ${dimensions.depth || 0}D cm`
}

const getStockColor = (available: number | undefined) => {
  if (!available) return 'error'
  if (available <= 10) return 'warning'
  return 'success'
}

const getStockIcon = (available: number | undefined) => {
  if (!available) return 'mdi-alert-circle'
  if (available <= 10) return 'mdi-alert'
  return 'mdi-check-circle'
}

const getStockText = (available: number | undefined) => {
  if (!available) return 'Out of Stock'
  if (available <= 10) return 'Low Stock'
  return 'In Stock'
}

// Lifecycle
onMounted(() => {
  loadProduct()
})
</script>

<style scoped>
.product-detail {
  min-height: 100vh;
  background: #fafafa;
}

.cursor-pointer {
  cursor: pointer;
}

.price-section {
  border-bottom: 1px solid #e0e0e0;
  padding-bottom: 16px;
}

.stock-status {
  border-bottom: 1px solid #e0e0e0;
  padding-bottom: 16px;
}

.quantity-section {
  border-bottom: 1px solid #e0e0e0;
  padding-bottom: 16px;
}

.product-details {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 16px;
}

:deep(.v-text-field input) {
  text-align: center;
}
</style>
