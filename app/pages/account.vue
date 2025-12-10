<template>
  <div class="account-page">
    <div class="account-container">
      <!-- Header -->
      <header class="account-header">
        <div class="header-content">
          <div class="user-info">
            <div class="user-avatar">
              <img :src="user?.avatar || '/placeholder.png'" :alt="userFullName" />
              <div class="avatar-initials" v-if="!user?.avatar">
                {{ userInitials }}
              </div>
            </div>
            <div class="user-details">
              <h1 class="welcome-title">Welcome back, {{ user?.firstName }}!</h1>
              <p class="user-email">{{ user?.email }}</p>
              <p class="member-since">Member since {{ formatDate(user?.createdAt) }}</p>
            </div>
          </div>
          <div class="header-actions">
            <BaseButton @click="$router.push('/account-settings')">
              Account Settings
            </BaseButton>
          </div>
        </div>
      </header>

      <!-- Quick Stats -->
      <section class="quick-stats">
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="stat-content">
              <h3 class="stat-number">{{ orderHistory.length }}</h3>
              <p class="stat-label">Total Orders</p>
            </div>
          </div>
          
          <div class="stat-card">
            <div class="stat-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="stat-content">
              <h3 class="stat-number">{{ totalSpent }}</h3>
              <p class="stat-label">Total Spent</p>
            </div>
          </div>
          
          <div class="stat-card">
            <div class="stat-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="stat-content">
              <h3 class="stat-number">{{ wishlistItems.length }}</h3>
              <p class="stat-label">Wishlist Items</p>
            </div>
          </div>
          
          <div class="stat-card">
            <div class="stat-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="stat-content">
              <h3 class="stat-number">{{ pendingOrders }}</h3>
              <p class="stat-label">Pending Orders</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Main Content -->
      <div class="account-content">
        <!-- Recent Orders -->
        <section class="recent-orders">
          <div class="section-header">
            <h2 class="section-title">Recent Orders</h2>
            <BaseButton variant="outline" size="sm" @click="viewAllOrders">
              View All
            </BaseButton>
          </div>
          
          <div v-if="orderHistory.length === 0" class="empty-state">
            <div class="empty-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <h3>No orders yet</h3>
            <p>Start shopping to see your order history here</p>
            <BaseButton @click="$router.push('/home')">
              Start Shopping
            </BaseButton>
          </div>
          
          <div v-else class="orders-list">
            <div v-for="order in recentOrders" :key="order.id" class="order-card">
              <div class="order-header">
                <div class="order-info">
                  <h3 class="order-number">Order #{{ order.id }}</h3>
                  <p class="order-date">{{ formatDate(order.date) }}</p>
                </div>
                <div class="order-status">
                  <span :class="['status-badge', getStatusClass(order.status)]">
                    {{ order.status }}
                  </span>
                </div>
              </div>
              
              <div class="order-items">
                <div v-for="item in order.items.slice(0, 3)" :key="item.id" class="order-item">
                  <img :src="item.image || '/placeholder.png'" :alt="item.name" class="item-image" />
                  <div class="item-details">
                    <h4>{{ item.name }}</h4>
                    <p>Qty: {{ item.quantity }}</p>
                  </div>
                  <div class="item-price">{{ formatPrice(item.price * item.quantity) }}</div>
                </div>
                <div v-if="order.items.length > 3" class="more-items">
                  +{{ order.items.length - 3 }} more items
                </div>
              </div>
              
              <div class="order-footer">
                <div class="order-total">
                  <span class="total-label">Total:</span>
                  <span class="total-amount">{{ formatPrice(order.total) }}</span>
                </div>
                <div class="order-actions">
                  <BaseButton variant="ghost" size="sm" @click="viewOrderDetails(order.id)">
                    View Details
                  </BaseButton>
                  <BaseButton v-if="order.status === 'delivered'" variant="outline" size="sm" @click="reorderItems(order)">
                    Reorder
                  </BaseButton>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Quick Actions -->
        <section class="quick-actions">
          <h2 class="section-title">Quick Actions</h2>
          <div class="actions-grid">
            <div class="action-card" @click="$router.push('/account-settings')">
              <div class="action-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </div>
              <h3>Edit Profile</h3>
              <p>Update your personal information</p>
            </div>
            
            <div class="action-card" @click="$router.push('/account-settings?tab=addresses')">
              <div class="action-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                  <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </div>
              <h3>Addresses</h3>
              <p>Manage shipping addresses</p>
            </div>
            
            <div class="action-card" @click="$router.push('/account-settings?tab=payment')">
              <div class="action-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <rect x="1" y="4" width="22" height="16" rx="2" stroke="currentColor" stroke-width="2"/>
                  <path d="M1 10h22" stroke="currentColor" stroke-width="2"/>
                </svg>
              </div>
              <h3>Payment Methods</h3>
              <p>Manage payment options</p>
            </div>
            
            <div class="action-card" @click="$router.push('/coupons')">
              <div class="action-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M15 5v2M15 11v2M15 17v2M5 5h14a2 2 0 012 2v3a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2zM5 14h14a2 2 0 012 2v3a2 2 0 01-2 2H5a2 2 0 01-2-2v-3a2 2 0 012-2z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </div>
              <h3>Coupons</h3>
              <p>View available coupons</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useUser } from '~/composables/useUser'
