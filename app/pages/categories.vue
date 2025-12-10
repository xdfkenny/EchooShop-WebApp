<template>
  <div class="categories-page">
    <div class="categories-container">
      <!-- Header -->
      <header class="categories-header">
        <div class="header-content">
          <div class="header-left">
            <BaseButton variant="ghost" @click="$router.go(-1)">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              Back
            </BaseButton>
            <h1 class="page-title">Product Categories</h1>
          </div>
          <div class="header-actions">
            <BaseButton @click="showAddCategoryModal = true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              Add Category
            </BaseButton>
          </div>
        </div>
      </header>

      <!-- Search and Filter -->
      <div class="search-section">
        <div class="search-bar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" class="search-icon">
            <circle cx="11" cy="11" r="8" stroke="currentColor" stroke-width="2"/>
            <path d="M21 21l-4.35-4.35" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Search categories..."
            class="search-input"
          />
        </div>
        <div class="view-toggle">
          <button 
            :class="['view-btn', { active: viewMode === 'grid' }]"
            @click="viewMode = 'grid'"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="7" height="7" stroke="currentColor" stroke-width="2"/>
              <rect x="14" y="3" width="7" height="7" stroke="currentColor" stroke-width="2"/>
              <rect x="14" y="14" width="7" height="7" stroke="currentColor" stroke-width="2"/>
              <rect x="3" y="14" width="7" height="7" stroke="currentColor" stroke-width="2"/>
            </svg>
          </button>
          <button 
            :class="['view-btn', { active: viewMode === 'list' }]"
            @click="viewMode = 'list'"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <line x1="8" y1="6" x2="21" y2="6" stroke="currentColor" stroke-width="2"/>
              <line x1="8" y1="12" x2="21" y2="12" stroke="currentColor" stroke-width="2"/>
              <line x1="8" y1="18" x2="21" y2="18" stroke="currentColor" stroke-width="2"/>
              <line x1="3" y1="6" x2="3.01" y2="6" stroke="currentColor" stroke-width="2"/>
              <line x1="3" y1="12" x2="3.01" y2="12" stroke="currentColor" stroke-width="2"/>
              <line x1="3" y1="18" x2="3.01" y2="18" stroke="currentColor" stroke-width="2"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- Categories Stats -->
      <div class="stats-overview">
        <div class="stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="stat-content">
            <h3>{{ totalCategories }}</h3>
            <p>Total Categories</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="stat-content">
            <h3>{{ totalProducts }}</h3>
            <p>Total Products</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="stat-content">
            <h3>{{ activeCategories }}</h3>
            <p>Active Categories</p>
          </div>
        </div>
      </div>

      <!-- Categories Content -->
      <div class="categories-content">
        <div v-if="filteredCategories.length === 0" class="empty-state">
          <div class="empty-icon">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
              <path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <h3>No categories found</h3>
          <p>{{ searchQuery ? 'Try adjusting your search terms' : 'Start by adding your first category' }}</p>
          <BaseButton v-if="!searchQuery" @click="showAddCategoryModal = true">
            Add First Category
          </BaseButton>
        </div>

        <!-- Grid View -->
        <div v-else-if="viewMode === 'grid'" class="categories-grid">
          <div 
            v-for="category in filteredCategories" 
            :key="category.id"
            class="category-card"
            @click="viewCategory(category)"
          >
            <div class="category-image">
              <img 
                :src="category.image" 
                :alt="category.name"
                @error="handleImageError"
              />
              <div class="category-overlay">
                <div class="category-actions">
                  <BaseButton 
                    variant="ghost" 
                    size="sm"
                    @click.stop="editCategory(category)"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                  </BaseButton>
                  <BaseButton 
                    variant="ghost" 
                    size="sm"
                    @click.stop="deleteCategory(category)"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                  </BaseButton>
                </div>
              </div>
            </div>
            <div class="category-info">
              <h3 class="category-name">{{ category.name }}</h3>
              <p class="category-description">{{ category.description }}</p>
              <div class="category-stats">
                <span class="stat-item">{{ category.productCount }} products</span>
                <span :class="['status-badge', category.status]">
                  {{ category.status }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- List View -->
        <div v-else class="categories-list">
          <div 
            v-for="category in filteredCategories" 
            :key="category.id"
            class="category-list-item"
          >
            <div class="category-list-image">
              <img 
                :src="category.image" 
                :alt="category.name"
                @error="handleImageError"
              />
            </div>
            <div class="category-list-info">
              <h3 class="category-name">{{ category.name }}</h3>
              <p class="category-description">{{ category.description }}</p>
              <div class="category-stats">
                <span class="stat-item">{{ category.productCount }} products</span>
                <span class="stat-item">Created {{ formatDate(category.createdAt) }}</span>
                <span :class="['status-badge', category.status]">
                  {{ category.status }}
                </span>
              </div>
            </div>
            <div class="category-list-actions">
              <BaseButton 
                variant="outline" 
                size="sm"
                @click="viewCategory(category)"
              >
                View Products
              </BaseButton>
              <BaseButton 
                variant="ghost" 
                size="sm"
                @click="editCategory(category)"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </BaseButton>
              <BaseButton 
                variant="ghost" 
                size="sm"
                @click="deleteCategory(category)"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </BaseButton>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Add/Edit Category Modal -->
    <div v-if="showAddCategoryModal" class="modal-overlay" @click="closeCategoryModal">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h2>{{ editingCategory ? 'Edit Category' : 'Add New Category' }}</h2>
          <button class="close-button" @click="closeCategoryModal">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </button>
        </div>
        
        <form @submit.prevent="saveCategory" class="category-form">
          <div class="form-group">
            <label for="categoryName">Category Name</label>
            <input 
              id="categoryName"
              v-model="categoryForm.name" 
              type="text" 
              placeholder="Enter category name"
              required
            />
          </div>
          
          <div class="form-group">
            <label for="categoryDescription">Description</label>
            <textarea 
              id="categoryDescription"
              v-model="categoryForm.description" 
              placeholder="Describe this category"
              rows="3"
              required
            ></textarea>
          </div>
          
          <div class="form-group">
            <label for="categoryImage">Image URL</label>
            <input 
              id="categoryImage"
              v-model="categoryForm.image" 
              type="url" 
              placeholder="https://example.com/image.jpg"
              required
            />
          </div>
          
          <div class="form-row">
            <div class="form-group">
              <label for="categoryStatus">Status</label>
              <select id="categoryStatus" v-model="categoryForm.status" required>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="draft">Draft</option>
              </select>
            </div>
            <div class="form-group">
              <label for="parentCategory">Parent Category</label>
              <select id="parentCategory" v-model="categoryForm.parentId">
                <option value="">None (Root Category)</option>
                <option 
                  v-for="cat in categories.filter(c => c.id !== editingCategory?.id)" 
                  :key="cat.id"
                  :value="cat.id"
                >
                  {{ cat.name }}
                </option>
              </select>
            </div>
          </div>
          
          <div class="form-actions">
            <BaseButton type="button" variant="outline" @click="closeCategoryModal">
              Cancel
            </BaseButton>
            <BaseButton type="submit" :loading="isSavingCategory">
              {{ editingCategory ? 'Update' : 'Add' }} Category
            </BaseButton>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

definePageMeta({ 
  layout: 'main'
})

const router = useRouter()

// State
const searchQuery = ref('')
const viewMode = ref<'grid' | 'list'>('grid')
const showAddCategoryModal = ref(false)
const editingCategory = ref<any>(null)
const isSavingCategory = ref(false)

// Categories data
const categories = ref<any[]>([
  {
    id: 1,
    name: 'Electronics',
    description: 'Smartphones, laptops, tablets, and other electronic devices',
    image: '/placeholder.png',
    productCount: 156,
    status: 'active',
    parentId: null,
    createdAt: '2024-01-15',
    updatedAt: '2024-01-20'
  },
  {
    id: 2,
    name: 'Clothing',
    description: 'Fashion apparel for men, women, and children',
    image: '/placeholder.png',
    productCount: 234,
    status: 'active',
    parentId: null,
    createdAt: '2024-01-10',
    updatedAt: '2024-01-18'
  },
  {
    id: 3,
    name: 'Home & Garden',
    description: 'Furniture, decor, and garden supplies',
    image: '/placeholder.png',
    productCount: 89,
    status: 'active',
    parentId: null,
    createdAt: '2024-01-12',
    updatedAt: '2024-01-22'
  },
  {
    id: 4,
    name: 'Sports & Outdoors',
    description: 'Sports equipment and outdoor gear',
    image: '/placeholder.png',
    productCount: 67,
    status: 'inactive',
    parentId: null,
    createdAt: '2024-01-08',
    updatedAt: '2024-01-25'
  },
  {
    id: 5,
    name: 'Books & Media',
    description: 'Books, movies, music, and digital content',
    image: '/placeholder.png',
    productCount: 145,
    status: 'active',
    parentId: null,
    createdAt: '2024-01-05',
    updatedAt: '2024-01-19'
  }
])

// Category form
const categoryForm = ref({
  name: '',
  description: '',
  image: '',
  status: 'active',
  parentId: ''
})

// Computed properties
const filteredCategories = computed(() => {
  if (!searchQuery.value) return categories.value
  
  const query = searchQuery.value.toLowerCase()
  return categories.value.filter(category =>
    category.name.toLowerCase().includes(query) ||
    category.description.toLowerCase().includes(query)
  )
})

const totalCategories = computed(() => categories.value.length)
const activeCategories = computed(() => categories.value.filter(c => c.status === 'active').length)
const totalProducts = computed(() => categories.value.reduce((sum, cat) => sum + cat.productCount, 0))

// Methods
function formatDate(dateString: string) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric' 
  })
}

