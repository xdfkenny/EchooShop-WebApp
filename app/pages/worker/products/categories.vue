<template>
  <div class="products-categories">
    <div class="d-flex align-center justify-space-between mb-6">
      <h1 class="text-h4 font-weight-bold">Product Categories</h1>
      <v-btn
        color="primary"
        prepend-icon="mdi-plus"
        @click="showCreateDialog = true"
        v-if="auth.hasPermission('product:edit')"
      >
        Add Category
      </v-btn>
    </div>

    <!-- Categories Grid -->
    <v-row>
      <v-col
        v-for="category in categories"
        :key="category.id"
        cols="12"
        sm="6"
        md="4"
        lg="3"
      >
        <v-card class="category-card" elevation="2">
          <v-card-text>
            <div class="d-flex align-center justify-space-between mb-3">
              <v-avatar :color="category.color || 'primary'" size="48">
                <v-icon size="24">{{ category.icon || 'mdi-folder' }}</v-icon>
              </v-avatar>
              <v-menu>
                <template #activator="{ props }">
                  <v-btn icon="mdi-dots-vertical" variant="text" v-bind="props" />
                </template>
                <v-list>
                  <v-list-item @click="editCategory(category)">
                    <template #prepend>
                      <v-icon>mdi-pencil</v-icon>
                    </template>
                    Edit
                  </v-list-item>
                  <v-list-item @click="deleteCategory(category)">
                    <template #prepend>
                      <v-icon color="error">mdi-delete</v-icon>
                    </template>
                    Delete
                  </v-list-item>
                </v-list>
              </v-menu>
            </div>
            <h3 class="text-h6 font-weight-medium mb-2">{{ category.name }}</h3>
            <p class="text-body-2 text-medium-emphasis mb-3">{{ category.description }}</p>
            <div class="d-flex align-center justify-space-between">
              <v-chip size="small" color="primary">
                {{ category.productCount || 0 }} products
              </v-chip>
              <v-chip
                :color="category.isActive ? 'success' : 'error'"
                size="small"
                variant="outlined"
              >
                {{ category.isActive ? 'Active' : 'Inactive' }}
              </v-chip>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Create/Edit Category Dialog -->
    <v-dialog v-model="showCreateDialog" max-width="500">
      <v-card>
        <v-card-title>
          {{ selectedCategory ? 'Edit Category' : 'Create Category' }}
        </v-card-title>
        <v-card-text>
          <v-form ref="formRef">
            <v-text-field
              v-model="categoryForm.name"
              label="Category Name"
              :rules="nameRules"
              class="mb-4"
              required
            />
            <v-textarea
              v-model="categoryForm.description"
              label="Description"
              rows="3"
              class="mb-4"
            />
            <v-select
              v-model="categoryForm.icon"
              :items="iconOptions"
              label="Icon"
              class="mb-4"
            />
            <v-text-field
              v-model="categoryForm.color"
              label="Color"
              type="color"
              class="mb-4"
            />
            <v-switch
              v-model="categoryForm.isActive"
              label="Active"
              color="primary"
            />
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn @click="showCreateDialog = false">Cancel</v-btn>
          <v-btn
            color="primary"
            @click="saveCategory"
            :loading="saving"
          >
            Save
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup lang="ts">
// Page meta
definePageMeta({
  layout: 'worker'
})

import { useERPAuthStore } from '~/stores/erpAuthStore'

// Store
const auth = useERPAuthStore()

// State
const categories = ref([
  {
    id: '1',
    name: 'Electronics',
    description: 'Electronic devices and accessories',
    icon: 'mdi-laptop',
    color: 'blue',
    productCount: 245,
    isActive: true
  },
  {
    id: '2',
    name: 'Clothing',
    description: 'Apparel and fashion items',
    icon: 'mdi-tshirt-crew',
    color: 'purple',
    productCount: 189,
    isActive: true
  },
  {
    id: '3',
    name: 'Home & Garden',
    description: 'Home improvement and garden supplies',
    icon: 'mdi-home',
    color: 'green',
    productCount: 156,
    isActive: true
  },
  {
    id: '4',
    name: 'Sports',
    description: 'Sports equipment and accessories',
    icon: 'mdi-basketball',
    color: 'orange',
    productCount: 98,
    isActive: false
  }
])

const showCreateDialog = ref(false)
const selectedCategory = ref(null)
const saving = ref(false)
const formRef = ref()

const categoryForm = ref({
  name: '',
  description: '',
  icon: '',
  color: 'primary',
  isActive: true
})

const iconOptions = [
  { title: 'Default', value: 'mdi-folder' },
  { title: 'Laptop', value: 'mdi-laptop' },
  { title: 'T-shirt', value: 'mdi-tshirt-crew' },
  { title: 'Home', value: 'mdi-home' },
  { title: 'Basketball', value: 'mdi-basketball' },
  { title: 'Book', value: 'mdi-book' },
  { title: 'Car', value: 'mdi-car' },
  { title: 'Food', value: 'mdi-food' }
]

const nameRules = [
  (v: string) => !!v || 'Category name is required',
  (v: string) => v.length >= 2 || 'Name must be at least 2 characters'
]

// Methods
const editCategory = (category: any) => {
  selectedCategory.value = category
  categoryForm.value = { ...category }
  showCreateDialog.value = true
}

const deleteCategory = (category: any) => {
  // Implement delete functionality
  console.log('Delete category:', category)
}

const saveCategory = async () => {
  const { valid } = await formRef.value.validate()
  if (!valid) return

  saving.value = true
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    showCreateDialog.value = false
    selectedCategory.value = null
    categoryForm.value = {
      name: '',
      description: '',
      icon: '',
      color: 'primary',
      isActive: true
    }
  } catch (error) {
    console.error('Failed to save category:', error)
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.products-categories {
  padding: 24px;
  min-height: 100vh;
}

.category-card {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  cursor: pointer;
}

.category-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}
</style>
