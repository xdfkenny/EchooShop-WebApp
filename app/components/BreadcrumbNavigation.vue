<template>
  <nav class="breadcrumb-navigation" aria-label="Breadcrumb navigation">
    <ol class="breadcrumb-list">
      <li class="breadcrumb-item">
        <NuxtLink to="/home" class="breadcrumb-link">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <polyline points="9,22 9,12 15,12 15,22" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span class="breadcrumb-text">Home</span>
        </NuxtLink>
      </li>
      
      <li v-for="(item, index) in breadcrumbItems" :key="index" class="breadcrumb-item">
        <svg class="breadcrumb-separator" width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        
        <NuxtLink 
          v-if="item.to && index < breadcrumbItems.length - 1" 
          :to="item.to" 
          class="breadcrumb-link"
        >
          <span class="breadcrumb-text">{{ item.label }}</span>
        </NuxtLink>
        
        <span v-else class="breadcrumb-current">
          <span class="breadcrumb-text">{{ item.label }}</span>
        </span>
      </li>
    </ol>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

interface BreadcrumbItem {
  label: string
  to?: string
}

const route = useRoute()

const breadcrumbItems = computed<BreadcrumbItem[]>(() => {
  const pathSegments = route.path.split('/').filter(segment => segment)
  const items: BreadcrumbItem[] = []

  // Generate breadcrumbs based on route
  pathSegments.forEach((segment, index) => {
    const isLast = index === pathSegments.length - 1
    const path = '/' + pathSegments.slice(0, index + 1).join('/')
    
    // Handle dynamic routes
    if (segment.startsWith('[') && segment.endsWith(']')) {
      const paramName = segment.slice(1, -1)
      const paramValue = route.params[paramName]
      items.push({
        label: paramValue as string || 'Detail',
        to: isLast ? undefined : path
      })
    } else {
      // Map route segments to readable labels
      const labelMap: Record<string, string> = {
        'home': 'Home',
        'products': 'Products',
        'cart': 'Shopping Cart',
        'orders': 'My Orders',
        'account': 'My Account',
        'settings': 'Settings',
        'login': 'Login',
        'register': 'Register',
        'checkout': 'Checkout',
        'coupons': 'Coupons',
        'wishlist': 'Wishlist',
        'reviews': 'Reviews',
        'chat': 'Chat',
        'recommendations': 'Recommendations',
        'categories': 'Categories',
        'collection': 'Collection',
        'product': 'Product',
        'landing': 'Landing'
      }
      
      items.push({
        label: labelMap[segment] || segment.charAt(0).toUpperCase() + segment.slice(1),
        to: isLast ? undefined : path
      })
    }
  })

  return items
})
</script>

<style scoped>
.breadcrumb-navigation {
  padding: 12px 20px;
  background: #f8f9fa;
  border-bottom: 1px solid #e0e0e0;
}

.breadcrumb-list {
  display: flex;
  align-items: center;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 8px;
}

.breadcrumb-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.breadcrumb-link {
  display: flex;
  align-items: center;
  gap: 6px;
  text-decoration: none;
  color: #666;
  font-size: 14px;
  transition: color 0.2s ease;
  padding: 4px 8px;
  border-radius: 4px;
}

.breadcrumb-link:hover {
  color: #000;
  background: rgba(0, 0, 0, 0.05);
}

.breadcrumb-current {
  display: flex;
  align-items: center;
  color: #000;
  font-weight: 600;
  font-size: 14px;
  padding: 4px 8px;
}

.breadcrumb-separator {
  color: #999;
  flex-shrink: 0;
}

.breadcrumb-text {
  white-space: nowrap;
}

/* Responsive */
@media (max-width: 640px) {
  .breadcrumb-navigation {
    padding: 8px 16px;
  }
  
  .breadcrumb-list {
    gap: 4px;
  }
  
  .breadcrumb-link,
  .breadcrumb-current {
    font-size: 13px;
    padding: 2px 4px;
  }
  
  .breadcrumb-link svg,
  .breadcrumb-separator {
    width: 14px;
    height: 14px;
  }
}

/* Dark mode */
@media (prefers-color-scheme: dark) {
  .dark .breadcrumb-navigation {
    background: #1e1e1e;
    border-bottom-color: #333;
  }
  
  .dark .breadcrumb-link {
    color: #ccc;
  }
  
  .dark .breadcrumb-link:hover {
    color: #fff;
    background: rgba(255, 255, 255, 0.1);
  }
  
  .dark .breadcrumb-current {
    color: #fff;
  }
  
  .dark .breadcrumb-separator {
    color: #666;
  }
}
</style>
