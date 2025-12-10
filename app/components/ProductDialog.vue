<template>
  <v-dialog v-model="isOpen" max-width="800px" persistent>
    <v-card>
      <v-card-title class="text-h5">
        {{ isEdit ? 'Edit Product' : 'Create Product' }}
      </v-card-title>
      
      <v-card-text>
        <v-form ref="formRef" @submit.prevent="handleSubmit">
          <v-row>
            <!-- Basic Information -->
            <v-col cols="12">
              <v-card-title class="text-h6">Basic Information</v-card-title>
            </v-col>
            
            <v-col cols="12" md="6">
              <v-text-field
                v-model="formData.name"
                label="Product Name *"
                :rules="[required]"
                variant="outlined"
              />
            </v-col>
            
            <v-col cols="12" md="6">
              <v-text-field
                v-model="formData.sku"
                label="SKU *"
                :rules="[required]"
                variant="outlined"
              />
            </v-col>
            
            <v-col cols="12">
              <v-textarea
                v-model="formData.description"
                label="Description"
                rows="3"
                variant="outlined"
              />
            </v-col>
            
            <v-col cols="12" md="6">
              <v-select
                v-model="formData.categoryId"
                :items="categoryOptions"
                label="Category *"
                :rules="[required]"
                variant="outlined"
                return-object
              />
            </v-col>
            
            <v-col cols="12" md="6">
              <v-text-field
                v-model="formData.barcode"
                label="Barcode"
                variant="outlined"
              />
            </v-col>
            
            <!-- Pricing -->
            <v-col cols="12">
              <v-card-title class="text-h6">Pricing</v-card-title>
            </v-col>
            
            <v-col cols="12" md="3">
              <v-text-field
                v-model.number="formData.retailPrice"
                label="Retail Price *"
                type="number"
                :rules="[required, positiveNumber]"
                variant="outlined"
                prefix="$"
              />
            </v-col>
            
            <v-col cols="12" md="3">
              <v-text-field
                v-model.number="formData.wholesalePrice"
                label="Wholesale Price *"
                type="number"
                :rules="[required, positiveNumber]"
                variant="outlined"
                prefix="$"
              />
            </v-col>
            
            <v-col cols="12" md="3">
              <v-text-field
                v-model.number="formData.boxPrice"
                label="Box Price *"
                type="number"
                :rules="[required, positiveNumber]"
                variant="outlined"
                prefix="$"
              />
            </v-col>
            
            <v-col cols="12" md="3">
              <v-text-field
                v-model.number="formData.memberPrice"
                label="Member Price *"
                type="number"
                :rules="[required, positiveNumber]"
                variant="outlined"
                prefix="$"
              />
            </v-col>
            
            <v-col cols="12" md="6">
              <v-text-field
                v-model.number="formData.cost"
                label="Cost Price"
                type="number"
                :rules="[positiveNumber]"
                variant="outlined"
                prefix="$"
              />
            </v-col>
            
            <!-- Inventory -->
            <v-col cols="12">
              <v-card-title class="text-h6">Inventory</v-card-title>
            </v-col>
            
            <v-col cols="12" md="3">
              <v-text-field
                v-model.number="formData.quantity"
                label="Quantity *"
                type="number"
                :rules="[required, nonNegative]"
                variant="outlined"
              />
            </v-col>
            
            <v-col cols="12" md="3">
              <v-text-field
                v-model.number="formData.lowStockThreshold"
                label="Low Stock Threshold"
                type="number"
                :rules="[nonNegative]"
                variant="outlined"
              />
            </v-col>
            
            <v-col cols="12" md="3">
              <v-text-field
                v-model.number="formData.reorderPoint"
                label="Reorder Point"
                type="number"
                :rules="[nonNegative]"
                variant="outlined"
              />
            </v-col>
            
            <v-col cols="12" md="3">
              <v-text-field
                v-model="formData.location"
                label="Location"
                variant="outlined"
              />
            </v-col>
            
            <!-- Status -->
            <v-col cols="12">
              <v-card-title class="text-h6">Status</v-card-title>
            </v-col>
            
            <v-col cols="12" md="6">
              <v-select
                v-model="formData.status"
                :items="statusOptions"
                label="Status"
                variant="outlined"
              />
            </v-col>
            
            <!-- Images -->
            <v-col cols="12">
              <v-card-title class="text-h6">Product Images</v-card-title>
            </v-col>
            
            <v-col cols="12">
              <v-file-input
                v-model="selectedImages"
                label="Product Images"
                multiple
                accept="image/*"
                prepend-icon="mdi-camera"
                variant="outlined"
                show-size
              />
              
              <!-- Image Previews -->
              <div v-if="imagePreviews.length > 0" class="mt-4">
                <v-row>
                  <v-col
                    v-for="(preview, index) in imagePreviews"
                    :key="index"
                    cols="12" sm="6" md="4"
                  >
                    <v-card>
                      <v-img
                        :src="preview"
                        height="150"
                        cover
                      />
                      <v-card-actions>
                        <v-btn
                          icon="mdi-delete"
                          size="small"
                          color="error"
                          @click="removeImage(index)"
                        />
                      </v-card-actions>
                    </v-card>
                  </v-col>
                </v-row>
              </div>
            </v-col>
          </v-row>
        </v-form>
      </v-card-text>
      
      <v-card-actions>
        <v-spacer />
        <v-btn @click="closeDialog">Cancel</v-btn>
        <v-btn
          color="primary"
          @click="handleSubmit"
          :loading="saving"
          :disabled="!isFormValid"
        >
          {{ isEdit ? 'Update' : 'Create' }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { Product, ProductCategory } from '~/types/api'

interface Props {
  modelValue: boolean
  product?: Product | null
  categories: ProductCategory[]
}

interface ProductFormData {
  name: string
  sku: string
  description?: string
  categoryId: string
  barcode?: string
  retailPrice: number
  wholesalePrice: number
  boxPrice: number
  memberPrice: number
  cost?: number
  quantity: number
  lowStockThreshold: number
  reorderPoint: number
  location?: string
  status: string
}

const props = defineProps<Props>()
const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  'save': [data: ProductFormData]
}>()

