<template>
  <div class="skip-navigation">
    <a 
      v-for="link in skipLinks" 
      :key="link.id"
      :href="link.target"
      class="skip-link"
      @click="handleSkipClick(link)"
    >
      {{ link.label }}
    </a>
  </div>
</template>

<script setup lang="ts">
interface SkipLink {
  id: string
  label: string
  target: string
  description?: string
}

const skipLinks: SkipLink[] = [
  {
    id: 'skip-to-main',
    label: 'Skip to main content',
    target: '#main-content',
    description: 'Jump directly to the main content area'
  },
  {
    id: 'skip-to-navigation',
    label: 'Skip to navigation',
    target: '#main-navigation',
    description: 'Jump directly to the main navigation menu'
  },
  {
    id: 'skip-to-search',
    label: 'Skip to search',
    target: '#search-input',
    description: 'Jump directly to the search functionality'
  },
  {
    id: 'skip-to-footer',
    label: 'Skip to footer',
    target: '#main-footer',
    description: 'Jump directly to the footer section'
  }
]

const handleSkipClick = (link: SkipLink) => {
  const target = document.querySelector(link.target)
  if (target) {
    // Remove focus from the skip link
    const skipLink = document.querySelector(`[href="${link.target}"]`) as HTMLElement
    if (skipLink) {
      skipLink.blur()
    }
    
    // Focus the target element
    const focusableElement = target as HTMLElement
    if (focusableElement.tabIndex >= 0) {
      focusableElement.focus()
    } else {
      // If the element isn't focusable, make it temporarily focusable
      focusableElement.tabIndex = -1
      focusableElement.focus()
      focusableElement.removeAttribute('tabindex')
    }
    
    // Scroll the element into view
    target.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
    
    // Announce to screen readers
    announceToScreenReader(`Navigated to ${link.label.toLowerCase()}`)
  }
}

const announceToScreenReader = (message: string) => {
  // Create a temporary element for screen reader announcements
  const announcement = document.createElement('div')
  announcement.setAttribute('aria-live', 'polite')
  announcement.setAttribute('aria-atomic', 'true')
  announcement.className = 'sr-only'
  announcement.textContent = message
  
  document.body.appendChild(announcement)
  
  // Remove after announcement
  setTimeout(() => {
    document.body.removeChild(announcement)
  }, 1000)
}
</script>

<style scoped>
.skip-navigation {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9999;
}

.skip-link {
  position: absolute;
  top: -40px;
  left: 6px;
  background: #000;
  color: #fff;
  padding: 8px 16px;
  text-decoration: none;
  border-radius: 0 0 4px 4px;
  font-size: 14px;
  font-weight: 600;
  transition: top 0.3s ease;
  white-space: nowrap;
  border: 2px solid #fff;
  border-top: none;
}

.skip-link:focus {
  top: 0;
  outline: none;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
}

.skip-link:hover {
  background: #333;
  text-decoration: underline;
}

/* Screen reader only class */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  .skip-link {
    background: #fff;
    color: #000;
    border-color: #000;
  }
  
  .skip-link:hover {
    background: #f0f0f0;
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .skip-link {
    border-width: 3px;
    font-weight: 700;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .skip-link {
    transition: none;
  }
}
</style>
