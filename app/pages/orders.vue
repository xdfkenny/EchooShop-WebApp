<template>
  <div class="orders-page">
    <div class="orders-container">
      <!-- Header -->
      <header class="orders-header">
        <div class="header-content">
          <div class="header-left">
            <BackButton />
            <h1 class="page-title">My Orders</h1>
          </div>
          <div class="header-actions">
            <BaseButton @click="createNewOrder">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              New Order
            </BaseButton>
          </div>
        </div>
      </header>

      <!-- Order Stats -->
      <div class="stats-overview">
        <div class="stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="stat-content">
            <h3>{{ totalOrders }}</h3>
            <p>Total Orders</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="stat-content">
            <h3>{{ pendingOrders }}</h3>
            <p>Pending</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="stat-content">
            <h3>{{ completedOrders }}</h3>
            <p>Completed</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="stat-content">
            <h3>${{ totalSpent.toFixed(2) }}</h3>
            <p>Total Spent</p>
          </div>
        </div>
      </div>

      <!-- Filter Tabs -->
      <div class="filter-tabs">
        <button 
          v-for="tab in filterTabs" 
          :key="tab.id"
          :class="['filter-tab', { active: activeFilter === tab.id }]"
          @click="activeFilter = tab.id"
        >
          {{ tab.label }}
          <span class="tab-count">{{ tab.count }}</span>
        </button>
      </div>

      <!-- Search and Sort -->
      <div class="search-section">
        <div class="search-bar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" class="search-icon">
            <circle cx="11" cy="11" r="8" stroke="currentColor" stroke-width="2"/>
            <path d="M21 21l-4.35-4.35" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Search orders by ID, product name..."
            class="search-input"
          />
        </div>
        <div class="sort-controls">
          <select v-model="sortBy" class="sort-select">
            <option value="date-desc">Newest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="price-desc">Highest Price</option>
            <option value="price-asc">Lowest Price</option>
          </select>
        </div>
      </div>

      <!-- Orders List -->
      <div class="orders-content">
        <div v-if="filteredOrders.length === 0" class="empty-state">
          <div class="empty-icon">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
              <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <h3>No orders found</h3>
          <p>{{ searchQuery ? 'Try adjusting your search terms' : 'Your order history will appear here' }}</p>
          <BaseButton v-if="!searchQuery" @click="createNewOrder">
            Place Your First Order
          </BaseButton>
        </div>

        <div v-else class="orders-list">
          <div 
            v-for="order in filteredOrders" 
            :key="order.id"
            class="order-card"
            @click="viewOrderDetails(order)"
          >
            <div class="order-header">
              <div class="order-info">
                <div class="order-id">
                  <span class="label">Order #</span>
                  <span class="value">{{ order.id }}</span>
                </div>
                <div class="order-date">
                  <span class="label">Date:</span>
                  <span class="value">{{ formatDate(order.date) }}</span>
                </div>
              </div>
              <div class="order-status">
                <span :class="['status-badge', order.status]">
                  {{ order.statusText }}
                </span>
              </div>
            </div>

            <div class="order-items">
              <div class="items-preview">
                <div 
                  v-for="item in order.items.slice(0, 3)" 
                  :key="item.id"
                  class="order-item"
                >
                  <img 
                    :src="item.image" 
                    :alt="item.name"
                    @error="handleImageError"
                  />
                </div>
                <div v-if="order.items.length > 3" class="more-items">
                  +{{ order.items.length - 3 }}
                </div>
              </div>
              <div class="items-summary">
                <p class="items-text">{{ order.items.length }} item{{ order.items.length !== 1 ? 's' : '' }}</p>
              </div>
            </div>

            <div class="order-footer">
              <div class="order-total">
                <span class="label">Total:</span>
                <span class="value">${{ order.total.toFixed(2) }}</span>
              </div>
              <div class="order-actions">
                <BaseButton 
                  variant="outline" 
                  size="sm"
                  @click.stop="trackOrder(order)"
                >
                  Track
                </BaseButton>
                <BaseButton 
                  v-if="order.status === 'delivered'"
                  variant="outline" 
                  size="sm"
                  @click.stop="reorderItems(order)"
                >
                  Reorder
                </BaseButton>
                <BaseButton 
                  v-if="order.status === 'delivered'"
                  variant="outline" 
                  size="sm"
                  @click.stop="leaveReview(order)"
                >
                  Leave Review
                </BaseButton>
                <BaseButton 
                  v-if="order.status === 'pending'"
                  variant="ghost" 
                  size="sm"
                  @click.stop="cancelOrder(order)"
                >
                  Cancel
                </BaseButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Order Details Modal -->
    <div v-if="showOrderModal" class="modal-overlay" @click="closeOrderModal">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h2>Order Details</h2>
          <button class="close-button" @click="closeOrderModal">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </button>
        </div>
        
        <div v-if="selectedOrder" class="order-details">
          <!-- Order Summary -->
          <div class="order-summary">
            <div class="summary-row">
              <span class="label">Order ID:</span>
              <span class="value">{{ selectedOrder.id }}</span>
            </div>
            <div class="summary-row">
              <span class="label">Date:</span>
              <span class="value">{{ formatDate(selectedOrder.date) }}</span>
            </div>
            <div class="summary-row">
              <span class="label">Status:</span>
              <span :class="['status-badge', selectedOrder.status]">
                {{ selectedOrder.statusText }}
              </span>
            </div>
            <div class="summary-row">
              <span class="label">Payment Method:</span>
              <span class="value">{{ selectedOrder.paymentMethod }}</span>
            </div>
          </div>

          <!-- Order Items -->
          <div class="order-items-detail">
            <h3>Order Items</h3>
            <div class="items-list">
              <div 
                v-for="(item: any) in selectedOrder.items" 
                :key="item.id"
                class="order-item"
              >
                <div class="item-image">
                  <img 
                    :src="item.image" 
                    :alt="item.name"
                    @error="handleImageError"
                  />
                </div>
                <div class="item-details">
                  <h4 class="item-name">{{ item.name }}</h4>
                  <p class="item-quantity">Quantity: {{ item.quantity }}</p>
                  <p class="item-price">${{ item.price.toFixed(2) }}</p>
                </div>
                <div class="item-total">
                  <span>${{ (item.price * item.quantity).toFixed(2) }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Shipping Address -->
          <div class="shipping-address">
            <h3>Shipping Address</h3>
            <div class="address-details">
              <p>{{ selectedOrder.shippingAddress.name }}</p>
              <p>{{ selectedOrder.shippingAddress.street }}</p>
              <p>{{ selectedOrder.shippingAddress.city }}, {{ selectedOrder.shippingAddress.state }} {{ selectedOrder.shippingAddress.zip }}</p>
              <p>{{ selectedOrder.shippingAddress.country }}</p>
            </div>
          </div>

          <!-- Order Total -->
          <div class="order-total-detail">
            <div class="total-row">
              <span>Subtotal:</span>
              <span>${{ selectedOrder.subtotal.toFixed(2) }}</span>
            </div>
            <div class="total-row">
              <span>Shipping:</span>
              <span>${{ selectedOrder.shipping.toFixed(2) }}</span>
            </div>
            <div class="total-row">
              <span>Tax:</span>
              <span>${{ selectedOrder.tax.toFixed(2) }}</span>
            </div>
            <div class="total-row final">
              <span>Total:</span>
              <span>${{ selectedOrder.total.toFixed(2) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { navigateTo } from '#app'
import BackButton from '~/components/BackButton.vue'

definePageMeta({ 
  layout: 'main'
})

// State
const searchQuery = ref('')
const activeFilter = ref('all')
const sortBy = ref('date-desc')
const showOrderModal = ref(false)
const selectedOrder = ref<any>(null)

// Orders data
const orders = ref<any[]>([
  {
    id: 'ORD-2024-001',
    date: '2024-01-20',
    status: 'delivered',
    statusText: 'Delivered',
    total: 259.99,
    subtotal: 239.99,
    shipping: 10.00,
    tax: 10.00,
    paymentMethod: 'Credit Card',
    items: [
      {
        id: 1,
        name: 'Wireless Headphones',
        price: 89.99,
        quantity: 1,
        image: '/placeholder.png'
      },
      {
        id: 2,
        name: 'Smart Watch',
        price: 149.99,
        quantity: 1,
        image: '/placeholder.png'
      }
    ],
    shippingAddress: {
      name: 'John Doe',
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      zip: '10001',
      country: 'United States'
    }
  },
  {
    id: 'ORD-2024-002',
    date: '2024-01-18',
    status: 'shipped',
    statusText: 'Shipped',
    total: 129.99,
    subtotal: 119.99,
    shipping: 5.00,
    tax: 5.00,
    paymentMethod: 'PayPal',
    items: [
      {
        id: 3,
        name: 'Laptop Stand',
        price: 39.99,
        quantity: 1,
        image: '/placeholder.png'
      },
      {
        id: 4,
        name: 'USB-C Hub',
        price: 79.99,
        quantity: 1,
        image: '/placeholder.png'
      }
    ],
    shippingAddress: {
      name: 'John Doe',
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      zip: '10001',
      country: 'United States'
    }
  },
  {
    id: 'ORD-2024-003',
    date: '2024-01-15',
    status: 'processing',
    statusText: 'Processing',
    total: 89.99,
    subtotal: 84.99,
    shipping: 0.00,
    tax: 5.00,
    paymentMethod: 'Credit Card',
    items: [
      {
        id: 5,
        name: 'Bluetooth Speaker',
        price: 84.99,
        quantity: 1,
        image: '/placeholder.png'
      }
    ],
    shippingAddress: {
      name: 'John Doe',
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      zip: '10001',
      country: 'United States'
    }
  },
  {
    id: 'ORD-2024-004',
    date: '2024-01-10',
    status: 'pending',
    statusText: 'Pending',
    total: 199.99,
    subtotal: 184.99,
    shipping: 10.00,
    tax: 5.00,
    paymentMethod: 'Credit Card',
    items: [
      {
        id: 6,
        name: 'Mechanical Keyboard',
        price: 119.99,
        quantity: 1,
        image: '/placeholder.png'
      },
      {
        id: 7,
        name: 'Gaming Mouse',
        price: 64.99,
        quantity: 1,
        image: '/placeholder.png'
      }
    ],
    shippingAddress: {
      name: 'John Doe',
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      zip: '10001',
      country: 'United States'
    }
  }
])

// Computed properties
const filterTabs = computed(() => [
  { id: 'all', label: 'All', count: orders.value.length },
  { id: 'pending', label: 'Pending', count: pendingOrders.value },
  { id: 'processing', label: 'Processing', count: processingOrders.value },
  { id: 'shipped', label: 'Shipped', count: shippedOrders.value },
  { id: 'delivered', label: 'Delivered', count: deliveredOrders.value }
])

const pendingOrders = computed(() => 
  orders.value.filter(o => o.status === 'pending').length
)

const processingOrders = computed(() => 
  orders.value.filter(o => o.status === 'processing').length
)

const shippedOrders = computed(() => 
  orders.value.filter(o => o.status === 'shipped').length
)

const deliveredOrders = computed(() => 
  orders.value.filter(o => o.status === 'delivered').length
)

const completedOrders = computed(() => 
  orders.value.filter(o => o.status === 'delivered').length
)

const totalOrders = computed(() => orders.value.length)

const totalSpent = computed(() => 
  orders.value.reduce((sum, order) => sum + order.total, 0)
)

const filteredOrders = computed(() => {
  let filtered = orders.value

  // Apply filter
  if (activeFilter.value !== 'all') {
    filtered = filtered.filter(order => order.status === activeFilter.value)
  }

  // Apply search
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(order =>
      order.id.toLowerCase().includes(query) ||
      order.items.some(item => item.name.toLowerCase().includes(query))
    )
  }

  // Apply sorting
  filtered.sort((a, b) => {
    switch (sortBy.value) {
      case 'date-desc':
        return new Date(b.date).getTime() - new Date(a.date).getTime()
      case 'date-asc':
        return new Date(a.date).getTime() - new Date(b.date).getTime()
      case 'price-desc':
        return b.total - a.total
      case 'price-asc':
        return a.total - b.total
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

function viewOrderDetails(order: any) {
  selectedOrder.value = order
  showOrderModal.value = true
}

function closeOrderModal() {
  showOrderModal.value = false
  selectedOrder.value = null
}

function trackOrder(order: any) {
  alert(`Tracking order ${order.id}. In a real app, this would open a tracking page.`)
}

function reorderItems(order: any) {
  alert(`Reordering items from order ${order.id}. In a real app, this would add items to cart.`)
}

function cancelOrder(order: any) {
  if (confirm(`Are you sure you want to cancel order ${order.id}?`)) {
    const index = orders.value.findIndex(o => o.id === order.id)
    if (index > -1) {
      orders.value[index].status = 'cancelled'
      orders.value[index].statusText = 'Cancelled'
      console.log('Order cancelled:', order.id)
    }
  }
}

function leaveReview(order: any) {
  // Navigate to reviews page with order context
  navigateTo('/reviews?order=' + order.id)
}

function createNewOrder() {
  alert('Redirecting to products page to create a new order.')
  // In a real app, this would navigate to products page
}

onMounted(() => {
  // Load orders from localStorage or API
  const saved = localStorage.getItem('user_orders')
  if (saved) {
    try {
      const savedOrders = JSON.parse(saved)
      orders.value = [...orders.value, ...savedOrders]
    } catch (error) {
      console.error('Failed to load saved orders:', error)
    }
  }
})
</script>

<style scoped>
.orders-page {
  min-height: 100vh;
  background: #fafafa;
  padding: 20px;
}

.orders-container {
  max-width: 1200px;
  margin: 0 auto;
}

/* Header */
.orders-header {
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

/* Filter Tabs */
.filter-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
  background: #fff;
  padding: 8px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.filter-tab {
  flex: 1;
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
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.filter-tab:hover {
  background: #f5f5f5;
}

.filter-tab.active {
  background: #000;
  color: #fff;
}

.tab-count {
  background: rgba(255, 255, 255, 0.2);
  padding: 2px 6px;
  border-radius: 10px;
  font-size: 12px;
  font-weight: 600;
}

.filter-tab.active .tab-count {
  background: rgba(255, 255, 255, 0.3);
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

.sort-controls {
  display: flex;
  align-items: center;
}

.sort-select {
  padding: 12px 16px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  background: #fff;
  cursor: pointer;
}

/* Orders Content */
.orders-content {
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

.orders-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* Order Card */
.order-card {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.order-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.order-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.order-id,
.order-date {
  display: flex;
  gap: 8px;
  font-size: 14px;
}

.label {
  color: #666;
  font-weight: 500;
}

.value {
  color: #000;
  font-weight: 600;
}

.status-badge {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
}

.status-badge.pending {
  background: #f59e0b;
  color: #fff;
}

.status-badge.processing {
  background: #3b82f6;
  color: #fff;
}

.status-badge.shipped {
  background: #8b5cf6;
  color: #fff;
}

.status-badge.delivered {
  background: #10b981;
  color: #fff;
}

.status-badge.cancelled {
  background: #ef4444;
  color: #fff;
}

.order-items {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.items-preview {
  display: flex;
  gap: 8px;
  align-items: center;
}

.item-preview {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  overflow: hidden;
}

.item-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.more-items {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  color: #666;
}

.items-text {
  font-size: 14px;
  color: #666;
  margin: 0;
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.order-total {
  display: flex;
  gap: 8px;
  font-size: 16px;
  font-weight: 600;
  color: #000;
}

.order-actions {
  display: flex;
  gap: 8px;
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
  padding: 20px;
}

.modal-content {
  background: #fff;
  border-radius: 16px;
  max-width: 600px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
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

.order-details {
  padding: 0 24px 24px 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.order-summary {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
}

.order-items-detail h3,
.shipping-address h3,
.order-total-detail h3 {
  font-size: 16px;
  font-weight: 600;
  color: #000;
  margin: 0 0 16px 0;
}

.items-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.order-item {
  display: flex;
  gap: 16px;
  align-items: center;
}

.item-image {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  overflow: hidden;
  flex-shrink: 0;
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
  font-size: 14px;
  font-weight: 600;
  color: #000;
  margin: 0 0 4px 0;
}

.item-quantity,
.item-price {
  font-size: 13px;
  color: #666;
  margin: 0;
}

.item-total {
  font-size: 14px;
  font-weight: 600;
  color: #000;
}

.address-details p {
  font-size: 14px;
  color: #666;
  margin: 0 0 4px 0;
}

.order-total-detail {
  border-top: 1px solid #e0e0e0;
  padding-top: 16px;
}

.total-row {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  margin-bottom: 8px;
}

.total-row.final {
  font-size: 16px;
  font-weight: 600;
  color: #000;
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid #e0e0e0;
}

/* Responsive */
@media (max-width: 768px) {
  .orders-page {
    padding: 16px;
  }
  
  .orders-header {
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
  
  .filter-tabs {
    flex-direction: column;
  }
  
  .search-section {
    flex-direction: column;
  }
  
  .order-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  
  .order-footer {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  
  .order-actions {
    width: 100%;
    justify-content: flex-start;
  }
  
  .modal-content {
    margin: 20px;
  }
  
  .order-item {
    flex-direction: column;
    text-align: center;
  }
}

/* Dark mode */
@media (prefers-color-scheme: dark) {
  .dark .orders-page {
    background: #121212;
  }
  
  .dark .orders-header,
  .dark .filter-tabs,
  .dark .search-bar,
  .dark .order-card,
  .dark .modal-content {
    background: #1e1e1e;
    border-color: #333;
  }
  
  .dark .page-title,
  .dark .stat-content h3,
  .dark .value,
  .dark .order-total,
  .dark .modal-header h2,
  .dark .order-items-detail h3,
  .dark .shipping-address h3,
  .dark .order-total-detail h3,
  .dark .item-name,
  .dark .item-total {
    color: #fff;
  }
  
  .dark .search-input,
  .dark .search-input::placeholder,
  .dark .stat-content p,
  .dark .label,
  .dark .items-text,
  .dark .item-quantity,
  .dark .item-price,
  .dark .address-details p {
    color: #ccc;
  }
  
  .dark .search-input {
    color: #fff;
  }
  
  .dark .filter-tab {
    color: #ccc;
  }
  
  .dark .filter-tab:hover {
    background: #2a2a2a;
  }
  
  .dark .sort-select {
    background: #2a2a2a;
    border-color: #444;
    color: #fff;
  }
  
  .dark .total-row {
    color: #ccc;
  }
  
  .dark .total-row.final {
    color: #fff;
  }
}
</style>
