<template>
  <div class="checkout-page">
    <div class="checkout-container">
      <header class="checkout-header">
        <h1 class="checkout-title">Checkout</h1>
        
        <!-- Progress Steps -->
        <div class="progress-steps">
          <div 
            v-for="(step, index) in steps" 
            :key="step.id"
            :class="['progress-step', { active: currentStep === index, completed: currentStep > index }]"
          >
            <div class="step-number">{{ index + 1 }}</div>
            <div class="step-label">{{ step.label }}</div>
          </div>
        </div>
      </header>

      <div class="checkout-content">
        <!-- Authentication Check -->
        <div v-if="!isAuthenticated" class="auth-required">
          <div class="auth-card">
            <h2>Sign In Required</h2>
            <p>Please sign in to continue with checkout</p>
            <div class="auth-actions">
              <BaseButton @click="showLoginModal = true">
                Sign In
              </BaseButton>
              <BaseButton variant="outline" @click="showRegisterModal = true">
                Create Account
              </BaseButton>
            </div>
          </div>
        </div>

        <!-- Step 1: Shipping Information -->
        <div v-else-if="currentStep === 0" class="checkout-step">
          <h2 class="step-title">Shipping Information</h2>
          
          <form @submit.prevent="nextStep" class="shipping-form">
            <div class="form-row">
              <div class="form-group">
                <label for="firstName">First Name *</label>
                <input 
                  id="firstName"
                  v-model="shippingInfo.firstName" 
                  type="text" 
                  required
                  class="form-input"
                  :class="{ 'error': errors.firstName }"
                />
                <span v-if="errors.firstName" class="error-message">{{ errors.firstName }}</span>
              </div>
              <div class="form-group">
                <label for="lastName">Last Name *</label>
                <input 
                  id="lastName"
                  v-model="shippingInfo.lastName" 
                  type="text" 
                  required
                  class="form-input"
                  :class="{ 'error': errors.lastName }"
                />
                <span v-if="errors.lastName" class="error-message">{{ errors.lastName }}</span>
              </div>
            </div>

            <div class="form-group">
              <label for="email">Email Address *</label>
              <input 
                id="email"
                v-model="shippingInfo.email" 
                type="email" 
                required
                class="form-input"
                :class="{ 'error': errors.email }"
              />
              <span v-if="errors.email" class="error-message">{{ errors.email }}</span>
            </div>

            <div class="form-group">
              <label for="phone">Phone Number *</label>
              <input 
                id="phone"
                v-model="shippingInfo.phone" 
                type="tel" 
                required
                class="form-input"
                :class="{ 'error': errors.phone }"
                placeholder="+1 (555) 123-4567"
              />
              <span v-if="errors.phone" class="error-message">{{ errors.phone }}</span>
            </div>

            <div class="form-group">
              <label for="address">Street Address *</label>
              <input 
                id="address"
                v-model="shippingInfo.address" 
                type="text" 
                required
                class="form-input"
                :class="{ 'error': errors.address }"
              />
              <span v-if="errors.address" class="error-message">{{ errors.address }}</span>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="city">City *</label>
                <input 
                  id="city"
                  v-model="shippingInfo.city" 
                  type="text" 
                  required
                  class="form-input"
                  :class="{ 'error': errors.city }"
                />
                <span v-if="errors.city" class="error-message">{{ errors.city }}</span>
              </div>
              <div class="form-group">
                <label for="state">State/Province *</label>
                <input 
                  id="state"
                  v-model="shippingInfo.state" 
                  type="text" 
                  required
                  class="form-input"
                  :class="{ 'error': errors.state }"
                />
                <span v-if="errors.state" class="error-message">{{ errors.state }}</span>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="zipCode">ZIP/Postal Code *</label>
                <input 
                  id="zipCode"
                  v-model="shippingInfo.zipCode" 
                  type="text" 
                  required
                  class="form-input"
                  :class="{ 'error': errors.zipCode }"
                  placeholder="12345"
                />
                <span v-if="errors.zipCode" class="error-message">{{ errors.zipCode }}</span>
              </div>
              <div class="form-group">
                <label for="country">Country *</label>
                <select 
                  id="country"
                  v-model="shippingInfo.country" 
                  required
                  class="form-select"
                  :class="{ 'error': errors.country }"
                >
                  <option value="">Select Country</option>
                  <option value="US">United States</option>
                  <option value="CA">Canada</option>
                  <option value="UK">United Kingdom</option>
                  <option value="AU">Australia</option>
                </select>
                <span v-if="errors.country" class="error-message">{{ errors.country }}</span>
              </div>
            </div>

            <div class="form-group">
              <label class="checkbox-label">
                <input 
                  type="checkbox" 
                  v-model="shippingInfo.saveAddress"
                  class="checkbox"
                />
                Save this address for future orders
              </label>
            </div>

            <div class="step-actions">
              <BaseButton variant="outline" @click="$router.push('/cart')">
                Back to Cart
              </BaseButton>
              <BaseButton type="submit" :loading="isProcessing">
                Continue to Payment
              </BaseButton>
            </div>
          </form>
        </div>

        <!-- Step 2: Payment Information -->
        <div v-else-if="currentStep === 1" class="checkout-step">
          <h2 class="step-title">Payment Information</h2>
          
          <form @submit.prevent="validateAndNextStep" class="payment-form">
            <div class="payment-methods">
              <div class="payment-method">
                <label class="radio-label">
                  <input 
                    type="radio" 
                    value="card" 
                    v-model="paymentInfo.method"
                    class="radio"
                  />
                  <span class="radio-text">Credit/Debit Card</span>
                  <div class="card-icons">
                    <svg width="32" height="20" viewBox="0 0 32 20" fill="none">
                      <rect width="32" height="20" rx="2" fill="#1A1F71"/>
                      <text x="16" y="14" text-anchor="middle" fill="white" font-size="8" font-weight="bold">VISA</text>
                    </svg>
                    <svg width="32" height="20" viewBox="0 0 32 20" fill="none">
                      <rect width="32" height="20" rx="2" fill="#EB001B"/>
                      <text x="16" y="14" text-anchor="middle" fill="white" font-size="6" font-weight="bold">MC</text>
                    </svg>
                  </div>
                </label>
              </div>
              
              <div class="payment-method">
                <label class="radio-label">
                  <input 
                    type="radio" 
                    value="paypal" 
                    v-model="paymentInfo.method"
                    class="radio"
                  />
                  <span class="radio-text">PayPal</span>
                </label>
              </div>
              
              <div class="payment-method">
                <label class="radio-label">
                  <input 
                    type="radio" 
                    value="apple" 
                    v-model="paymentInfo.method"
                    class="radio"
                  />
                  <span class="radio-text">Apple Pay</span>
                </label>
              </div>
            </div>

            <!-- Card Details -->
            <div v-if="paymentInfo.method === 'card'" class="card-details">
              <div class="form-group">
                <label for="cardNumber">Card Number *</label>
                <input 
                  id="cardNumber"
                  v-model="paymentInfo.cardNumber" 
                  type="text" 
                  placeholder="1234 5678 9012 3456"
                  maxlength="19"
                  required
                  class="form-input"
                  :class="{ 'error': errors.cardNumber }"
                  @input="formatCardNumber"
                />
                <span v-if="errors.cardNumber" class="error-message">{{ errors.cardNumber }}</span>
              </div>

              <div class="form-group">
                <label for="cardName">Name on Card *</label>
                <input 
                  id="cardName"
                  v-model="paymentInfo.cardName" 
                  type="text" 
                  required
                  class="form-input"
                  :class="{ 'error': errors.cardName }"
                />
                <span v-if="errors.cardName" class="error-message">{{ errors.cardName }}</span>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label for="expiry">Expiry Date *</label>
                  <input 
                    id="expiry"
                    v-model="paymentInfo.expiry" 
                    type="text" 
                    placeholder="MM/YY"
                    maxlength="5"
                    required
                    class="form-input"
                    :class="{ 'error': errors.expiry }"
                    @input="formatExpiry"
                  />
                  <span v-if="errors.expiry" class="error-message">{{ errors.expiry }}</span>
                </div>
                <div class="form-group">
                  <label for="cvv">CVV *</label>
                  <input 
                    id="cvv"
                    v-model="paymentInfo.cvv" 
                    type="text" 
                    placeholder="123"
                    maxlength="4"
                    required
                    class="form-input"
                    :class="{ 'error': errors.cvv }"
                    @input="formatCVV"
                  />
                  <span v-if="errors.cvv" class="error-message">{{ errors.cvv }}</span>
                </div>
              </div>

              <div class="form-group">
                <label class="checkbox-label">
                  <input 
                    type="checkbox" 
                    v-model="paymentInfo.saveCard"
                    class="checkbox"
                  />
                  Save this card for future purchases
                </label>
              </div>
            </div>

            <!-- Billing Address -->
            <div class="billing-section">
              <h3>Billing Address</h3>
              <label class="checkbox-label">
                <input 
                  type="checkbox" 
                  v-model="paymentInfo.sameAsShipping"
                  class="checkbox"
                />
                Same as shipping address
              </label>
            </div>

            <div class="step-actions">
              <BaseButton variant="outline" @click="previousStep">
                Back
              </BaseButton>
              <BaseButton type="submit" :loading="isProcessing">
                Review Order
              </BaseButton>
            </div>
          </form>
        </div>

        <!-- Step 3: Order Review -->
        <div v-else-if="currentStep === 2" class="checkout-step">
          <h2 class="step-title">Order Review</h2>
          
          <div class="review-content">
            <!-- Order Items -->
            <div class="review-section">
              <h3>Order Items</h3>
              <div class="review-items">
                <div v-for="item in cartItems" :key="item.id" class="review-item">
                  <img :src="item.image || '/placeholder.png'" :alt="item.name" class="item-image" />
                  <div class="item-details">
                    <h4>{{ item.name }}</h4>
                    <p>Quantity: {{ item.quantity }}</p>
                  </div>
                  <div class="item-price">{{ formatPrice(item.price * item.quantity) }}</div>
                </div>
              </div>
            </div>

            <!-- Shipping Address -->
            <div class="review-section">
              <h3>Shipping Address</h3>
              <div class="address-display">
                <p>{{ shippingInfo.firstName }} {{ shippingInfo.lastName }}</p>
                <p>{{ shippingInfo.address }}</p>
                <p>{{ shippingInfo.city }}, {{ shippingInfo.state }} {{ shippingInfo.zipCode }}</p>
                <p>{{ shippingInfo.country }}</p>
                <p>{{ shippingInfo.email }}</p>
                <p>{{ shippingInfo.phone }}</p>
              </div>
            </div>

            <!-- Payment Method -->
            <div class="review-section">
              <h3>Payment Method</h3>
              <div class="payment-display">
                <p v-if="paymentInfo.method === 'card'">
                  Card ending in {{ paymentInfo.cardNumber?.slice(-4) || '****' }}
                </p>
                <p v-else-if="paymentInfo.method === 'paypal'">
                  PayPal
                </p>
                <p v-else-if="paymentInfo.method === 'apple'">
                  Apple Pay
                </p>
              </div>
            </div>

            <!-- Order Summary -->
            <div class="review-section order-summary">
              <h3>Order Summary</h3>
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
            </div>
          </div>

          <div class="step-actions">
            <BaseButton variant="outline" @click="previousStep">
              Back
            </BaseButton>
            <BaseButton @click="placeOrder" :loading="isProcessing">
              Place Order
            </BaseButton>
          </div>
        </div>

        <!-- Order Confirmation -->
        <div v-else-if="currentStep === 3" class="order-confirmation">
          <div class="confirmation-content">
            <div class="success-icon">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="#10b981" stroke-width="2"/>
                <path d="M8 12l2 2 4-4" stroke="#10b981" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <h2>Order Confirmed!</h2>
            <p>Thank you for your purchase. Your order has been successfully placed.</p>
            <div class="order-number">
              <strong>Order Number:</strong> #{{ orderNumber }}
            </div>
            <p class="confirmation-email">
              A confirmation email has been sent to {{ shippingInfo.email }}
            </p>
            
            <div class="confirmation-actions">
              <BaseButton @click="continueShopping">
                Continue Shopping
              </BaseButton>
              <BaseButton variant="outline" @click="viewOrderDetails">
                View Order Details
              </BaseButton>
            </div>
          </div>
        </div>
      </div>

      <!-- Order Summary Sidebar -->
      <aside v-if="currentStep < 3 && isAuthenticated" class="order-summary-sidebar">
        <h3>Order Summary</h3>
        <div class="summary-row">
          <span>Subtotal ({{ cartItems.length }} items)</span>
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
      </aside>
    </div>

    <!-- Login Modal -->
    <div v-if="showLoginModal" class="modal-overlay" @click="showLoginModal = false">
      <div class="modal-content" @click.stop>
        <h3>Sign In</h3>
        <form @submit.prevent="handleLogin">
          <div class="form-group">
            <label>Email</label>
            <input v-model="loginForm.email" type="email" required class="form-input" />
          </div>
          <div class="form-group">
            <label>Password</label>
            <input v-model="loginForm.password" type="password" required class="form-input" />
          </div>
          <div class="modal-actions">
            <BaseButton type="submit" :loading="isProcessing">Sign In</BaseButton>
            <BaseButton variant="outline" @click="showLoginModal = false">Cancel</BaseButton>
          </div>
        </form>
      </div>
    </div>

    <!-- Register Modal -->
    <div v-if="showRegisterModal" class="modal-overlay" @click="showRegisterModal = false">
      <div class="modal-content" @click.stop>
        <h3>Create Account</h3>
        <form @submit.prevent="handleRegister">
          <div class="form-row">
            <div class="form-group">
              <label>First Name</label>
              <input v-model="registerForm.firstName" type="text" required class="form-input" />
            </div>
            <div class="form-group">
              <label>Last Name</label>
              <input v-model="registerForm.lastName" type="text" required class="form-input" />
            </div>
          </div>
          <div class="form-group">
            <label>Email</label>
            <input v-model="registerForm.email" type="email" required class="form-input" />
          </div>
          <div class="form-group">
            <label>Password</label>
            <input v-model="registerForm.password" type="password" required class="form-input" />
          </div>
          <div class="modal-actions">
            <BaseButton type="submit" :loading="isProcessing">Create Account</BaseButton>
            <BaseButton variant="outline" @click="showRegisterModal = false">Cancel</BaseButton>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { navigateTo } from '#app'
