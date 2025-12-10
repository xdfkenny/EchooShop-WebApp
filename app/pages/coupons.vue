<template>
  <div class="coupons-page">
    <div class="coupons-container">
      <!-- Header -->
      <header class="coupons-header">
        <div class="header-content">
          <div class="header-left">
            <BaseButton variant="ghost" @click="$router.go(-1)">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              Back
            </BaseButton>
            <h1 class="page-title">Coupons & Offers</h1>
          </div>
          <div class="header-actions">
            <BaseButton @click="showAddCouponModal = true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              Add Coupon
            </BaseButton>
          </div>
        </div>
      </header>

      <!-- Stats Overview -->
      <div class="stats-overview">
        <div class="stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="stat-content">
            <h3>{{ activeCoupons.length }}</h3>
            <p>Active Coupons</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="stat-content">
            <h3>{{ expiredCoupons.length }}</h3>
            <p>Expired</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="stat-content">
            <h3>${{ totalSavings.toFixed(2) }}</h3>
            <p>Total Savings</p>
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

      <!-- Search Bar -->
      <div class="search-section">
        <div class="search-bar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" class="search-icon">
            <circle cx="11" cy="11" r="8" stroke="currentColor" stroke-width="2"/>
            <path d="M21 21l-4.35-4.35" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Search coupons by code or description..."
            class="search-input"
          />
        </div>
      </div>

      <!-- Coupons List -->
      <div class="coupons-content">
        <div v-if="filteredCoupons.length === 0" class="empty-state">
          <div class="empty-icon">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
              <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <h3>No coupons found</h3>
          <p>{{ searchQuery ? 'Try adjusting your search terms' : 'Start adding coupons to see them here' }}</p>
          <BaseButton v-if="!searchQuery" @click="showAddCouponModal = true">
            Add Your First Coupon
          </BaseButton>
        </div>

        <div v-else class="coupons-grid">
          <div 
            v-for="coupon in filteredCoupons" 
            :key="coupon.id"
            :class="['coupon-card', { expired: coupon.isExpired, used: coupon.isUsed }]"
          >
            <div class="coupon-header">
              <div class="coupon-discount">
                <span class="discount-value">{{ coupon.discountValue }}</span>
                <span class="discount-type">{{ coupon.discountType }}</span>
              </div>
              <div class="coupon-status">
                <span :class="['status-badge', coupon.status]">
                  {{ coupon.statusText }}
                </span>
              </div>
            </div>

            <div class="coupon-body">
              <h3 class="coupon-title">{{ coupon.title }}</h3>
              <p class="coupon-description">{{ coupon.description }}</p>
              
              <div class="coupon-details">
                <div class="detail-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="11" width="18" height="10" rx="2" ry="2" stroke="currentColor" stroke-width="2"/>
                    <path d="M7 11V7a5 5 0 0110 0v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                  </svg>
                  <span>Code: {{ coupon.code }}</span>
                </div>
                <div class="detail-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                    <path d="M12 6v6l4 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                  </svg>
                  <span>Expires: {{ formatDate(coupon.expiryDate) }}</span>
                </div>
                <div v-if="coupon.minAmount" class="detail-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                  </svg>
                  <span>Min. ${{ coupon.minAmount }}</span>
                </div>
              </div>
            </div>

            <div class="coupon-actions">
              <BaseButton 
                v-if="!coupon.isExpired && !coupon.isUsed"
                variant="outline" 
                size="sm"
                @click="copyCouponCode(coupon.code)"
              >
                Copy Code
              </BaseButton>
              <BaseButton 
                v-if="!coupon.isExpired && !coupon.isUsed"
                size="sm"
                @click="applyCoupon(coupon)"
              >
                Apply Now
              </BaseButton>
              <BaseButton 
                v-else
                variant="ghost" 
                size="sm"
                @click="viewCouponDetails(coupon)"
              >
                View Details
              </BaseButton>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Add Coupon Modal -->
    <div v-if="showAddCouponModal" class="modal-overlay" @click="closeAddCouponModal">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h2>Add New Coupon</h2>
          <button class="close-button" @click="closeAddCouponModal">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </button>
        </div>
        
        <form @submit.prevent="addNewCoupon" class="coupon-form">
          <div class="form-group">
            <label for="couponCode">Coupon Code</label>
            <input 
              id="couponCode"
              v-model="newCoupon.code" 
              type="text" 
              placeholder="Enter coupon code"
              required
            />
          </div>
          
          <div class="form-row">
            <div class="form-group">
              <label for="discountValue">Discount Value</label>
              <input 
                id="discountValue"
                v-model="newCoupon.discountValue" 
                type="number" 
                placeholder="10"
                required
              />
            </div>
            <div class="form-group">
              <label for="discountType">Type</label>
              <select id="discountType" v-model="newCoupon.discountType" required>
                <option value="%">Percentage</option>
                <option value="$">Fixed Amount</option>
              </select>
            </div>
          </div>
          
          <div class="form-group">
            <label for="couponTitle">Title</label>
            <input 
              id="couponTitle"
              v-model="newCoupon.title" 
              type="text" 
              placeholder="Summer Sale"
              required
            />
          </div>
          
          <div class="form-group">
            <label for="couponDescription">Description</label>
            <textarea 
              id="couponDescription"
              v-model="newCoupon.description" 
              placeholder="Save big on your next purchase"
              rows="3"
            ></textarea>
          </div>
          
          <div class="form-row">
            <div class="form-group">
              <label for="expiryDate">Expiry Date</label>
              <input 
                id="expiryDate"
                v-model="newCoupon.expiryDate" 
                type="date" 
                required
              />
            </div>
            <div class="form-group">
              <label for="minAmount">Minimum Amount (optional)</label>
              <input 
                id="minAmount"
                v-model="newCoupon.minAmount" 
                type="number" 
                placeholder="0"
              />
            </div>
          </div>
          
          <div class="form-actions">
            <BaseButton type="button" variant="outline" @click="closeAddCouponModal">
              Cancel
            </BaseButton>
            <BaseButton type="submit" :loading="isAddingCoupon">
              Add Coupon
            </BaseButton>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'

