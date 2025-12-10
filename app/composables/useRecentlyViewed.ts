import { ref } from 'vue'

export interface RecentlyViewedProduct {
  id: string | number
  name: string
  price: number
  image: string
  category?: string
  viewedAt: Date
}

const recentlyViewed = ref<RecentlyViewedProduct[]>([])

const MAX_RECENTLY_VIEWED = 10

export function useRecentlyViewed() {
  function addToRecentlyViewed(product: Omit<RecentlyViewedProduct, 'viewedAt'>) {
    const existingIndex = recentlyViewed.value.findIndex(p => p.id === product.id)
    
    if (existingIndex > -1) {
      // Move to front and update timestamp
      const existing = recentlyViewed.value[existingIndex]
      if (existing) {
        recentlyViewed.value.splice(existingIndex, 1)
        existing.viewedAt = new Date()
        recentlyViewed.value.unshift(existing)
      }
    } else {
      // Add new product
      recentlyViewed.value.unshift({
        ...product,
        viewedAt: new Date()
      })
    }
    
    // Keep only the most recent items
    if (recentlyViewed.value.length > MAX_RECENTLY_VIEWED) {
      recentlyViewed.value = recentlyViewed.value.slice(0, MAX_RECENTLY_VIEWED)
    }
    
    // Save to localStorage
    saveToStorage()
  }
  
  function removeFromRecentlyViewed(productId: string | number) {
    const index = recentlyViewed.value.findIndex(p => p.id === productId)
    if (index > -1) {
      recentlyViewed.value.splice(index, 1)
      saveToStorage()
    }
  }
  
  function clearRecentlyViewed() {
    recentlyViewed.value = []
    saveToStorage()
  }
  
  function getRecentlyViewed(limit?: number) {
    return limit ? recentlyViewed.value.slice(0, limit) : recentlyViewed.value
  }
  
  function saveToStorage() {
    try {
      localStorage.setItem('recently_viewed', JSON.stringify(recentlyViewed.value))
    } catch (error) {
      console.warn('Failed to save recently viewed products:', error)
    }
  }
  
  function loadFromStorage() {
    try {
      const stored = localStorage.getItem('recently_viewed')
      if (stored) {
        const parsed = JSON.parse(stored)
        recentlyViewed.value = parsed.map((item: any) => ({
          ...item,
          viewedAt: new Date(item.viewedAt)
        }))
      }
    } catch (error) {
      console.warn('Failed to load recently viewed products:', error)
    }
  }
  
  // Initialize on load
  loadFromStorage()
  
  return {
    recentlyViewed: readonly(recentlyViewed),
    addToRecentlyViewed,
    removeFromRecentlyViewed,
    clearRecentlyViewed,
    getRecentlyViewed
  }
}