import { useCart } from '~/composables/useCart'
import { useUser } from '~/composables/useUser'

definePageMeta({
  layout: 'main'
})

const { cartItems, clearCart } = useCart()
const { isAuthenticated, user, login, register } = useUser()

// Steps configuration
const steps = [
  { id: 'shipping', label: 'Shipping' },
  { id: 'payment', label: 'Payment' },
  { id: 'review', label: 'Review' },
  { id: 'confirmation', label: 'Complete' }
]

const currentStep = ref(0)
const isProcessing = ref(false)
const orderNumber = ref('')
const showLoginModal = ref(false)
const showRegisterModal = ref(false)

// Form validation errors
const errors = ref<Record<string, string>>({})

// Login/Register forms
const loginForm = ref({
  email: '',
  password: ''
})

const registerForm = ref({
  firstName: '',
  lastName: '',
  email: '',
  password: ''
})

// Form data
const shippingInfo = ref({
  firstName: user.value?.firstName || '',
  lastName: user.value?.lastName || '',
  email: user.value?.email || '',
  phone: '',
  address: '',
  city: '',
  state: '',
  zipCode: '',
  country: '',
  saveAddress: false
})

const paymentInfo = ref({
  method: 'card',
  cardNumber: '',
  cardName: '',
  expiry: '',
  cvv: '',
  saveCard: false,
  sameAsShipping: true
})