definePageMeta({ 
  layout: 'main'
})

// State
const searchQuery = ref('')
const activeFilter = ref('all')
const showAddCouponModal = ref(false)
const isAddingCoupon = ref(false)

// Sample coupons data
const coupons = ref([
  {
    id: 1,
    code: 'SUMMER20',
    title: 'Summer Sale',
    description: 'Get 20% off on all summer collection items',
    discountValue: 20,
    discountType: '%',
    expiryDate: '2024-08-31',
    minAmount: 50,
    isUsed: false,
    isExpired: false,
    status: 'active',
    statusText: 'Active'
  },
  {
    id: 2,
    code: 'WELCOME10',
    title: 'Welcome Offer',
    description: 'Special discount for new customers',
    discountValue: 10,
    discountType: '%',
    expiryDate: '2024-07-15',
    minAmount: 25,
    isUsed: false,
    isExpired: false,
    status: 'active',
    statusText: 'Active'
  },
  {
    id: 3,
    code: 'FREESHIP',
    title: 'Free Shipping',
    description: 'Free shipping on orders over $75',
    discountValue: 0,
    discountType: '$',
    expiryDate: '2024-06-30',
    minAmount: 75,
    isUsed: false,
    isExpired: false,
    status: 'active',
    statusText: 'Active'
  },
  {
    id: 4,
    code: 'EXPIRED5',
    title: 'Expired Coupon',
    description: 'This coupon has expired',
    discountValue: 5,
    discountType: '%',
    expiryDate: '2024-01-01',
    minAmount: 0,
    isUsed: false,
    isExpired: true,
    status: 'expired',
    statusText: 'Expired'
  },
  {
    id: 5,
    code: 'USED15',
    title: 'Used Coupon',
    description: 'This coupon has been used',
    discountValue: 15,
    discountType: '%',
    expiryDate: '2024-12-31',
    minAmount: 30,
    isUsed: true,
    isExpired: false,
    status: 'used',
    statusText: 'Used'
  }
])