function handleImageError(event: Event) {
  const img = event.target as HTMLImageElement
  img.src = '/placeholder.png'
}

function viewCategory(category: any) {
  // Navigate to category products page
  router.push(`/products?category=${category.id}`)
}

function editCategory(category: any) {
  editingCategory.value = category
  categoryForm.value = {
    name: category.name,
    description: category.description,
    image: category.image,
    status: category.status,
    parentId: category.parentId || ''
  }
  showAddCategoryModal.value = true
}

function deleteCategory(category: any) {
  if (confirm(`Are you sure you want to delete "${category.name}"? This will also remove all products in this category.`)) {
    const index = categories.value.findIndex(c => c.id === category.id)
    if (index > -1) {
      categories.value.splice(index, 1)
      console.log('Category deleted:', category)
    }
  }
}

function closeCategoryModal() {
  showAddCategoryModal.value = false
  editingCategory.value = null
  categoryForm.value = {
    name: '',
    description: '',
    image: '',
    status: 'active',
    parentId: ''
  }
}

async function saveCategory() {
  isSavingCategory.value = true
  
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    if (editingCategory.value) {
      // Update existing category
      const index = categories.value.findIndex(c => c.id === editingCategory.value.id)
      if (index > -1) {
        categories.value[index] = {
          ...categories.value[index],
          ...categoryForm.value,
          updatedAt: new Date().toISOString().split('T')[0]
        }
      }
    } else {
      // Add new category
      const newCategory = {
        id: Date.now(),
        ...categoryForm.value,
        parentId: categoryForm.value.parentId || null,
        productCount: 0,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0]
      }
      categories.value.unshift(newCategory)
    }
    
    closeCategoryModal()
    console.log('Category saved:', categoryForm.value)
  } catch (error) {
    console.error('Failed to save category:', error)
    alert('Failed to save category. Please try again.')
  } finally {
    isSavingCategory.value = false
  }
}

