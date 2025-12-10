import { ref, onMounted, onUnmounted } from 'vue'

interface KeyboardShortcut {
  key: string
  ctrlKey?: boolean
  shiftKey?: boolean
  altKey?: boolean
  metaKey?: boolean
  action: () => void
  description: string
  category: 'navigation' | 'search' | 'cart' | 'account' | 'general'
}

export const useKeyboardNavigation = () => {
  const shortcuts = ref<KeyboardShortcut[]>([])
  const isEnabled = ref(true)
  const showHelp = ref(false)

  // Default keyboard shortcuts
  const defaultShortcuts: KeyboardShortcut[] = [
    // Navigation shortcuts
    {
      key: 'h',
      action: () => navigateTo('/home'),
      description: 'Go to Home',
      category: 'navigation'
    },
    {
      key: 'p',
      action: () => navigateTo('/products'),
      description: 'Go to Products',
      category: 'navigation'
    },
    {
      key: 'c',
      ctrlKey: true,
      action: () => navigateTo('/cart'),
      description: 'Go to Cart',
      category: 'cart'
    },
    {
      key: 'a',
      action: () => navigateTo('/account'),
      description: 'Go to Account',
      category: 'account'
    },
    {
      key: 'o',
      action: () => navigateTo('/orders'),
      description: 'Go to Orders',
      category: 'account'
    },
    {
      key: 'w',
      action: () => navigateTo('/wishlist'),
      description: 'Go to Wishlist',
      category: 'account'
    },
    
    // Search shortcuts
    {
      key: '/',
      action: () => focusSearch(),
      description: 'Focus Search',
      category: 'search'
    },
    {
      key: 's',
      ctrlKey: true,
      action: () => focusSearch(),
      description: 'Focus Search',
      category: 'search'
    },
    
    // General shortcuts
    {
      key: '?',
      action: () => toggleHelp(),
      description: 'Show Keyboard Shortcuts',
      category: 'general'
    },
    {
      key: 'Escape',
      action: () => closeModals(),
      description: 'Close Modals/Dialogs',
      category: 'general'
    },
    {
      key: 'g',
      ctrlKey: true,
      action: () => navigateTo('/'),
      description: 'Go to Homepage',
      category: 'navigation'
    },
    
    // Cart shortcuts
    {
      key: 'Enter',
      ctrlKey: true,
      action: () => quickAddToCart(),
      description: 'Quick Add to Cart',
      category: 'cart'
    }
  ]

  // Initialize default shortcuts
  const initializeShortcuts = () => {
    shortcuts.value = [...defaultShortcuts]
  }

  // Add custom shortcut
  const addShortcut = (shortcut: KeyboardShortcut) => {
    shortcuts.value.push(shortcut)
  }

  // Remove shortcut by key combination
  const removeShortcut = (key: string, ctrlKey = false, shiftKey = false, altKey = false, metaKey = false) => {
    shortcuts.value = shortcuts.value.filter(s => 
      !(s.key === key && 
        s.ctrlKey === ctrlKey && 
        s.shiftKey === shiftKey && 
        s.altKey === altKey && 
        s.metaKey === metaKey)
    )
  }

  // Handle keyboard events
  const handleKeyDown = (event: KeyboardEvent) => {
    if (!isEnabled.value) return

    // Don't trigger shortcuts when typing in input fields
    const target = event.target as HTMLElement
    if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.contentEditable === 'true') {
      // Allow some shortcuts even in input fields
      if (event.key === 'Escape' || (event.ctrlKey && event.key === 's')) {
        // These are allowed
      } else {
        return
      }
    }

    // Find matching shortcut
    const matchingShortcut = shortcuts.value.find(shortcut => {
      return (
        shortcut.key.toLowerCase() === event.key.toLowerCase() &&
        !!shortcut.ctrlKey === !!event.ctrlKey &&
        !!shortcut.shiftKey === !!event.shiftKey &&
        !!shortcut.altKey === !!event.altKey &&
        !!shortcut.metaKey === !!event.metaKey
      )
    })

    if (matchingShortcut) {
      event.preventDefault()
      event.stopPropagation()
      matchingShortcut.action()
    }
  }

  // Helper functions
  const focusSearch = () => {
    const searchInput = document.querySelector('input[type="search"], input[placeholder*="Search"]') as HTMLInputElement
    if (searchInput) {
      searchInput.focus()
      searchInput.select()
    } else {
      navigateTo('/products?focus=search')
    }
  }

  const toggleHelp = () => {
    showHelp.value = !showHelp.value
  }

  const closeModals = () => {
    // Close any open modals or dialogs
    const modals = document.querySelectorAll('[role="dialog"], .modal, .dialog')
    modals.forEach(modal => {
      const closeButton = modal.querySelector('button[aria-label*="Close"], .close-button') as HTMLButtonElement
      if (closeButton) {
        closeButton.click()
      }
    })
    
    // Also close any dropdowns
    const dropdowns = document.querySelectorAll('.dropdown.show, [aria-expanded="true"]')
    dropdowns.forEach(dropdown => {
      const element = dropdown as HTMLElement
      element.click()
    })
  }

  const quickAddToCart = () => {
    // Find the first "Add to Cart" button and click it
    const addToCartButton = document.querySelector('button[aria-label*="Add to Cart"], button:has-text("Add to Cart")') as HTMLButtonElement
    if (addToCartButton) {
      addToCartButton.click()
    }
  }

  // Get shortcuts by category
  const getShortcutsByCategory = (category: KeyboardShortcut['category']) => {
    return shortcuts.value.filter(shortcut => shortcut.category === category)
  }

  // Get all shortcuts grouped by category
  const getGroupedShortcuts = () => {
    const grouped: Record<string, KeyboardShortcut[]> = {}
    
    shortcuts.value.forEach(shortcut => {
      if (!grouped[shortcut.category]) {
        grouped[shortcut.category] = []
      }
      grouped[shortcut.category].push(shortcut)
    })
    
    return grouped
  }

  // Format shortcut key for display
  const formatShortcutKey = (shortcut: KeyboardShortcut) => {
    const parts = []
    
    if (shortcut.ctrlKey) parts.push('Ctrl')
    if (shortcut.shiftKey) parts.push('Shift')
    if (shortcut.altKey) parts.push('Alt')
    if (shortcut.metaKey) parts.push('Cmd')
    
    parts.push(shortcut.key === ' ' ? 'Space' : shortcut.key.toUpperCase())
    
    return parts.join(' + ')
  }

  // Enable/disable keyboard navigation
  const enable = () => {
    isEnabled.value = true
  }

  const disable = () => {
    isEnabled.value = false
  }

  // Lifecycle hooks
  onMounted(() => {
    initializeShortcuts()
    document.addEventListener('keydown', handleKeyDown)
  })

  onUnmounted(() => {
    document.removeEventListener('keydown', handleKeyDown)
  })

  return {
    shortcuts: readonly(shortcuts),
    isEnabled: readonly(isEnabled),
    showHelp,
    addShortcut,
    removeShortcut,
    getShortcutsByCategory,
    getGroupedShortcuts,
    formatShortcutKey,
    enable,
    disable,
    toggleHelp
  }
}