import { useCurrencyStore } from '~/stores/currencyStore'

definePageMeta({ 
  layout: 'main'
})

const { user, userFullName, userInitials } = useUser()
const currencyStore = useCurrencyStore()

// Mock data
const orderHistory = ref([
  {
    id: 'ORD-2024-001',
    date: '2024-01-15T10:30:00Z',
    status: 'delivered',
    total: 45.99,
    items: [
      { id: 1, name: '绿茶瓶装', price: 8.5, quantity: 2, image: '/placeholder.png' },
      { id: 2, name: '纯牛奶', price: 5.0, quantity: 3, image: '/placeholder.png' },
      { id: 3, name: '蛋糕切片', price: 15.0, quantity: 1, image: '/placeholder.png' }
    ]
  },
  {
    id: 'ORD-2024-002',
    date: '2024-01-20T14:15:00Z',
    status: 'processing',
    total: 28.50,
    items: [
      { id: 4, name: '即食面', price: 3.5, quantity: 5, image: '/placeholder.png' },
      { id: 1, name: '绿茶瓶装', price: 8.5, quantity: 2, image: '/placeholder.png' }
    ]
  },
  {
    id: 'ORD-2024-003',
    date: '2024-01-25T09:45:00Z',
    status: 'pending',
    total: 67.25,
    items: [
      { id: 2, name: '纯牛奶', price: 5.0, quantity: 4, image: '/placeholder.png' },
      { id: 3, name: '蛋糕切片', price: 15.0, quantity: 3, image: '/placeholder.png' }
    ]
  }
])

const wishlistItems = ref([
  { id: 1, name: '绿茶瓶装', price: 8.5 },
  { id: 5, name: '有机蔬菜', price: 12.99 },
  { id: 6, name: '新鲜水果', price: 18.50 }
])

// Computed properties
const recentOrders = computed(() => orderHistory.value.slice(0, 3))
const totalSpent = computed(() => {
  return currencyStore.formatAmount(
    orderHistory.value.reduce((total, order) => total + order.total, 0)
  )
})
const pendingOrders = computed(() => {
  return orderHistory.value.filter(order => 
    order.status === 'pending' || order.status === 'processing'
  ).length
})

// Methods
function formatDate(dateString: string | undefined) {
  if (!dateString) return 'N/A'
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

function formatPrice(price: number) {
  return currencyStore.formatAmount(price)
}

function getStatusClass(status: string) {
  switch (status) {
    case 'delivered': return 'status-delivered'
    case 'processing': return 'status-processing'
    case 'pending': return 'status-pending'
    case 'cancelled': return 'status-cancelled'
    default: return 'status-default'
  }
}

function viewAllOrders() {
  navigateTo('/orders')
}

function viewOrderDetails(orderId: string) {
  navigateTo(`/orders?order=${orderId}`)
}

function reorderItems(order: any) {
  // Add order items to cart
  const { addToCart } = useCart()
  order.items.forEach((item: any) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image
    })
    // Set quantity separately if needed
    for (let i = 1; i < item.quantity; i++) {
      addToCart({
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image
      })
    }
  })
  navigateTo('/cart')
}

onMounted(() => {
  // Load user data and order history
  console.log('Account page mounted')
})
</script>

<style scoped>
.account-page {
  min-height: 100vh;
  background: #fafafa;
  padding: 20px;
}

.account-container {
  max-width: 1200px;
  margin: 0 auto;
}

/* Header */
.account-header {
  background: #fff;
  border-radius: 12px;
  padding: 32px;
  margin-bottom: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 20px;
}

.user-avatar {
  position: relative;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  overflow: hidden;
  background: #f0f0f0;
}

.user-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-initials {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 600;
  color: #666;
  background: #f0f0f0;
}

.user-details h1 {
  font-size: 28px;
  font-weight: 700;
  color: #000;
  margin: 0 0 4px 0;
}

.user-email {
  font-size: 16px;
  color: #666;
  margin: 0 0 4px 0;
}