onMounted(() => {
  // Load categories from localStorage or API
  const saved = localStorage.getItem('product_categories')
  if (saved) {
    try {
      const savedCategories = JSON.parse(saved)
      categories.value = [...categories.value, ...savedCategories]
    } catch (error) {
      console.error('Failed to load saved categories:', error)
    }
  }
})
</script>

<style scoped>
.categories-page {
  min-height: 100vh;
  background: #fafafa;
  padding: 20px;
}

.categories-container {
  max-width: 1200px;
  margin: 0 auto;
}

/* Header */
.categories-header {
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

/* Search Section */
.search-section {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
}

.search-bar {
  flex: 1;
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

.view-toggle {
  display: flex;
  background: #fff;
  border-radius: 12px;
  padding: 4px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.view-btn {
  padding: 8px 12px;
  border: none;
  background: transparent;
  color: #666;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.view-btn:hover {
  background: #f5f5f5;
}

.view-btn.active {
  background: #000;
  color: #fff;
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

/* Categories Content */
.categories-content {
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

/* Grid View */
.categories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
}

.category-card {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.category-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.category-image {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.category-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.category-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.2s ease;
}

.category-card:hover .category-overlay {
  opacity: 1;
}

.category-actions {
  display: flex;
  gap: 8px;
}

.category-info {
  padding: 20px;
}

.category-name {
  font-size: 18px;
  font-weight: 600;
  color: #000;
  margin: 0 0 8px 0;
}

.category-description {
  font-size: 14px;
  color: #666;
  margin: 0 0 16px 0;
  line-height: 1.4;
}

.category-stats {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.stat-item {
  font-size: 13px;
  color: #666;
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

/* List View */
.categories-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.category-list-item {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s ease;
}

.category-list-item:hover {
  transform: translateX(4px);
}

.category-list-image {
  width: 80px;
  height: 80px;
  border-radius: 8px;
  overflow: hidden;
  flex-shrink: 0;
}

.category-list-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.category-list-info {
  flex: 1;
}

.category-list-actions {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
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

.category-form {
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
  .categories-page {
    padding: 16px;
  }
  
  .categories-header {
    padding: 20px;
  }
  
  .header-content {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
  
  .search-section {
    flex-direction: column;
  }
  
  .stats-overview {
    grid-template-columns: 1fr;
  }
  
  .categories-grid {
    grid-template-columns: 1fr;
  }
  
  .category-list-item {
    flex-direction: column;
    text-align: center;
  }
  
  .category-list-actions {
    width: 100%;
    justify-content: center;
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
  .dark .categories-page {
    background: #121212;
  }
  
  .dark .categories-header,
  .dark .search-bar,
  .dark .view-toggle,
  .dark .stat-card,
  .dark .category-card,
  .dark .category-list-item,
  .dark .modal-content {
    background: #1e1e1e;
    border-color: #333;
  }
  
  .dark .page-title,
  .dark .stat-content h3,
  .dark .category-name,
  .dark .modal-header h2,
  .dark .form-group label {
    color: #fff;
  }
  
  .dark .search-input,
  .dark .search-input::placeholder,
  .dark .stat-content p,
  .dark .category-description,
  .dark .stat-item {
    color: #ccc;
  }
  
  .dark .search-input {
    color: #fff;
  }
  
  .dark .view-btn {
    color: #ccc;
  }
  
  .dark .view-btn:hover {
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
