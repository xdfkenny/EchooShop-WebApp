import { ref } from 'vue'

export interface Notification {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title?: string
  message: string
  duration?: number
  action?: {
    label: string
    handler: () => void
  }
}

const notifications = ref<Notification[]>([])

export function useNotifications() {
  function addNotification(notification: Omit<Notification, 'id'>) {
    const id = Date.now().toString() + Math.random().toString(36).substr(2, 9)
    const newNotification: Notification = {
      ...notification,
      id,
      duration: notification.duration ?? 5000
    }
    
    notifications.value.push(newNotification)
    
    // Auto-remove after duration
    if (newNotification.duration && newNotification.duration > 0) {
      setTimeout(() => {
        removeNotification(id)
      }, newNotification.duration)
    }
    
    return id
  }
  
  function removeNotification(id: string) {
    const index = notifications.value.findIndex(n => n.id === id)
    if (index > -1) {
      notifications.value.splice(index, 1)
    }
  }
  
  function clearNotifications() {
    notifications.value = []
  }
  
  // Convenience methods
  function showSuccess(message: string, title?: string) {
    return addNotification({ type: 'success', message, title })
  }
  
  function showError(message: string, title?: string) {
    return addNotification({ type: 'error', message, title, duration: 8000 })
  }
  
  function showWarning(message: string, title?: string) {
    return addNotification({ type: 'warning', message, title })
  }
  
  function showInfo(message: string, title?: string) {
    return addNotification({ type: 'info', message, title })
  }
  
  // Order-specific notifications
  function showOrderUpdate(orderId: string, status: string) {
    const statusMessages: Record<string, string> = {
      'processing': 'Your order is being processed',
      'shipped': 'Your order has been shipped',
      'delivered': 'Your order has been delivered',
      'cancelled': 'Your order has been cancelled'
    }
    
    return showInfo(
      statusMessages[status] || `Order ${orderId} status updated to ${status}`,
      `Order Update: ${orderId}`
    )
  }
  
  function showCartUpdate(action: 'added' | 'removed' | 'updated', productName: string) {
    const messages = {
      added: `${productName} added to cart`,
      removed: `${productName} removed from cart`,
      updated: `${productName} quantity updated`
    }
    
    return showSuccess(messages[action])
  }
  
  function showWishlistUpdate(action: 'added' | 'removed', productName: string) {
    const messages = {
      added: `${productName} added to wishlist`,
      removed: `${productName} removed from wishlist`
    }
    
    return showSuccess(messages[action])
  }
  
  return {
    notifications: readonly(notifications),
    addNotification,
    removeNotification,
    clearNotifications,
    showSuccess,
    showError,
    showWarning,
    showInfo,
    showOrderUpdate,
    showCartUpdate,
    showWishlistUpdate
  }
}