.member-since {
  font-size: 14px;
  color: #999;
  margin: 0;
}

/* Quick Stats */
.quick-stats {
  margin-bottom: 32px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.stat-card {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: #f0f9ff;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #0284c7;
}

.stat-number {
  font-size: 24px;
  font-weight: 700;
  color: #000;
  margin: 0 0 4px 0;
}

.stat-label {
  font-size: 14px;
  color: #666;
  margin: 0;
}

/* Main Content */
.account-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 32px;
}

/* Recent Orders */
.recent-orders {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.section-title {
  font-size: 20px;
  font-weight: 600;
  color: #000;
  margin: 0;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #666;
}

.empty-icon {
  margin-bottom: 16px;
  color: #ccc;
}

.empty-state h3 {
  font-size: 18px;
  color: #000;
  margin: 0 0 8px 0;
}

.empty-state p {
  margin: 0 0 24px 0;
}

.orders-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.order-card {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 20px;
  transition: box-shadow 0.2s ease;
}

.order-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
}

.order-number {
  font-size: 16px;
  font-weight: 600;
  color: #000;
  margin: 0 0 4px 0;
}

.order-date {
  font-size: 14px;
  color: #666;
  margin: 0;
}

.status-badge {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
  text-transform: capitalize;
}

.status-delivered {
  background: #10b981;
  color: white;
}

.status-processing {
  background: #3b82f6;
  color: white;
}

.status-pending {
  background: #f59e0b;
  color: white;
}

.status-cancelled {
  background: #ef4444;
  color: white;
}

.order-items {
  margin-bottom: 16px;
}

.order-item {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.item-image {
  width: 40px;
  height: 40px;
  border-radius: 6px;
  object-fit: cover;
}

.item-details {
  flex: 1;
}

.item-details h4 {
  font-size: 14px;
  font-weight: 500;
  color: #000;
  margin: 0 0 2px 0;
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

.more-items {
  font-size: 12px;
  color: #666;
  font-style: italic;
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 16px;
  border-top: 1px solid #e0e0e0;
}

.order-total {
  display: flex;
  align-items: center;
  gap: 8px;
}

.total-label {
  font-size: 14px;
  color: #666;
}

.total-amount {
  font-size: 16px;
  font-weight: 600;
  color: #000;
}

.order-actions {
  display: flex;
  gap: 8px;
}

/* Quick Actions */
.quick-actions {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.actions-grid {
  display: grid;
  gap: 12px;
}

.action-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.action-card:hover {
  border-color: #000;
  background: #f9f9f9;
}

.action-icon {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #666;
}

.action-card h3 {
  font-size: 14px;
  font-weight: 600;
  color: #000;
  margin: 0 0 2px 0;
}

.action-card p {
  font-size: 12px;
  color: #666;
  margin: 0;
}

/* Responsive */
@media (max-width: 968px) {
  .account-content {
    grid-template-columns: 1fr;
  }
  
  .header-content {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .account-page {
    padding: 16px;
  }
  
  .account-header {
    padding: 20px;
  }
  
  .user-info {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  
  .user-avatar {
    width: 60px;
    height: 60px;
  }
  
  .user-details h1 {
    font-size: 24px;
  }
  
  .stats-grid {
    grid-template-columns: 1fr;
  }
  
  .order-header {
    flex-direction: column;
    gap: 12px;
  }
  
  .order-footer {
    flex-direction: column;
    gap: 12px;
    align-items: flex-start;
  }
  
  .order-actions {
    width: 100%;
    justify-content: flex-end;
  }
}

/* Dark mode */
@media (prefers-color-scheme: dark) {
  .dark .account-page {
    background: #121212;
  }
  
  .dark .account-header,
  .dark .stat-card,
  .dark .recent-orders,
  .dark .quick-actions,
  .dark .order-card,
  .dark .action-card {
    background: #1e1e1e;
    border-color: #333;
  }
  
  .dark .user-details h1,
  .dark .section-title,
  .dark .order-number,
  .dark .item-details h4,
  .dark .item-price,
  .dark .total-amount,
  .dark .action-card h3 {
    color: #fff;
  }
  
  .dark .user-email,
  .dark .member-since,
  .dark .stat-label,
  .dark .order-date,
  .dark .item-details p,
  .dark .more-items,
  .dark .total-label,
  .dark .action-card p {
    color: #ccc;
  }
  
  .dark .stat-icon {
    background: #2a2a2a;
    color: #0ea5e9;
  }
  
  .dark .action-icon {
    background: #2a2a2a;
    color: #ccc;
  }
  
  .dark .action-card:hover {
    background: #2a2a2a;
    border-color: #444;
  }
  
  .dark .order-card:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  }
}
</style>