// Computed properties
const subtotal = computed(() => {
  return cartItems.value.reduce((total, item) => total + (item.price * item.quantity), 0)
})

const shipping = computed(() => subtotal.value > 50 ? 0 : 5.99)
const tax = computed(() => subtotal.value * 0.08)
const total = computed(() => subtotal.value + shipping.value + tax.value)

// Methods
function formatPrice(price: number) {
  return `$${price.toFixed(2)}`
}

// Validation functions
function validateShippingInfo(): boolean {
  errors.value = {}
  
  if (!shippingInfo.value.firstName.trim()) {
    errors.value.firstName = 'First name is required'
  }
  
  if (!shippingInfo.value.lastName.trim()) {
    errors.value.lastName = 'Last name is required'
  }
  
  if (!shippingInfo.value.email.trim()) {
    errors.value.email = 'Email is required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shippingInfo.value.email)) {
    errors.value.email = 'Please enter a valid email'
  }
  
  if (!shippingInfo.value.phone.trim()) {
    errors.value.phone = 'Phone number is required'
  } else if (!/^[\d\s\-\+\(\)]+$/.test(shippingInfo.value.phone)) {
    errors.value.phone = 'Please enter a valid phone number'
  }
  
  if (!shippingInfo.value.address.trim()) {
    errors.value.address = 'Address is required'
  }
  
  if (!shippingInfo.value.city.trim()) {
    errors.value.city = 'City is required'
  }
  
  if (!shippingInfo.value.state.trim()) {
    errors.value.state = 'State is required'
  }
  
  if (!shippingInfo.value.zipCode.trim()) {
    errors.value.zipCode = 'ZIP code is required'
  } else if (!/^\d{5}(-\d{4})?$/.test(shippingInfo.value.zipCode)) {
    errors.value.zipCode = 'Please enter a valid ZIP code'
  }
  
  if (!shippingInfo.value.country) {
    errors.value.country = 'Country is required'
  }
  
  return Object.keys(errors.value).length === 0
}

