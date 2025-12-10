<template>
  <div class="cart-page">
    <div class="cart-container">
      <header class="cart-header">
        <h1 class="cart-title">Shopping Cart</h1>
        <div v-if="cartItems.length > 0" class="cart-summary">
          {{ cartItems.length }} {{ cartItems.length === 1 ? 'item' : 'items' }}
        </div>
      </header>

      <!-- Empty Cart -->
      <div v-if="cartItems.length === 0" class="empty-cart">
        <div class="empty-cart-icon">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" fill="currentColor"/>
          </svg>
        </div>
        <h2 class="empty-cart-title">Your cart is empty</h2>
        <p class="empty-cart-description">Looks like you haven't added anything to your cart yet.</p>
        <BaseButton to="/home" tag="NuxtLink" size="lg">
          Continue Shopping
        </BaseButton>
      </div>

      <!-- Cart Items -->
      <div v-else class="cart-content">
        <div class="cart-items">
          <div v-for="item in cartItems" :key="item.id" class="cart-item">
            <div class="item-image">
              <img :src="item.image || '/placeholder.png'" :alt="item.name" />
            </div>
            
            <div class="item-details">
              <h3 class="item-name">{{ item.name }}</h3>
              <p class="item-category">{{ item.category || 'Product' }}</p>
              <p class="item-price">{{ formatPrice(item.price) }}</p>
            </div>

            <div class="item-quantity">
              <BaseButton 
                variant="ghost" 
                size="sm" 
                @click="updateQuantity(item.id, item.quantity - 1)"
                :disabled="item.quantity <= 1"
                class="quantity-btn"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </BaseButton>
              
              <span class="quantity-value">{{ item.quantity }}</span>
              
              <BaseButton 
                variant="ghost" 
                size="sm" 
                @click="updateQuantity(item.id, item.quantity + 1)"
                class="quantity-btn"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </BaseButton>
            </div>

            <div class="item-total">
              <p class="total-price">{{ formatPrice(item.price * item.quantity) }}</p>
              <BaseButton 
                variant="ghost" 
                size="sm" 
                @click="removeItem(item.id)"
                class="remove-btn"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6h14zM10 11v6M14 11v6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </BaseButton>
            </div>
          </div>
        </div>

        <!-- Cart Summary -->
        <div class="cart-summary-section">
          <div class="summary-card">
            <h3 class="summary-title">Order Summary</h3>
            
            <div class="summary-row">
              <span>Subtotal</span>
              <span>{{ formatPrice(subtotal) }}</span>
            </div>
            
            <div class="summary-row">
              <span>Shipping</span>
              <span>{{ shipping > 0 ? formatPrice(shipping) : 'Free' }}</span>
            </div>
            
            <div class="summary-row">
              <span>Tax</span>
              <span>{{ formatPrice(tax) }}</span>
            </div>
            
            <div class="summary-divider"></div>
            
            <div class="summary-row total">
              <span>Total</span>
              <span>{{ formatPrice(total) }}</span>
            </div>

            <div class="coupon-section">
              <p class="coupon-text">Have a coupon?</p>
              <BaseButton 
                variant="outline" 
                size="sm"
                @click="goToCoupons"
                class="coupon-btn"
              >
                Apply Coupon
              </BaseButton>
            </div>

            <div class="summary-actions">
              <BaseButton 
                variant="outline" 
                fullWidth 
                @click="continueShopping"
                class="continue-btn"
              >
                Continue Shopping
              </BaseButton>
              
              <BaseButton 
                fullWidth 
                @click="proceedToCheckout"
                class="checkout-btn"
              >
                Proceed to Checkout
              </BaseButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { navigateTo } from '#app'
import { useCart } from '~/composables/useCart'

definePageMeta({ layout: 'main' })

const { cartItems, removeFromCart, updateCartItemQuantity } = useCart()

// Mock shipping and tax calculations
const shipping = computed(() => subtotal.value > 50 ? 0 : 5.99)
const tax = computed(() => subtotal.value * 0.08) // 8% tax

const subtotal = computed(() => {
  return cartItems.value.reduce((total, item) => {
    return total + (item.price * item.quantity)
  }, 0)
})

const total = computed(() => {
  return subtotal.value + shipping.value + tax.value
})

function formatPrice(price: number) {
  return `$${price.toFixed(2)}`
}

function updateQuantity(itemId: string | number, newQuantity: number) {
  if (newQuantity <= 0) {
    removeItem(itemId)
  } else {
    updateCartItemQuantity(itemId, newQuantity)
  }
}

function removeItem(itemId: string | number) {
  removeFromCart(itemId)
}

function continueShopping() {
  navigateTo('/home')
}

function proceedToCheckout() {
  navigateTo('/checkout')
}

function goToCoupons() {
  navigateTo('/coupons')
}
</script>

<style scoped>
.cart-page {
  min-height: 100vh;
  background: #fff;
  padding: 20px;
}

