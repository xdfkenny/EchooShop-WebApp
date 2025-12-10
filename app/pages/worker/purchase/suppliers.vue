<template>
  <div class="purchase-suppliers">
    <div class="d-flex align-center justify-space-between mb-6">
      <h1 class="text-h4 font-weight-bold">Supplier Management</h1>
      <div class="d-flex gap-2">
        <v-btn
          color="primary"
          prepend-icon="mdi-plus"
          @click="showCreateDialog = true"
          v-if="auth.hasPermission('purchase:edit')"
        >
          Add Supplier
        </v-btn>
        <v-btn
          color="success"
          prepend-icon="mdi-refresh"
          @click="loadSuppliers"
          :loading="loading"
        >
          Refresh
        </v-btn>
      </div>
    </div>

    <!-- Search and Filters -->
    <v-card class="mb-4">
      <v-card-text>
        <v-row>
          <v-col cols="12" md="4">
            <v-text-field
              v-model="searchQuery"
              label="Search suppliers..."
              prepend-inner-icon="mdi-magnify"
              clearable
              @update:model-value="searchSuppliers"
            />
          </v-col>
          <v-col cols="12" md="3">
            <v-select
              v-model="selectedStatus"
              :items="statusOptions"
              label="Status"
              clearable
              @update:model-value="filterSuppliers"
            />
          </v-col>
          <v-col cols="12" md="3">
            <v-text-field
              v-model="selectedCategory"
              label="Category/Type"
              prepend-inner-icon="mdi-tag"
              clearable
              @update:model-value="filterSuppliers"
            />
          </v-col>
          <v-col cols="12" md="2">
            <v-btn
              variant="text"
              prepend-icon="mdi-refresh"
              @click="loadSuppliers"
              :loading="loading"
            >
              Refresh
            </v-btn>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <!-- Suppliers Table -->
    <v-card>
      <v-card-text>
        <v-data-table
          :headers="tableHeaders"
          :items="filteredSuppliers"
          :loading="loading"
          :items-per-page="itemsPerPage"
          class="elevation-1"
        >
          <!-- Supplier Info -->
          <template #item.name="{ item }">
            <div>
              <div class="font-weight-medium">{{ item.name }}</div>
              <div class="text-caption text-medium-emphasis">{{ item.email }}</div>
            </div>
          </template>

          <!-- Contact -->
          <template #item.contact="{ item }">
            <div>
              <div>{{ item.contactPerson || 'N/A' }}</div>
              <div class="text-caption text-medium-emphasis">{{ item.phone || 'No phone' }}</div>
            </div>
          </template>

          <!-- Address -->
          <template #item.address="{ item }">
            <div>
              <div v-if="item.address">
                {{ item.address.city }}, {{ item.address.country }}
              </div>
              <div v-else class="text-caption text-medium-emphasis">
                No address
              </div>
            </div>
          </template>

          <!-- Tax ID -->
          <template #item.taxId="{ item }">
            <div class="font-family-mono">
              {{ item.taxId || 'N/A' }}
            </div>
          </template>

          <!-- Status -->
          <template #item.status="{ item }">
            <v-chip
              :color="item.isActive ? 'success' : 'error'"
              size="small"
              variant="flat"
            >
              {{ item.isActive ? 'Active' : 'Inactive' }}
            </v-chip>
          </template>

          <!-- Actions -->
          <template #item.actions="{ item }">
            <div class="d-flex gap-1">
              <v-btn
                icon="mdi-eye"
                size="small"
                variant="text"
                @click="viewSupplier(item)"
              />
              <v-btn
                icon="mdi-pencil"
                size="small"
                variant="text"
                color="primary"
                @click="editSupplier(item)"
                v-if="auth.hasPermission('purchase:edit')"
              />
              <v-menu>
                <template #activator="{ props }">
                  <v-btn
                    icon="mdi-dots-vertical"
                    size="small"
                    variant="text"
                    v-bind="props"
                    v-if="auth.hasPermission('purchase:admin')"
                  />
                </template>
                <v-list>
                  <v-list-item
                    prepend-icon="mdi-history"
                    @click="viewPurchaseHistory(item)"
                  >
                    Purchase History
                  </v-list-item>
                  <v-list-item
                    prepend-icon="mdi-file-document"
                    @click="viewDocuments(item)"
                  >
                    Documents
                  </v-list-item>
                  <v-divider />
                  <v-list-item
                    :prepend-icon="item.isActive ? 'mdi-pause' : 'mdi-play'"
                    @click="toggleSupplierStatus(item)"
                  >
                    {{ item.isActive ? 'Deactivate' : 'Activate' }}
                  </v-list-item>
                  <v-list-item
                    prepend-icon="mdi-delete"
                    @click="confirmDelete(item)"
                  >
                    Delete
                  </v-list-item>
                </v-list>
              </v-menu>
            </div>
          </template>
        </v-data-table>
      </v-card-text>
    </v-card>

    <!-- Pagination -->
    <div class="d-flex justify-center mt-4">
      <v-pagination
        v-model="currentPage"
        :length="totalPages"
        @update:model-value="loadSuppliers"
      />
    </div>

    <!-- Create/Edit Dialog -->
    <v-dialog v-model="showCreateDialog" max-width="800">
      <v-card>
        <v-card-title>
          {{ selectedSupplier ? 'Edit Supplier' : 'Add New Supplier' }}
        </v-card-title>
        <v-card-text>
          <v-form ref="supplierForm" v-model="validForm">
            <v-row>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="supplierData.name"
                  label="Supplier Name *"
                  :rules="[required]"
                  required
                />
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="supplierData.email"
                  label="Email *"
                  type="email"
                  :rules="[required, email]"
                  required
                />
              </v-col>
            </v-row>

            <v-row>
              <v-col cols="12" md="4">
                <v-text-field
                  v-model="supplierData.phone"
                  label="Phone"
                />
              </v-col>
              <v-col cols="12" md="4">
                <v-text-field
                  v-model="supplierData.contactPerson"
                  label="Contact Person"
                />
              </v-col>
              <v-col cols="12" md="4">
                <v-text-field
                  v-model="supplierData.taxId"
                  label="Tax ID"
                />
              </v-col>
            </v-row>

            <v-row>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="supplierData.address.street"
                  label="Street Address"
                />
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="supplierData.address.city"
                  label="City"
                />
              </v-col>
            </v-row>

            <v-row>
              <v-col cols="12" md="4">
                <v-text-field
                  v-model="supplierData.address.state"
                  label="State/Province"
                />
              </v-col>
              <v-col cols="12" md="4">
                <v-text-field
                  v-model="supplierData.address.postalCode"
                  label="Postal Code"
                />
              </v-col>
              <v-col cols="12" md="4">
                <v-text-field
                  v-model="supplierData.address.country"
                  label="Country"
                />
              </v-col>
            </v-row>

            <v-row>
              <v-col cols="12">
                <v-textarea
                  v-model="supplierData.notes"
                  label="Notes"
                  rows="3"
                  placeholder="Additional information about the supplier..."
                />
              </v-col>
            </v-row>
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn @click="showCreateDialog = false">Cancel</v-btn>
          <v-btn
            color="primary"
            @click="saveSupplier"
            :loading="saving"
            :disabled="!validForm"
          >
            {{ selectedSupplier ? 'Update' : 'Create' }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Supplier Details Dialog -->
    <v-dialog v-model="showDetailsDialog" max-width="800">
      <v-card v-if="selectedSupplier">
        <v-card-title class="d-flex align-center">
          <v-icon class="mr-2">mdi-domain</v-icon>
          Supplier Details - {{ selectedSupplier.name }}
        </v-card-title>
        <v-card-text>
          <v-row>
            <v-col cols="12" md="6">
              <v-card variant="outlined">
                <v-card-title class="text-subtitle-1">Contact Information</v-card-title>
                <v-card-text>
                  <div><strong>Name:</strong> {{ selectedSupplier.name }}</div>
                  <div><strong>Email:</strong> {{ selectedSupplier.email }}</div>
                  <div><strong>Phone:</strong> {{ selectedSupplier.phone || 'N/A' }}</div>
                  <div><strong>Contact Person:</strong> {{ selectedSupplier.contactPerson || 'N/A' }}</div>
                  <div><strong>Tax ID:</strong> {{ selectedSupplier.taxId || 'N/A' }}</div>
                </v-card-text>
              </v-card>
            </v-col>
            <v-col cols="12" md="6">
              <v-card variant="outlined">
                <v-card-title class="text-subtitle-1">Address</v-card-title>
                <v-card-text v-if="selectedSupplier.address">
                  <div>{{ selectedSupplier.address.street }}</div>
                  <div>{{ selectedSupplier.address.city }}, {{ selectedSupplier.address.state }}</div>
                  <div>{{ selectedSupplier.address.postalCode }}</div>
                  <div>{{ selectedSupplier.address.country }}</div>
                </v-card-text>
                <v-card-text v-else>
                  No address provided
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>

          <v-card variant="outlined" class="mt-4">
            <v-card-title class="text-subtitle-1">Status & Information</v-card-title>
            <v-card-text>
              <div class="d-flex align-center mb-2">
                <strong>Status:</strong>
                <v-chip
                  :color="selectedSupplier.isActive ? 'success' : 'error'"
                  size="small"
                  class="ml-2"
                >
                  {{ selectedSupplier.isActive ? 'Active' : 'Inactive' }}
                </v-chip>
              </div>
              <div><strong>Created:</strong> {{ formatDate(selectedSupplier.createdAt) }}</div>
              <div><strong>Last Updated:</strong> {{ formatDate(selectedSupplier.updatedAt) }}</div>
              <div v-if="selectedSupplier.notes"><strong>Notes:</strong> {{ selectedSupplier.notes }}</div>
            </v-card-text>
          </v-card>

          <!-- Purchase Summary -->
          <v-card variant="outlined" class="mt-4">
            <v-card-title class="text-subtitle-1">Purchase Summary</v-card-title>
            <v-card-text>
              <v-row>
                <v-col cols="12" md="3">
                  <div class="text-center">
                    <div class="text-h4 font-weight-bold primary--text">{{ supplierStats.totalOrders }}</div>
                    <div class="text-caption">Total Orders</div>
                  </div>
                </v-col>
                <v-col cols="12" md="3">
                  <div class="text-center">
                    <div class="text-h4 font-weight-bold success--text">{{ supplierStats.completedOrders }}</div>
                    <div class="text-caption">Completed</div>
                  </div>
                </v-col>
                <v-col cols="12" md="3">
                  <div class="text-center">
                    <div class="text-h4 font-weight-bold info--text">{{ supplierStats.pendingOrders }}</div>
                    <div class="text-caption">Pending</div>
                  </div>
                </v-col>
                <v-col cols="12" md="3">
                  <div class="text-center">
                    <div class="text-h4 font-weight-bold">{{ currency.currentCurrency?.symbol }}{{ supplierStats.totalSpent.toFixed(2) }}</div>
                    <div class="text-caption">Total Spent</div>
                  </div>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn @click="showDetailsDialog = false">Close</v-btn>
          <v-btn
            color="primary"
            @click="editSupplier(selectedSupplier)"
            v-if="auth.hasPermission('purchase:edit')"
          >
            Edit
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Delete Confirmation -->
    <v-dialog v-model="showDeleteDialog" max-width="400">
      <v-card>
        <v-card-title>Delete Supplier</v-card-title>
        <v-card-text>
          Are you sure you want to delete "{{ supplierToDelete?.name }}"? This action cannot be undone.
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn @click="showDeleteDialog = false">Cancel</v-btn>
          <v-btn
            color="error"
            @click="deleteSupplier"
            :loading="deleting"
          >
            Delete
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

import { ref, computed, onMounted } from 'vue'
import { useERPAuthStore } from '~/stores/erpAuthStore'
import { useCurrencyStore } from '~/stores/currencyStore'
import { apiService } from '~/services/apiService'
import type { Supplier } from '~/types/api'

// Stores
const auth = useERPAuthStore()
const currency = useCurrencyStore()

// State
const suppliers = ref<Supplier[]>([])
const loading = ref(false)
const saving = ref(false)
const deleting = ref(false)
const searchQuery = ref('')
const selectedStatus = ref('')
const selectedCategory = ref('')
const currentPage = ref(1)
const itemsPerPage = ref(10)
const totalPages = ref(1)

// Dialogs
const showCreateDialog = ref(false)
const showDetailsDialog = ref(false)
const showDeleteDialog = ref(false)
const selectedSupplier = ref<Supplier | null>(null)
const supplierToDelete = ref<Supplier | null>(null)

// Form
const validForm = ref(false)
const supplierForm = ref()

const supplierData = ref({
  name: '',
  email: '',
  phone: '',
  contactPerson: '',
  taxId: '',
  address: {
    street: '',
    city: '',
    state: '',
    postalCode: '',
    country: ''
  },
  notes: ''
})

// Supplier statistics
const supplierStats = ref({
  totalOrders: 0,
  completedOrders: 0,
  pendingOrders: 0,
  totalSpent: 0
})

// Options
const statusOptions = [
  { title: 'Active', value: 'active' },
  { title: 'Inactive', value: 'inactive' }
]

// Validation rules
const required = (v: string) => !!v || 'This field is required'
const email = (v: string) => /.+@.+\..+/.test(v) || 'E-mail must be valid'

// Table headers
const tableHeaders = computed(() => [
  { title: 'Supplier', key: 'name', sortable: true },
  { title: 'Contact', key: 'contact', sortable: true },
  { title: 'Address', key: 'address', sortable: true },
  { title: 'Tax ID', key: 'taxId', sortable: true },
  { title: 'Status', key: 'status', sortable: true },
  { title: 'Actions', key: 'actions', sortable: false, width: '120px' }
])

// Computed
const filteredSuppliers = computed(() => {
  let filtered = [...suppliers.value]
  
  // Status filter
  if (selectedStatus.value) {
    const isActive = selectedStatus.value === 'active'
    filtered = filtered.filter(supplier => supplier.isActive === isActive)
  }
  
  // Search filter
  if (searchQuery.value) {
    const search = searchQuery.value.toLowerCase()
    filtered = filtered.filter(supplier => 
      supplier.name.toLowerCase().includes(search) ||
      supplier.email.toLowerCase().includes(search) ||
      supplier.contactPerson?.toLowerCase().includes(search) ||
      supplier.taxId?.toLowerCase().includes(search)
    )
  }
  
  // Category filter
  if (selectedCategory.value) {
    filtered = filtered.filter(supplier => 
      supplier.notes?.toLowerCase().includes(selectedCategory.value.toLowerCase())
    )
  }
  
  return filtered
})

// Methods
const loadSuppliers = async () => {
  loading.value = true
  try {
    // Mock suppliers data - replace with actual API call
    const mockSuppliers: Supplier[] = [
      {
        id: '1',
        name: 'Global Supplies Inc.',
        email: 'contact@globalsupplies.com',
        phone: '+1-555-0101',
        address: {
          street: '123 Supply St',
          city: 'New York',
          state: 'NY',
          postalCode: '10001',
          country: 'USA'
        },
        taxId: 'GST123456',
        contactPerson: 'John Smith',
        isActive: true,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z'
      }
    ]
    
    suppliers.value = mockSuppliers
    totalPages.value = Math.ceil(suppliers.value.length / itemsPerPage.value)
  } catch (error) {
    console.error('Failed to load suppliers:', error)
  } finally {
    loading.value = false
  }
}

const searchSuppliers = () => {
  currentPage.value = 1
}

const filterSuppliers = () => {
  currentPage.value = 1
}

const viewSupplier = async (supplier: Supplier) => {
  selectedSupplier.value = supplier
  
  // Load supplier statistics
  try {
    // Mock stats - replace with actual API call
    supplierStats.value = {
      totalOrders: 25,
      completedOrders: 20,
      pendingOrders: 5,
      totalSpent: 15000
    }
  } catch (error) {
    console.error('Failed to load supplier stats:', error)
  }
  
  showDetailsDialog.value = true
}

const editSupplier = (supplier: Supplier) => {
  selectedSupplier.value = supplier
  supplierData.value = {
    name: supplier.name,
    email: supplier.email,
    phone: supplier.phone || '',
    contactPerson: supplier.contactPerson || '',
    taxId: supplier.taxId || '',
    address: {
      street: supplier.address?.street || '',
      city: supplier.address?.city || '',
      state: supplier.address?.state || '',
      postalCode: supplier.address?.postalCode || '',
      country: supplier.address?.country || ''
    },
    notes: supplier.notes || ''
  }
  showCreateDialog.value = true
}

const confirmDelete = (supplier: Supplier) => {
  supplierToDelete.value = supplier
  showDeleteDialog.value = true
}

const deleteSupplier = async () => {
  if (!supplierToDelete.value) return
  
  deleting.value = true
  try {
    // await apiService.deleteSupplier(supplierToDelete.value.id)
    console.log('Deleting supplier:', supplierToDelete.value.name)
    
    showDeleteDialog.value = false
    supplierToDelete.value = null
    await loadSuppliers()
  } catch (error) {
    console.error('Failed to delete supplier:', error)
  } finally {
    deleting.value = false
  }
}

const saveSupplier = async () => {
  if (!validForm.value) return
  
  saving.value = true
  try {
    if (selectedSupplier.value?.id) {
      // await apiService.updateSupplier(selectedSupplier.value.id, supplierData.value)
      console.log('Updating supplier:', supplierData.value)
    } else {
      // await apiService.createSupplier(supplierData.value)
      console.log('Creating supplier:', supplierData.value)
    }
    
    showCreateDialog.value = false
    selectedSupplier.value = null
    resetForm()
    await loadSuppliers()
  } catch (error) {
    console.error('Failed to save supplier:', error)
  } finally {
    saving.value = false
  }
}

const toggleSupplierStatus = async (supplier: Supplier) => {
  try {
    // await apiService.updateSupplier(supplier.id, { isActive: !supplier.isActive })
    console.log('Toggling supplier status:', supplier.name)
    await loadSuppliers()
  } catch (error) {
    console.error('Failed to toggle supplier status:', error)
  }
}

const viewPurchaseHistory = (supplier: Supplier) => {
  // Navigate to purchase history for this supplier
  navigateTo(`/worker/purchase/orders?supplier=${supplier.id}`)
}

const viewDocuments = (supplier: Supplier) => {
  // Navigate to supplier documents
  console.log('Viewing documents for supplier:', supplier.name)
}

const resetForm = () => {
  supplierData.value = {
    name: '',
    email: '',
    phone: '',
    contactPerson: '',
    taxId: '',
    address: {
      street: '',
      city: '',
      state: '',
      postalCode: '',
      country: ''
    },
    notes: ''
  }
  if (supplierForm.value) {
    supplierForm.value.reset()
  }
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString()
}

// Lifecycle
onMounted(() => {
  loadSuppliers()
})
</script>

<style scoped>
.purchase-suppliers {
  padding: 24px;
  min-height: 100vh;
}

:deep(.v-data-table) {
  border-radius: 8px;
}

:deep(.v-chip) {
  font-weight: 500;
}

.font-family-mono {
  font-family: 'Courier New', monospace;
}
</style>