function validatePaymentInfo(): boolean {
  errors.value = {}
  
  if (paymentInfo.value.method === 'card') {
    if (!paymentInfo.value.cardNumber.trim()) {
      errors.value.cardNumber = 'Card number is required'
    } else if (!/^\d{4}\s\d{4}\s\d{4}\s\d{4}$/.test(paymentInfo.value.cardNumber)) {
      errors.value.cardNumber = 'Please enter a valid card number'
    }
    
    if (!paymentInfo.value.cardName.trim()) {
      errors.value.cardName = 'Name on card is required'
    }
    
    if (!paymentInfo.value.expiry.trim()) {
      errors.value.expiry = 'Expiry date is required'
    } else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(paymentInfo.value.expiry)) {
      errors.value.expiry = 'Please enter a valid expiry date (MM/YY)'
    }
    
    if (!paymentInfo.value.cvv.trim()) {
      errors.value.cvv = 'CVV is required'
    } else if (!/^\d{3,4}$/.test(paymentInfo.value.cvv)) {
      errors.value.cvv = 'Please enter a valid CVV'
    }
  }
  
  return Object.keys(errors.value).length === 0
}

// Payment formatting functions
function formatCardNumber(event: Event) {
  const input = event.target as HTMLInputElement
  let value = input.value.replace(/\s/g, '')
  let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value
  paymentInfo.value.cardNumber = formattedValue
}