// Form state
const formRef = ref()
const saving = ref(false)
const selectedImages = ref<File[]>([])
const imagePreviews = ref<string[]>([])

// Form data
const formData = ref<ProductFormData>({
  name: '',
  sku: '',
  description: '',
  categoryId: '',
  barcode: '',
  retailPrice: 0,
  wholesalePrice: 0,
  boxPrice: 0,
  memberPrice: 0,
  cost: 0,
  quantity: 0,
  lowStockThreshold: 10,
  reorderPoint: 5,
  location: '',
  status: 'active'
})

// Computed
const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

const isEdit = computed(() => !!props.product?.id)

const categoryOptions = computed(() =>
  props.categories.map(cat => ({
    title: cat.name,
    value: cat.id
  }))
)

const statusOptions = [
  { title: 'Active', value: 'active' },
  { title: 'Inactive', value: 'inactive' },
  { title: 'Discontinued', value: 'discontinued' }
]

const isFormValid = computed(() => {
  return formData.value.name &&
         formData.value.sku &&
         formData.value.categoryId &&
         formData.value.retailPrice > 0 &&
         formData.value.wholesalePrice > 0 &&
         formData.value.boxPrice > 0 &&
         formData.value.memberPrice > 0 &&
         formData.value.quantity >= 0
})

// Validation rules
const required = (v: any) => !!v || 'This field is required'
const positiveNumber = (v: number) => v > 0 || 'Must be greater than 0'
const nonNegative = (v: number) => v >= 0 || 'Must be non-negative'

// Methods
const resetForm = () => {
  formData.value = {
    name: '',
    sku: '',
    description: '',
    categoryId: '',
    barcode: '',
    retailPrice: 0,
    wholesalePrice: 0,
    boxPrice: 0,
    memberPrice: 0,
    cost: 0,
    quantity: 0,
    lowStockThreshold: 10,
    reorderPoint: 5,
    location: '',
    status: 'active'
  }
  selectedImages.value = []
  imagePreviews.value = []
}

const populateForm = () => {
  if (props.product) {
    formData.value = {
      name: props.product.name || '',
      sku: props.product.sku || '',
      description: props.product.description || '',
      categoryId: props.product.category?.id || '',
      barcode: props.product.barcode || '',
      retailPrice: props.product.prices?.retail || 0,
      wholesalePrice: props.product.prices?.wholesale || 0,
      boxPrice: props.product.prices?.box || 0,
      memberPrice: props.product.prices?.member || 0,
      cost: props.product.cost || 0,
      quantity: props.product.inventory?.quantity || 0,
      lowStockThreshold: props.product.inventory?.lowStockThreshold || 10,
      reorderPoint: props.product.inventory?.reorderPoint || 5,
      location: props.product.inventory?.location || '',
      status: props.product.status || 'active'
    }
    
    // Set image previews if they exist
    if (props.product.images?.length > 0) {
      imagePreviews.value = props.product.images
    }
  }
}

const handleImageUpload = (files: File[]) => {
  imagePreviews.value = []
  
  files.forEach(file => {
    const reader = new FileReader()
    reader.onload = (e) => {
      if (e.target?.result) {
        imagePreviews.value.push(e.target.result as string)
      }
    }
    reader.readAsDataURL(file)
  })
}

const removeImage = (index: number) => {
  imagePreviews.value.splice(index, 1)
  selectedImages.value.splice(index, 1)
}

const closeDialog = () => {
  isOpen.value = false
  resetForm()
}

const handleSubmit = async () => {
  const { valid } = await formRef.value?.validate()
  if (!valid) return
  
  saving.value = true
  
  try {
    emit('save', { ...formData.value })
    closeDialog()
  } catch (error) {
    console.error('Failed to save product:', error)
  } finally {
    saving.value = false
  }
}

// Watchers
watch(() => props.modelValue, (newVal) => {
  if (newVal) {
    resetForm()
    populateForm()
  }
})

watch(selectedImages, (files) => {
  if (files.length > 0) {
    handleImageUpload(files)
  }
})
</script>

<style scoped>
.v-card-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: rgb(var(--v-theme-primary));
}
</style>
