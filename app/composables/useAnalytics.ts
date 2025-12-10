import { ref } from 'vue'

interface AnalyticsEvent {
  event: string
  category: string
  action?: string
  label?: string
  value?: number
  timestamp: Date
  userId?: string
  sessionId: string
  page?: string
  referrer?: string
}

interface PageView {
  page: string
  title: string
  timestamp: Date
  userId?: string
  sessionId: string
  referrer?: string
  userAgent?: string
}

export const useAnalytics = () => {
  const events = ref<AnalyticsEvent[]>([])
  const pageViews = ref<PageView[]>([])
  const sessionId = ref(generateSessionId())
  const isEnabled = ref(true)

  // Generate a unique session ID
  function generateSessionId(): string {
    return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
  }

  // Get current user info
  function getUserInfo() {
    try {
      const { user } = useUser()
      return {
        userId: user.value?.id,
        sessionId: sessionId.value
      }
    } catch {
      return {
        sessionId: sessionId.value
      }
    }
  }

  // Track page views
  const trackPageView = (page: string, title?: string) => {
    if (!isEnabled.value) return

    const { userId, sessionId } = getUserInfo()
    const pageView: PageView = {
      page,
      title: title || page,
      timestamp: new Date(),
      userId,
      sessionId,
      referrer: document.referrer,
      userAgent: navigator.userAgent
    }

    pageViews.value.push(pageView)

    // Send to analytics service (in real app, this would be an API call)
    console.log('Page View Tracked:', pageView)

    // Store in localStorage for persistence
    try {
      const stored = localStorage.getItem('analytics_pageViews')
      const allPageViews = stored ? JSON.parse(stored) : []
      allPageViews.push(pageView)
      localStorage.setItem('analytics_pageViews', JSON.stringify(allPageViews.slice(-100))) // Keep last 100
    } catch (error) {
      console.warn('Failed to store page view:', error)
    }
  }

  // Track custom events
  const trackEvent = (
    event: string,
    category: string,
    action?: string,
    label?: string,
    value?: number
  ) => {
    if (!isEnabled.value) return

    const { userId, sessionId } = getUserInfo()
    const analyticsEvent: AnalyticsEvent = {
      event,
      category,
      action,
      label,
      value,
      timestamp: new Date(),
      userId,
      sessionId,
      page: window.location.pathname,
      referrer: document.referrer
    }

    events.value.push(analyticsEvent)

    // Send to analytics service (in real app, this would be an API call)
    console.log('Event Tracked:', analyticsEvent)

    // Store in localStorage for persistence
    try {
      const stored = localStorage.getItem('analytics_events')
      const allEvents = stored ? JSON.parse(stored) : []
      allEvents.push(analyticsEvent)
      localStorage.setItem('analytics_events', JSON.stringify(allEvents.slice(-200))) // Keep last 200
    } catch (error) {
      console.warn('Failed to store event:', error)
    }
  }

  // Track navigation flows
  const trackNavigation = (from: string, to: string, method?: string) => {
    trackEvent('navigation', 'user_flow', method || 'navigate', `${from} -> ${to}`)
  }

  // Track user interactions
  const trackInteraction = (element: string, action: string, context?: string) => {
    trackEvent('interaction', 'user_engagement', action, context ? `${element} - ${context}` : element)
  }

  // Track conversion events
  const trackConversion = (type: string, value?: number, currency?: string) => {
    trackEvent('conversion', 'business', type, currency ? `${value} ${currency}` : undefined, value)
  }

  // Track search queries
  const trackSearch = (query: string, resultsCount?: number, category?: string) => {
    trackEvent('search', 'content_discovery', 'query', query, resultsCount)
    if (category) {
      trackEvent('search', 'content_discovery', 'category_filter', category)
    }
  }

  // Track product interactions
  const trackProduct = (productId: string, action: 'view' | 'add_to_cart' | 'purchase' | 'wishlist', category?: string, price?: number) => {
    trackEvent('product', 'ecommerce', action, category || productId, price)
  }

  // Track checkout funnel
  const trackCheckout = (step: string, option?: string) => {
    trackEvent('checkout', 'ecommerce', step, option)
  }

  // Get user flow data
  const getUserFlow = (userId?: string) => {
    const userEvents = events.value.filter(event => 
      !userId || event.userId === userId
    ).sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime())

    return userEvents.map(event => ({
      timestamp: event.timestamp,
      event: event.event,
      category: event.category,
      action: event.action,
      label: event.label,
      page: event.page
    }))
  }

  // Get popular pages
  const getPopularPages = (limit = 10) => {
    const pageCounts = pageViews.value.reduce((acc, view) => {
      acc[view.page] = (acc[view.page] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    return Object.entries(pageCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, limit)
      .map(([page, count]) => ({ page, count }))
  }

  // Get conversion funnel data
  const getConversionFunnel = () => {
    const funnelSteps = [
      'product_view',
      'add_to_cart',
      'checkout_start',
      'checkout_complete'
    ]

    return funnelSteps.map(step => {
      const count = events.value.filter(event => 
        event.category === 'ecommerce' && 
        event.action === step
      ).length

      return { step, count }
    })
  }

  // Export analytics data
  const exportData = () => {
    return {
      events: events.value,
      pageViews: pageViews.value,
      sessionId: sessionId.value,
      exportedAt: new Date()
    }
  }

  // Clear analytics data
  const clearData = () => {
    events.value = []
    pageViews.value = []
    sessionId.value = generateSessionId()
    
    try {
      localStorage.removeItem('analytics_events')
      localStorage.removeItem('analytics_pageViews')
    } catch (error) {
      console.warn('Failed to clear analytics data:', error)
    }
  }

  // Load stored data on initialization
  const loadStoredData = () => {
    try {
      const storedEvents = localStorage.getItem('analytics_events')
      const storedPageViews = localStorage.getItem('analytics_pageViews')
      
      if (storedEvents) {
        events.value = JSON.parse(storedEvents)
      }
      
      if (storedPageViews) {
        pageViews.value = JSON.parse(storedPageViews)
      }
    } catch (error) {
      console.warn('Failed to load stored analytics data:', error)
    }
  }

  // Initialize
  loadStoredData()

  return {
    events: readonly(events),
    pageViews: readonly(pageViews),
    sessionId: readonly(sessionId),
    isEnabled,
    trackPageView,
    trackEvent,
    trackNavigation,
    trackInteraction,
    trackConversion,
    trackSearch,
    trackProduct,
    trackCheckout,
    getUserFlow,
    getPopularPages,
    getConversionFunnel,
    exportData,
    clearData
  }
}
