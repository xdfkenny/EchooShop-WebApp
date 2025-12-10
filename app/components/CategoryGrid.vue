<template>
  <div class="category-grid-section">
    <div v-if="showHeader" class="section-header">
      <h2 class="section-title">{{ title }}</h2>
      <BaseButton v-if="showViewAll" variant="outline" size="sm" @click="viewAllCategories">
        View All
      </BaseButton>
    </div>
    
    <div v-if="categories.length === 0" class="empty-state">
      <div class="empty-icon">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
          <path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </div>
      <h3>No categories available</h3>
      <p>Categories will appear here once they are added</p>
    </div>
    
    <div v-else class="category-grid" :class="{ 'compact': compact }">
      <div 
        v-for="category in displayedCategories" 
        :key="category.id"
        class="category-card"
        @click="navigateToCategory(category)"
      >
        <div class="category-image">
          <img 
            :src="category.image || '/placeholder.png'" 
            :alt="category.name"
            @error="handleImageError"
          />
          <div class="category-overlay">
            <div class="category-info-overlay">
              <h3>{{ category.name }}</h3>
              <p>{{ category.productCount }} products</p>
            </div>
          </div>
        </div>
        <div class="category-content">
          <h3 class="category-name">{{ category.name }}</h3>
          <p class="category-description">{{ category.description }}</p>
          <div class="category-stats">
            <span class="product-count">{{ category.productCount }} products</span>
            <span :class="['status-badge', category.status]">
              {{ category.status }}
            </span>
          </div>
        </div>
      </div>
    </div>
    
    <div v-if="hasMoreCategories && showViewMore" class="view-more-container">
      <BaseButton variant="outline" @click="showAll = !showAll">
        {{ showAll ? 'Show Less' : `View All Categories (${categories.length})` }}
      </BaseButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

interface Category {
  id: string | number
  name: string
  description: string
  image: string
  productCount: number
  status: 'active' | 'inactive' | 'draft'
  parentId?: string | number | null
}

interface Props {
  categories: Category[]
  title?: string
  limit?: number
  compact?: boolean
  showHeader?: boolean
  showViewAll?: boolean
  showViewMore?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  title: 'Categories',
  limit: 8,
  compact: false,
  showHeader: true,
  showViewAll: true,
  showViewMore: false
})

const showAll = ref(false)

const displayedCategories = computed(() => {
  if (props.showViewMore && !showAll.value) {
    return props.categories.slice(0, props.limit)
  }
  return props.categories
})

const hasMoreCategories = computed(() => {
  return props.categories.length > props.limit
})

function handleImageError(event: Event) {
  const img = event.target as HTMLImageElement
  img.src = '/placeholder.png'
}

function navigateToCategory(category: Category) {
  navigateTo(`/products?category=${category.id}`)
}

function viewAllCategories() {
  navigateTo('/categories')
}
</script>

<style scoped>
.category-grid-section {
  margin: 24px 0;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.section-title {
  font-size: 24px;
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
  margin: 0;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.category-grid.compact {
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}

.category-card {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  border: 1px solid #e0e0e0;
}

.category-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  border-color: #000;
}

.category-image {
  position: relative;
  height: 180px;
  overflow: hidden;
}

.category-grid.compact .category-image {
  height: 120px;
}

.category-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.category-card:hover .category-image img {
  transform: scale(1.05);
}

.category-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.7) 100%);
  opacity: 0;
  transition: opacity 0.3s ease;
  display: flex;
  align-items: flex-end;
  padding: 16px;
}

.category-card:hover .category-overlay {
  opacity: 1;
}

.category-info-overlay {
  color: #fff;
}

.category-info-overlay h3 {
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 4px 0;
}

.category-info-overlay p {
  font-size: 14px;
  margin: 0;
  opacity: 0.9;
}

.category-content {
  padding: 16px;
}

.category-grid.compact .category-content {
  padding: 12px;
}

.category-name {
  font-size: 16px;
  font-weight: 600;
  color: #000;
  margin: 0 0 8px 0;
  line-height: 1.3;
}

.category-grid.compact .category-name {
  font-size: 14px;
  margin-bottom: 4px;
}

.category-description {
  font-size: 14px;
  color: #666;
  margin: 0 0 12px 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.category-grid.compact .category-description {
  font-size: 12px;
  margin-bottom: 8px;
  -webkit-line-clamp: 1;
}

.category-stats {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.product-count {
  font-size: 13px;
  color: #666;
}

.category-grid.compact .product-count {
  font-size: 12px;
}

.status-badge {
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
}

.status-badge.active {
  background: #10b981;
  color: #fff;
}

.status-badge.inactive {
  background: #ef4444;
  color: #fff;
}

.status-badge.draft {
  background: #f59e0b;
  color: #fff;
}

.view-more-container {
  text-align: center;
  margin-top: 20px;
}

/* Responsive */
@media (max-width: 768px) {
  .category-grid {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 16px;
  }
  
  .category-grid.compact {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 12px;
  }
  
  .section-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
}

@media (max-width: 480px) {
  .category-grid {
    grid-template-columns: 1fr;
  }
  
  .category-grid.compact {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Dark mode */
@media (prefers-color-scheme: dark) {
  .section-title {
    color: #fff;
  }
  
  .category-card {
    background: #1e1e1e;
    border-color: #333;
  }
  
  .category-card:hover {
    border-color: #444;
  }
  
  .category-name {
    color: #fff;
  }
  
  .category-description {
    color: #ccc;
  }
  
  .product-count {
    color: #ccc;
  }
  
  .empty-state h3 {
    color: #fff;
  }
}
</style>
