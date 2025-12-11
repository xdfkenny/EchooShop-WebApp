import { ref, computed } from 'vue'
import { apiService } from '~/services/apiService'
import { useAuthStore } from '~/stores/authStore'
import type { Product, Order, CreateOrderDto, OrderItemDto } from '~/types/api'

// Cart item interface
interface CartItem extends OrderItemDto {
  product: Product
  addedAt: Date
}

// Cart state management
const cartItems = ref<CartItem[]>([])
const isLoading = ref(false)
const error = ref<string | null>(null)

// Computed properties
const cartItemsCount = computed(() => 
  cartItems.value.reduce((total, item) => total + item.quantity, 0)
)

const cartSubtotal = computed(() => 
  cartItems.value.reduce((total, item) => total + (item.unitPrice * item.quantity), 0)
)

const cartTotal = computed(() => {
  // Calculate tax (mock implementation - would use actual tax rates from server)
  const taxRate = 0.08 // 8% tax
  const subtotal = cartSubtotal.value
  const tax = subtotal * taxRate
  return subtotal + tax
})

// Main cart function
export function useCart() {
  const authStore = useAuthStore()
  
  // Load cart from localStorage
  function loadCart() {
    try {
      const storedCart = localStorage.getItem('guest_cart')
      if (storedCart) {
        const cartData = JSON.parse(storedCart)
        cartItems.value = cartData.map((item: any) => ({
          ...item,
          addedAt: new Date(item.addedAt)
        }))
      }
    } catch (err) {
      console.error('Failed to load cart from storage:', err)
      cartItems.value = []
    }
  }
  
  // Save cart to localStorage
  function saveCartToStorage() {
    try {
      localStorage.setItem('guest_cart', JSON.stringify(cartItems.value))
    } catch (err) {
      console.error('Failed to save cart to storage:', err)
    }
  }
  
  // Check if product is in cart
  function isInCart(productId: string): boolean {
    return cartItems.value.some(item => item.productId === productId)
  }
  
  // Get cart item by product ID
  function getCartItem(productId: string): CartItem | undefined {
    return cartItems.value.find(item => item.productId === productId)
  }
  
  // Add product to cart
  async function addToCart(product: Product, quantity = 1, priceType: 'retail' | 'wholesale' | 'box' | 'member' = 'retail') {
    error.value = null
    
    try {
      const existingItem = cartItems.value.find(item => item.productId === product.id)
      
      if (existingItem) {
        // Update quantity if item already exists
        const newQuantity = existingItem.quantity + quantity
        existingItem.quantity = newQuantity
      } else {
        // Add new item
        const cartItem: CartItem = {
          productId: product.id,
          quantity,
          unitPrice: product.prices[priceType],
          discount: 0,
          product,
          addedAt: new Date()
        }
        
        cartItems.value.push(cartItem)
      }
      
      // Save to localStorage
      saveCartToStorage()
      
    } catch (err: any) {
      error.value = err.message || 'Failed to add item to cart'
      throw err
    }
  }
  
  // Remove item from cart
  async function removeFromCart(productId: string) {
    error.value = null
    
    try {
      const index = cartItems.value.findIndex(item => item.productId === productId)
      if (index !== -1) {
        cartItems.value.splice(index, 1)
        saveCartToStorage()
      }
    } catch (err: any) {
      error.value = err.message || 'Failed to remove item from cart'
      throw err
    }
  }
  
  // Update cart item quantity
  async function updateItemQuantity(productId: string, quantity: number) {
    if (quantity <= 0) {
      return removeFromCart(productId)
    }
    
    error.value = null
    
    try {
      const item = cartItems.value.find(item => item.productId === productId)
      if (item) {
        item.quantity = quantity
        saveCartToStorage()
      }
    } catch (err: any) {
      error.value = err.message || 'Failed to update item quantity'
      throw err
    }
  }
  
  // Clear entire cart
  async function clearCart() {
    error.value = null
    
    try {
      cartItems.value = []
      localStorage.removeItem('guest_cart')
    } catch (err: any) {
      error.value = err.message || 'Failed to clear cart'
      throw err
    }
  }
  
  // Convert cart to order
  async function createOrderFromCart(orderData: Partial<CreateOrderDto> = {}) {
    if (cartItems.value.length === 0) {
      throw new Error('Cart is empty')
    }
    
    if (!authStore.isAuthenticated) {
      throw new Error('User must be authenticated to create an order')
    }
    
    isLoading.value = true
    error.value = null
    
    try {
      // Get customer ID from user (this would need to be implemented in auth store)
      const customerId = authStore.currentUser?.id
      if (!customerId) {
        throw new Error('Customer ID not found')
      }
      
      const createOrderData: CreateOrderDto = {
        customerId,
        items: cartItems.value.map(item => ({
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          discount: item.discount
        })),
        ...orderData
      }
      
      const order = await apiService.createOrder(createOrderData)
      
      // Clear cart after successful order creation
      await clearCart()
      
      return order
    } catch (err: any) {
      error.value = err.message || 'Failed to create order'
      throw err
    } finally {
      isLoading.value = false
    }
  }
  
  // Get cart summary for checkout
  function getCartSummary() {
    return {
      itemsCount: cartItems.value.length,
      totalItems: cartItemsCount.value,
      subtotal: cartSubtotal.value,
      tax: cartSubtotal.value * 0.08, // 8% tax
      total: cartTotal.value,
      items: cartItems.value.map(item => ({
        productId: item.productId,
        name: item.product.name,
        sku: item.product.sku,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        totalPrice: item.unitPrice * item.quantity,
        image: item.product.images[0] || '/placeholder.png'
      }))
    }
  }
  
  // Clear error
  function clearError() {
    error.value = null
  }
  
  // Reset cart
  function resetCart() {
    cartItems.value = []
    error.value = null
    isLoading.value = false
    localStorage.removeItem('guest_cart')
  }
  
  // Merge guest cart with user cart after login (placeholder)
  async function mergeGuestCart() {
    // For now, just load the cart
    // In the future, this would sync with server
    loadCart()
  }
  
  return {
    // State
    cartItems: computed(() => cartItems.value),
    cartItemsCount,
    cartSubtotal,
    cartTotal,
    isLoading: computed(() => isLoading.value),
    error: computed(() => error.value),
    
    // Actions
    loadCart,
    addToCart,
    removeFromCart,
    updateItemQuantity,
    clearCart,
    createOrderFromCart,
    mergeGuestCart,
    getCartSummary,
    isInCart,
    getCartItem,
    clearError,
    resetCart
  }
}

// Export cart utility functions
export function formatCartItemPrice(item: CartItem, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency
  }).format(item.unitPrice)
}

export function formatCartTotal(total: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency
  }).format(total)
}