// New coupon form
const newCoupon = ref({
  code: '',
  discountValue: '',
  discountType: '%',
  title: '',
  description: '',
  expiryDate: '',
  minAmount: ''
})

// Computed properties
const filterTabs = computed(() => [
  { id: 'all', label: 'All', count: coupons.value.length },
  { id: 'active', label: 'Active', count: activeCoupons.value.length },
  { id: 'expired', label: 'Expired', count: expiredCoupons.value.length },
  { id: 'used', label: 'Used', count: usedCoupons.value.length }
])

const activeCoupons = computed(() => 
  coupons.value.filter(c => !c.isExpired && !c.isUsed)
)

const expiredCoupons = computed(() => 
  coupons.value.filter(c => c.isExpired)
)

const usedCoupons = computed(() => 
  coupons.value.filter(c => c.isUsed)
)

const totalSavings = computed(() => {
  return usedCoupons.value.reduce((total, coupon) => {
    if (coupon.discountType === '%') {
      return total + (coupon.discountValue * 0.5 * 10) // Estimate savings
    } else {
      return total + coupon.discountValue
    }
  }, 0)
})

const filteredCoupons = computed(() => {
  let filtered = coupons.value

  // Apply filter
  if (activeFilter.value !== 'all') {
    filtered = filtered.filter(coupon => {
      if (activeFilter.value === 'active') return !coupon.isExpired && !coupon.isUsed
      if (activeFilter.value === 'expired') return coupon.isExpired
      if (activeFilter.value === 'used') return coupon.isUsed
      return true
    })
  }

  // Apply search
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(coupon => 
      coupon.code.toLowerCase().includes(query) ||
      coupon.title.toLowerCase().includes(query) ||
      coupon.description.toLowerCase().includes(query)
    )
  }

  return filtered.sort((a, b) => {
    // Sort by expiry date (closest first)
    return new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime()
  })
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

function copyCouponCode(code: string) {
  navigator.clipboard.writeText(code)
  alert(`Coupon code "${code}" copied to clipboard!`)
}

function applyCoupon(coupon: any) {
  // In a real app, this would apply the coupon to the cart
  alert(`Coupon "${coupon.code}" applied to your cart!`)
}

function viewCouponDetails(coupon: any) {
  // Show coupon details
  const details = `
    Coupon: ${coupon.code}
    Discount: ${coupon.discountValue}${coupon.discountType}
    Description: ${coupon.description}
    Expires: ${formatDate(coupon.expiryDate)}
    ${coupon.minAmount ? `Minimum purchase: $${coupon.minAmount}` : ''}
    Status: ${coupon.statusText}
  `
  alert(details)
}

function closeAddCouponModal() {
  showAddCouponModal.value = false
  newCoupon.value = {
    code: '',
    discountValue: '',
    discountType: '%',
    title: '',
    description: '',
    expiryDate: '',
    minAmount: ''
  }
}

async function addNewCoupon() {
  isAddingCoupon.value = true
  
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const coupon = {
      id: Date.now(),
      code: newCoupon.value.code.toUpperCase(),
      title: newCoupon.value.title,
      description: newCoupon.value.description,
      discountValue: Number(newCoupon.value.discountValue),
      discountType: newCoupon.value.discountType,
      expiryDate: newCoupon.value.expiryDate,
      minAmount: Number(newCoupon.value.minAmount) || 0,
      isUsed: false,
      isExpired: new Date(newCoupon.value.expiryDate) < new Date(),
      status: 'active',
      statusText: 'Active'
    }
    
    coupons.value.unshift(coupon)
    closeAddCouponModal()
    
    console.log('Coupon added:', coupon)
  } catch (error) {
    console.error('Failed to add coupon:', error)
    alert('Failed to add coupon. Please try again.')
  } finally {
    isAddingCoupon.value = false
  }
}