function formatExpiry(event: Event) {
  const input = event.target as HTMLInputElement
  let value = input.value.replace(/\D/g, '')
  if (value.length >= 2) {
    value = value.slice(0, 2) + '/' + value.slice(2, 4)
  }
  paymentInfo.value.expiry = value
}

function formatCVV(event: Event) {
  const input = event.target as HTMLInputElement
  paymentInfo.value.cvv = input.value.replace(/\D/g, '')
}

async function handleLogin() {
  isProcessing.value = true
  try {
    await login(loginForm.value.email, loginForm.value.password, true)
    showLoginModal.value = false
    // Pre-fill shipping info with user data
    if (user.value) {
      shippingInfo.value.firstName = user.value.firstName || ''
      shippingInfo.value.lastName = user.value.lastName || ''
      shippingInfo.value.email = user.value.email || ''
    }
  } catch (error) {
    console.error('Login failed:', error)
  } finally {
    isProcessing.value = false
  }
}

async function handleRegister() {
  isProcessing.value = true
  try {
    await register(registerForm.value)
    showRegisterModal.value = false
    // Pre-fill shipping info with user data
    if (user.value) {
      shippingInfo.value.firstName = user.value.firstName || ''
      shippingInfo.value.lastName = user.value.lastName || ''
      shippingInfo.value.email = user.value.email || ''
    }
  } catch (error) {
    console.error('Registration failed:', error)
  } finally {
    isProcessing.value = false
  }
}

function nextStep() {
  if (validateShippingInfo()) {
    currentStep.value++
  }
}

