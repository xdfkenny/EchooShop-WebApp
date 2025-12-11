import { ref, computed } from 'vue'
import { apiService } from '~/services/apiService'
import { useAuthStore } from '~/stores/authStore'
import type { 
  Order, 
  OrderStatus, 
  PaymentStatus, 
  QueryOrderDto,
  CreateOrderDto 
} from '~/types/api'

// Order state management
const orders = ref<Order[]>([])
const currentOrder = ref<Order | null>(null)
const isLoading = ref(false)
const error = ref<string | null>(null)
const pagination = ref({
  page: 1,
  limit: 20,
  total: 0,
  totalPages: 0
})

// Computed properties
const getOrders = computed(() => orders.value)
const getCurrentOrder = computed(() => currentOrder.value)
const getIsLoading = computed(() => isLoading.value)
const getError = computed(() => error.value)
const getPagination = computed(() => pagination.value)

// Order status options
const orderStatuses: OrderStatus[] = [
  'pending',
  'confirmed', 
  'preparing',
  'ready',
  'completed',
  'cancelled',
  'refunded'
]

const paymentStatuses: PaymentStatus[] = [
  'pending',
  'paid',
  'partial',
  'refunded',
  'failed'
]

// Main orders function
export function useOrders() {
  const authStore = useAuthStore()
  
  // Load orders with filters
  async function loadOrders(params: QueryOrderDto = {}) {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await apiService.getOrders(params)
      orders.value = response.orders
      pagination.value = {
        page: params.page || 1,
        limit: params.limit || 20,
        total: response.total,
        totalPages: Math.ceil(response.total / (params.limit || 20))
      }
      
      return response
    } catch (err: any) {
      error.value = err.message || 'Failed to load orders'
      throw err
    } finally {
      isLoading.value = false
    }
  }
  
  // Get order by ID
  async function getOrderById(orderId: string): Promise<Order | null> {
    isLoading.value = true
    error.value = null
    
    try {
      const order = await apiService.getOrder(orderId)
      currentOrder.value = order
      return order
    } catch (err: any) {
      error.value = err.message || 'Failed to load order'
      return null
    } finally {
      isLoading.value = false
    }
  }
  
  // Create new order
  async function createOrder(orderData: CreateOrderDto): Promise<Order> {
    isLoading.value = true
    error.value = null
    
    try {
      const order = await apiService.createOrder(orderData)
      orders.value.unshift(order)
      return order
    } catch (err: any) {
      error.value = err.message || 'Failed to create order'
      throw err
    } finally {
      isLoading.value = false
    }
  }
  
  // Update order
  async function updateOrder(orderId: string, orderData: Partial<Order>): Promise<Order> {
    isLoading.value = true
    error.value = null
    
    try {
      const updatedOrder = await apiService.updateOrder(orderId, orderData)
      
      // Update in the list
      const index = orders.value.findIndex(o => o.id === orderId)
      if (index !== -1) {
        orders.value[index] = updatedOrder
      }
      
      // Update current order if it's the same
      if (currentOrder.value?.id === orderId) {
        currentOrder.value = updatedOrder
      }
      
      return updatedOrder
    } catch (err: any) {
      error.value = err.message || 'Failed to update order'
      throw err
    } finally {
      isLoading.value = false
    }
  }
  
  // Settle order (complete payment)
  async function settleOrder(orderId: string, paymentData: {
    paymentMethodId?: string
    amount?: number
    notes?: string
  }): Promise<Order> {
    isLoading.value = true
    error.value = null
    
    try {
      const updatedOrder = await apiService.settleOrder(orderId, paymentData)
      
      // Update in the list
      const index = orders.value.findIndex(o => o.id === orderId)
      if (index !== -1) {
        orders.value[index] = updatedOrder
      }
      
      // Update current order if it's the same
      if (currentOrder.value?.id === orderId) {
        currentOrder.value = updatedOrder
      }
      
      return updatedOrder
    } catch (err: any) {
      error.value = err.message || 'Failed to settle order'
      throw err
    } finally {
      isLoading.value = false
    }
  }
  
  // Get customer orders (for current user)
  async function getMyOrders(params: Partial<QueryOrderDto> = {}) {
    if (!authStore.currentUser) {
      throw new Error('User not authenticated')
    }
    
    return loadOrders({
      customerId: authStore.currentUser.id,
      ...params
    })
  }
  
  // Filter orders by status
  async function getOrdersByStatus(status: OrderStatus, params: Partial<QueryOrderDto> = {}) {
    return loadOrders({
      status,
      ...params
    })
  }
  
  // Filter orders by payment status
  async function getOrdersByPaymentStatus(paymentStatus: PaymentStatus, params: Partial<QueryOrderDto> = {}) {
    // Note: paymentStatus filtering would need to be implemented server-side
    return loadOrders({
      ...params
    })
  }
  
  // Search orders
  async function searchOrders(query: string, params: Partial<QueryOrderDto> = {}) {
    // Note: search functionality would need to be implemented server-side
    return loadOrders({
      ...params
    })
  }
  
  // Get order statistics
  function getOrderStats(ordersList: Order[] = orders.value) {
    const stats = {
      total: ordersList.length,
      byStatus: {} as Record<OrderStatus, number>,
      byPaymentStatus: {} as Record<PaymentStatus, number>,
      totalRevenue: 0,
      pendingRevenue: 0,
      completedOrders: 0,
      cancelledOrders: 0
    }
    
    // Initialize counters
    orderStatuses.forEach(status => {
      stats.byStatus[status] = 0
    })
    
    paymentStatuses.forEach(status => {
      stats.byPaymentStatus[status] = 0
    })
    
    ordersList.forEach(order => {
      // Count by status
      stats.byStatus[order.status]++
      stats.byPaymentStatus[order.paymentStatus]++
      
      // Calculate revenue
      if (order.paymentStatus === 'paid' || order.paymentStatus === 'partial') {
        stats.totalRevenue += order.total
      } else if (order.paymentStatus === 'pending') {
        stats.pendingRevenue += order.total
      }
      
      // Count completed/cancelled
      if (order.status === 'completed') {
        stats.completedOrders++
      } else if (order.status === 'cancelled' || order.status === 'refunded') {
        stats.cancelledOrders++
      }
    })
    
    return stats
  }
  
  // Format order status
  function formatOrderStatus(status: OrderStatus): string {
    const statusMap: Record<OrderStatus, string> = {
      pending: 'Pending',
      confirmed: 'Confirmed',
      preparing: 'Preparing',
      ready: 'Ready',
      completed: 'Completed',
      cancelled: 'Cancelled',
      refunded: 'Refunded'
    }
    
    return statusMap[status] || status
  }
  
  // Format payment status
  function formatPaymentStatus(status: PaymentStatus): string {
    const statusMap: Record<PaymentStatus, string> = {
      pending: 'Pending',
      paid: 'Paid',
      partial: 'Partially Paid',
      refunded: 'Refunded',
      failed: 'Failed'
    }
    
    return statusMap[status] || status
  }
  
  // Get status color for UI
  function getStatusColor(status: OrderStatus | PaymentStatus): string {
    const colorMap: Record<string, string> = {
      // Order statuses
      pending: 'yellow',
      confirmed: 'blue',
      preparing: 'purple',
      ready: 'indigo',
      completed: 'green',
      cancelled: 'red',
      refunded: 'orange',
      
      // Payment statuses
      paid: 'green',
      partial: 'yellow',
      failed: 'red'
    }
    
    return colorMap[status] || 'gray'
  }
  
  // Check if order can be modified
  function canModifyOrder(order: Order): boolean {
    return ['pending', 'confirmed'].includes(order.status)
  }
  
  // Check if order can be cancelled
  function canCancelOrder(order: Order): boolean {
    return ['pending', 'confirmed', 'preparing'].includes(order.status)
  }
  
  // Check if order is complete
  function isOrderComplete(order: Order): boolean {
    return order.status === 'completed' && order.paymentStatus === 'paid'
  }
  
  // Get order timeline for tracking
  function getOrderTimeline(order: Order): Array<{
    status: string
    label: string
    completed: boolean
    timestamp?: string
  }> {
    const timeline = [
      { status: 'pending', label: 'Order Placed', completed: true, timestamp: order.createdAt },
      { status: 'confirmed', label: 'Order Confirmed', completed: false },
      { status: 'preparing', label: 'Preparing', completed: false },
      { status: 'ready', label: 'Ready for Pickup', completed: false },
      { status: 'completed', label: 'Completed', completed: false }
    ]
    
    // Mark completed statuses
    const statusIndex = timeline.findIndex(item => item.status === order.status)
    if (statusIndex !== -1) {
      for (let i = 0; i <= statusIndex; i++) {
        timeline[i].completed = true
      }
    }
    
    // Handle cancelled orders
    if (order.status === 'cancelled' || order.status === 'refunded') {
      timeline.push({
        status: order.status,
        label: order.status === 'cancelled' ? 'Cancelled' : 'Refunded',
        completed: true,
        timestamp: order.updatedAt
      })
    }
    
    return timeline
  }
  
  // Clear error
  function clearError() {
    error.value = null
  }
  
  // Reset state
  function resetState() {
    orders.value = []
    currentOrder.value = null
    error.value = null
    pagination.value = {
      page: 1,
      limit: 20,
      total: 0,
      totalPages: 0
    }
  }
  
  return {
    // State
    orders: getOrders,
    currentOrder: getCurrentOrder,
    isLoading: getIsLoading,
    error: getError,
    pagination: getPagination,
    
    // Constants
    orderStatuses,
    paymentStatuses,
    
    // Actions
    loadOrders,
    getOrderById,
    createOrder,
    updateOrder,
    settleOrder,
    getMyOrders,
    getOrdersByStatus,
    getOrdersByPaymentStatus,
    searchOrders,
    
    // Utilities
    getOrderStats,
    formatOrderStatus,
    formatPaymentStatus,
    getStatusColor,
    canModifyOrder,
    canCancelOrder,
    isOrderComplete,
    getOrderTimeline,
    clearError,
    resetState
  }
}

// Export order utility functions
export function formatOrderNumber(order: Order): string {
  return `#${order.orderNumber}`
}

export function formatOrderDate(order: Order): string {
  return new Date(order.createdAt).toLocaleDateString()
}

export function formatOrderTime(order: Order): string {
  return new Date(order.createdAt).toLocaleTimeString()
}

export function formatOrderTotal(order: Order, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency
  }).format(order.total)
}

export function getCustomerName(order: Order): string {
  return order.customer.name
}

export function getOrderItemCount(order: Order): number {
  return order.items.length
}

export function getOrderQuantityTotal(order: Order): number {
  return order.items.reduce((total, item) => total + item.quantity, 0)
}