onMounted(() => {
  // Load coupons from localStorage or API
  const saved = localStorage.getItem('user_coupons')
  if (saved) {
    try {
      const savedCoupons = JSON.parse(saved)
      coupons.value = [...coupons.value, ...savedCoupons]
    } catch (error) {
      console.error('Failed to load saved coupons:', error)
    }
  }
})
</script>

<style scoped>
.coupons-page {
  min-height: 100vh;
  background: #fafafa;
  padding: 20px;
}

.coupons-container {
  max-width: 1200px;
  margin: 0 auto;
}

/* Header */
.coupons-header {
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
  margin-bottom: 24px;
}

.search-bar {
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

/* Coupons Content */
.coupons-content {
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

.coupons-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 20px;
}

/* Coupon Card */
.coupon-card {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  border: 2px solid transparent;
}

.coupon-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
}

.coupon-card.expired {
  opacity: 0.7;
  border-color: #ef4444;
}

.coupon-card.used {
  opacity: 0.7;
  border-color: #f59e0b;
}

.coupon-header {
  background: linear-gradient(135deg, #000 0%, #333 100%);
  color: #fff;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.coupon-discount {
  display: flex;
  align-items: baseline;
  gap: 4px;
}

.discount-value {
  font-size: 32px;
  font-weight: 700;
}

.discount-type {
  font-size: 16px;
  font-weight: 500;
}

.status-badge {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
}

.status-badge.active {
  background: #10b981;
  color: #fff;
}

.status-badge.expired {
  background: #ef4444;
  color: #fff;
}

.status-badge.used {
  background: #f59e0b;
  color: #fff;
}

.coupon-body {
  padding: 20px;
}

.coupon-title {
  font-size: 18px;
  font-weight: 600;
  color: #000;
  margin: 0 0 8px 0;
}

.coupon-description {
  font-size: 14px;
  color: #666;
  margin: 0 0 16px 0;
  line-height: 1.4;
}

.coupon-details {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.detail-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #666;
}

.detail-item svg {
  flex-shrink: 0;
}

.coupon-actions {
  padding: 16px 20px;
  border-top: 1px solid #f0f0f0;
  display: flex;
  gap: 12px;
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
  max-width: 500px;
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

.coupon-form {
  padding: 0 24px 24px 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-size: 14px;
  font-weight: 500;
  color: #000;
}

.form-group input,
.form-group select,
.form-group textarea {
  padding: 12px 16px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  transition: border-color 0.2s ease;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #000;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.form-actions {
  display: flex;
  gap: 12px;
  margin-top: 8px;
}

/* Responsive */
@media (max-width: 768px) {
  .coupons-page {
    padding: 16px;
  }
  
  .coupons-header {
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
  
  .coupons-grid {
    grid-template-columns: 1fr;
  }
  
  .form-row {
    grid-template-columns: 1fr;
  }
  
  .modal-content {
    margin: 20px;
  }
}

/* Dark mode */
@media (prefers-color-scheme: dark) {
  .dark .coupons-page {
    background: #121212;
  }
  
  .dark .coupons-header,
  .dark .stat-card,
  .dark .filter-tabs,
  .dark .search-bar,
  .dark .coupon-card,
  .dark .modal-content {
    background: #1e1e1e;
    border-color: #333;
  }
  
  .dark .page-title,
  .dark .stat-content h3,
  .dark .coupon-title,
  .dark .modal-header h2,
  .dark .form-group label {
    color: #fff;
  }
  
  .dark .stat-content p,
  .dark .search-input::placeholder,
  .dark .coupon-description,
  .dark .detail-item {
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
  
  .dark .form-group input,
  .dark .form-group select,
  .dark .form-group textarea {
    background: #2a2a2a;
    border-color: #444;
    color: #fff;
  }
  
  .dark .form-group input:focus,
  .dark .form-group select:focus,
  .dark .form-group textarea:focus {
    border-color: #fff;
  }
}
</style>