.cart-container {
  max-width: 1200px;
  margin: 0 auto;
}

.cart-header {
  margin-bottom: 32px;
}

.cart-title {
  font-size: 32px;
  font-weight: 700;
  color: #000;
  margin: 0 0 8px 0;
}

.cart-summary {
  font-size: 16px;
  color: #666;
}

/* Empty Cart */
.empty-cart {
  text-align: center;
  padding: 80px 20px;
}

.empty-cart-icon {
  margin-bottom: 24px;
  color: #ccc;
  display: flex;
  justify-content: center;
  align-items: center;
}

.empty-cart-title {
  font-size: 24px;
  font-weight: 600;
  color: #000;
  margin: 0 0 8px 0;
}

.empty-cart-description {
  font-size: 16px;
  color: #666;
  margin: 0 0 32px 0;
}

/* Cart Content */
.cart-content {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 32px;
  align-items: start;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.cart-item {
  display: grid;
  grid-template-columns: 100px 1fr auto auto;
  gap: 16px;
  align-items: center;
  padding: 20px;
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  transition: all 0.2s ease;
}

.cart-item:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.item-image {
  width: 100px;
  height: 100px;
  border-radius: 8px;
  overflow: hidden;
  background: #f5f5f5;
}

.item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.item-details {
  flex: 1;
}

.item-name {
  font-size: 16px;
  font-weight: 600;
  color: #000;
  margin: 0 0 4px 0;
}

.item-category {
  font-size: 14px;
  color: #666;
  margin: 0 0 8px 0;
}

.item-price {
  font-size: 16px;
  font-weight: 600;
  color: #000;
  margin: 0;
}

.item-quantity {
  display: flex;
  align-items: center;
  gap: 8px;
}

.quantity-btn {
  padding: 8px;
  min-width: 36px;
  height: 36px;
}

.quantity-value {
  font-size: 16px;
  font-weight: 600;
  color: #000;
  min-width: 24px;
  text-align: center;
}

.item-total {
  text-align: right;
}

.total-price {
  font-size: 18px;
  font-weight: 700;
  color: #000;
  margin: 0 0 8px 0;
}

.remove-btn {
  color: #ff4444;
}

.remove-btn:hover {
  color: #cc0000;
  background: rgba(255, 68, 68, 0.1);
}

/* Summary Section */
.cart-summary-section {
  position: sticky;
  top: 20px;
}

.summary-card {
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  padding: 24px;
}

.summary-title {
  font-size: 20px;
  font-weight: 600;
  color: #000;
  margin: 0 0 20px 0;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  font-size: 16px;
}

.summary-row.total {
  font-size: 18px;
  font-weight: 700;
  color: #000;
}

.summary-divider {
  height: 1px;
  background: #e0e0e0;
  margin: 16px 0;
}

.coupon-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 16px 0;
  padding: 12px;
  background: #f8f9fa;
  border-radius: 8px;
}

.coupon-text {
  font-size: 14px;
  color: #666;
  margin: 0;
}

.coupon-btn {
  font-size: 12px;
  padding: 6px 12px;
}

.summary-actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 24px;
}

.continue-btn {
  order: 2;
}

.checkout-btn {
  order: 1;
}

/* Responsive */
@media (max-width: 968px) {
  .cart-content {
    grid-template-columns: 1fr;
  }
  
  .cart-summary-section {
    position: static;
    order: -1;
    margin-bottom: 32px;
  }
  
  .summary-actions {
    flex-direction: row;
  }
  
  .continue-btn {
    order: 1;
  }
  
  .checkout-btn {
    order: 2;
  }
}

@media (max-width: 640px) {
  .cart-page {
    padding: 16px;
  }
  
  .cart-title {
    font-size: 24px;
  }
  
  .cart-item {
    grid-template-columns: 80px 1fr;
    gap: 12px;
    padding: 16px;
  }
  
  .item-image {
    width: 80px;
    height: 80px;
  }
  
  .item-quantity,
  .item-total {
    grid-column: 2;
  }
  
  .item-total {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 12px;
  }
  
  .summary-actions {
    flex-direction: column;
  }
  
  .continue-btn {
    order: 2;
  }
  
  .checkout-btn {
    order: 1;
  }
}

/* Dark mode */
@media (prefers-color-scheme: dark) {
  .dark .cart-page {
    background: #121212;
  }
  
  .dark .cart-title,
  .dark .item-name,
  .dark .item-price,
  .dark .total-price,
  .dark .summary-title,
  .dark .summary-row.total {
    color: #fff;
  }
  
  .dark .cart-summary {
    color: #ccc;
  }
  
  .dark .item-category {
    color: #999;
  }
  
  .dark .cart-item,
  .dark .summary-card {
    background: #1e1e1e;
    border-color: #333;
  }
  
  .dark .cart-item:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  }
  
  .dark .summary-divider {
    background: #333;
  }
  
  .dark .quantity-value {
    color: #fff;
  }
}
</style>