function validateAndNextStep() {
  if (validatePaymentInfo()) {
    currentStep.value++
  }
}

function previousStep() {
  if (currentStep.value > 0) {
    currentStep.value--
  }
}

async function placeOrder() {
  isProcessing.value = true
  
  try {
    // Simulate order processing
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Generate order number
    orderNumber.value = 'ORD-' + Date.now().toString().slice(-8)
    
    // Clear cart
    clearCart()
    
    // Move to confirmation step
    currentStep.value = 3
  } catch (error) {
    console.error('Order processing failed:', error)
  } finally {
    isProcessing.value = false
  }
}

function continueShopping() {
  navigateTo('/home')
}

function viewOrderDetails() {
  // Navigate to order details page (to be implemented)
  navigateTo('/account')
}

onMounted(() => {
  // Pre-fill shipping info if user is authenticated
  if (user.value) {
    shippingInfo.value.firstName = user.value.firstName || ''
    shippingInfo.value.lastName = user.value.lastName || ''
    shippingInfo.value.email = user.value.email || ''
  }
})
</script>

<style scoped>
.checkout-page {
  min-height: 100vh;
  background: #fff;
  padding: 20px;
}

.checkout-container {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 32px;
}

.checkout-header {
  grid-column: 1 / -1;
  margin-bottom: 32px;
}

.checkout-title {
  font-size: 32px;
  font-weight: 700;
  color: #000;
  margin: 0 0 24px 0;
}

.progress-steps {
  display: flex;
  justify-content: space-between;
  position: relative;
  max-width: 600px;
}

.progress-steps::before {
  content: '';
  position: absolute;
  top: 20px;
  left: 0;
  right: 0;
  height: 2px;
  background: #e0e0e0;
  z-index: 0;
}

.progress-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 1;
}

.step-number {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #e0e0e0;
  color: #666;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  margin-bottom: 8px;
  transition: all 0.3s ease;
}

.progress-step.active .step-number {
  background: #000;
  color: #fff;
}

.progress-step.completed .step-number {
  background: #10b981;
  color: #fff;
}

.step-label {
  font-size: 14px;
  color: #666;
  text-align: center;
}

.progress-step.active .step-label {
  color: #000;
  font-weight: 600;
}

.checkout-content {
  grid-column: 1;
}

.checkout-step {
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  padding: 32px;
}

.step-title {
  font-size: 24px;
  font-weight: 600;
  color: #000;
  margin: 0 0 24px 0;
}

/* Auth Required */
.auth-required {
  text-align: center;
  padding: 60px 20px;
}

.auth-card {
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  padding: 40px;
  max-width: 400px;
  margin: 0 auto;
}

.auth-card h2 {
  font-size: 24px;
  font-weight: 600;
  color: #000;
  margin: 0 0 12px 0;
}

.auth-card p {
  font-size: 16px;
  color: #666;
  margin: 0 0 24px 0;
}

.auth-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
}

/* Forms */
.shipping-form,
.payment-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-group label {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.form-input,
.form-select {
  padding: 12px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  transition: border-color 0.2s ease;
}

.form-input:focus,
.form-select:focus {
  outline: none;
  border-color: #000;
}

.form-input.error,
.form-select.error {
  border-color: #ef4444;
}

.error-message {
  font-size: 12px;
  color: #ef4444;
  margin-top: 4px;
}

.checkbox-label,
.radio-label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #333;
  cursor: pointer;
}

.checkbox,
.radio {
  width: 16px;
  height: 16px;
}

.payment-methods {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
}

.payment-method {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
}

.payment-method:hover {
  border-color: #000;
}

.radio-label {
  padding: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.card-icons {
  display: flex;
  gap: 8px;
}

.card-details {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 24px;
}

.billing-section {
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid #e0e0e0;
}

.billing-section h3 {
  font-size: 16px;
  font-weight: 600;
  color: #000;
  margin: 0 0 12px 0;
}

.step-actions {
  display: flex;
  gap: 12px;
  margin-top: 32px;
}

/* Order Review */
.review-content {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.review-section {
  background: #f9f9f9;
  border-radius: 8px;
  padding: 20px;
}

.review-section h3 {
  font-size: 18px;
  font-weight: 600;
  color: #000;
  margin: 0 0 16px 0;
}

.review-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.review-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.item-image {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  object-fit: cover;
}

.item-details {
  flex: 1;
}

.item-details h4 {
  font-size: 14px;
  font-weight: 600;
  color: #000;
  margin: 0 0 4px 0;
}

.item-details p {
  font-size: 12px;
  color: #666;
  margin: 0;
}

.item-price {
  font-size: 14px;
  font-weight: 600;
  color: #000;
}

.address-display p,
.payment-display p {
  font-size: 14px;
  color: #333;
  margin: 0 0 4px 0;
}

.order-summary {
  background: #f0f0f0;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  font-size: 14px;
}

.summary-row.total {
  font-size: 16px;
  font-weight: 700;
  color: #000;
}

.summary-divider {
  height: 1px;
  background: #e0e0e0;
  margin: 8px 0;
}

/* Order Confirmation */
.order-confirmation {
  grid-column: 1 / -1;
  text-align: center;
  padding: 60px 20px;
}

.confirmation-content {
  max-width: 500px;
  margin: 0 auto;
}

.success-icon {
  margin-bottom: 24px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.order-confirmation h2 {
  font-size: 28px;
  font-weight: 700;
  color: #000;
  margin: 0 0 12px 0;
}

.order-confirmation p {
  font-size: 16px;
  color: #666;
  margin: 0 0 24px 0;
}

.order-number {
  font-size: 18px;
  color: #000;
  margin-bottom: 16px;
}

.confirmation-email {
  font-size: 14px;
  color: #666;
  margin-bottom: 32px;
}

.confirmation-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
}

/* Sidebar */
.order-summary-sidebar {
  position: sticky;
  top: 20px;
  height: fit-content;
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  padding: 24px;
}

.order-summary-sidebar h3 {
  font-size: 18px;
  font-weight: 600;
  color: #000;
  margin: 0 0 16px 0;
}

/* Modal */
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
}

.modal-content {
  background: #fff;
  border-radius: 12px;
  padding: 32px;
  max-width: 400px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-content h3 {
  font-size: 20px;
  font-weight: 600;
  color: #000;
  margin: 0 0 24px 0;
}

.modal-actions {
  display: flex;
  gap: 12px;
  margin-top: 24px;
}

/* Responsive */
@media (max-width: 968px) {
  .checkout-container {
    grid-template-columns: 1fr;
  }
  
  .order-summary-sidebar {
    position: static;
    order: -1;
  }
  
  .form-row {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .checkout-page {
    padding: 16px;
  }
  
  .checkout-title {
    font-size: 24px;
  }
  
  .progress-steps {
    gap: 8px;
    overflow-x: auto;
    padding-bottom: 8px;
    justify-content: flex-start;
  }
  
  .progress-step {
    min-width: 80px;
    flex-shrink: 0;
  }
  
  .step-number {
    width: 32px;
    height: 32px;
    font-size: 12px;
  }
  
  .step-label {
    font-size: 11px;
  }
  
  .checkout-step {
    padding: 20px;
  }
  
  .step-actions {
    flex-direction: column;
  }
  
  .confirmation-actions {
    flex-direction: column;
  }
  
  .auth-actions {
    flex-direction: column;
  }
}

/* Dark mode */
@media (prefers-color-scheme: dark) {
  .dark .checkout-page {
    background: #121212;
  }
  
  .dark .checkout-title,
  .dark .step-title,
  .dark .review-section h3,
  .dark .order-summary-sidebar h3 {
    color: #fff;
  }
  
  .dark .checkout-step,
  .dark .payment-method,
  .dark .auth-card,
  .dark .modal-content {
    background: #1e1e1e;
    border-color: #333;
  }
  
  .dark .form-input,
  .dark .form-select {
    background: #2a2a2a;
    border-color: #333;
    color: #fff;
  }
  
  .dark .review-section {
    background: #1e1e1e;
  }
  
  .dark .order-summary {
    background: #2a2a2a;
  }
  
  .dark .summary-divider {
    background: #333;
  }
  
  .dark .checkbox-label,
  .dark .radio-label {
    color: #ccc;
  }
}
</style>
