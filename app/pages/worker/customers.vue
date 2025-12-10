<template>
  <div class="customers">
    <div class="d-flex align-center justify-space-between mb-6">
      <h1 class="text-h4 font-weight-bold">Customer Management</h1>
      <div class="d-flex gap-2">
        <v-btn
          color="primary"
          prepend-icon="mdi-plus"
          @click="showCreateDialog = true"
          v-if="auth.hasPermission('customer:edit')"
        >
          Add Customer
        </v-btn>
        <v-btn
          color="success"
          prepend-icon="mdi-refresh"
          @click="loadCustomers"
          :loading="loading"
        >
          Refresh
        </v-btn>
      </div>
    </div>

    <!-- Summary Cards -->
    <v-row class="mb-6">
      <v-col cols="12" sm="6" md="3">
        <v-card class="stat-card" elevation="2">
          <v-card-text>
            <div class="d-flex align-center">
              <v-avatar color="info" size="48" class="mr-3">
                <v-icon>mdi-account-group</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold">{{ customerStats.total }}</div>
                <div class="text-body-2 text-medium-emphasis">Total Customers</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="3">
        <v-card class="stat-card" elevation="2">
          <v-card-text>
            <div class="d-flex align-center">
              <v-avatar color="success" size="48" class="mr-3">
                <v-icon>mdi-account-check</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold">{{ customerStats.active }}</div>
                <div class="text-body-2 text-medium-emphasis">Active</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="3">
        <v-card class="stat-card" elevation="2">
          <v-card-text>
            <div class="d-flex align-center">
              <v-avatar color="warning" size="48" class="mr-3">
                <v-icon>mdi-account-clock</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold">{{ customerStats.newThisMonth }}</div>
                <div class="text-body-2 text-medium-emphasis">New This Month</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="3">
        <v-card class="stat-card" elevation="2">
          <v-card-text>
            <div class="d-flex align-center">
              <v-avatar color="primary" size="48" class="mr-3">
                <v-icon>mdi-cash-usd</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold">{{ currency.currentCurrency?.symbol }}{{ customerStats.totalRevenue.toFixed(2) }}</div>
                <div class="text-body-2 text-medium-emphasis">Total Revenue</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Search and Filters -->
    <v-card class="mb-4">
      <v-card-text>
        <v-row>
          <v-col cols="12" md="3">
            <v-text-field
              v-model="searchQuery"
              label="Search customers..."
              prepend-inner-icon="mdi-magnify"
              clearable
              @update:model-value="searchCustomers"
            />
          </v-col>
          <v-col cols="12" md="2">
            <v-select
              v-model="selectedStatus"
              :items="statusOptions"
              label="Status"
              clearable
              @update:model-value="filterCustomers"
            />
          </v-col>
          <v-col cols="12" md="3">
            <v-text-field
              v-model="selectedCategory"
              label="Customer Type"
              prepend-inner-icon="mdi-tag"
              clearable
              @update:model-value="filterCustomers"
            />
          </v-col>
          <v-col cols="12" md="2">
            <v-text-field
              v-model="dateRange"
              label="Registration Date"
              type="date"
              clearable
              @update:model-value="filterCustomers"
            />
          </v-col>
          <v-col cols="12" md="2">
            <v-btn
              variant="text"
              prepend-icon="mdi-refresh"
              @click="loadCustomers"
              :loading="loading"
            >
              Refresh
            </v-btn>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <!-- Customers Table -->
    <v-card>
      <v-card-text>
        <v-data-table
          :headers="tableHeaders"
          :items="filteredCustomers"
          :loading="loading"
          :items-per-page="itemsPerPage"
          class="elevation-1"
        >
          <!-- Customer Info -->
          <template #item.name="{ item }">
            <div>
              <div class="font-weight-medium">{{ item.name }}</div>
              <div class="text-caption text-medium-emphasis">{{ item.email }}</div>
            </div>
          </template>

          <!-- Contact -->
          <template #item.contact="{ item }">
            <div>
              <div>{{ item.phone || 'No phone' }}</div>
              <div class="text-caption text-medium-emphasis">{{ item.email }}</div>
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

          <!-- Financial Info -->
          <template #item.financial="{ item }">
            <div>
              <div class="font-weight-medium">{{ currency.currentCurrency?.symbol }}{{ (item.totalPurchases || 0).toFixed(2) }}</div>
              <div class="text-caption text-medium-emphasis">
                Limit: {{ currency.currentCurrency?.symbol }}{{ (item.creditLimit || 0).toFixed(2) }}
              </div>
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
                @click="viewCustomer(item)"
              />
              <v-btn
                icon="mdi-pencil"
                size="small"
                variant="text"
                color="primary"
                @click="editCustomer(item)"
                v-if="auth.hasPermission('customer:edit')"
              />
              <v-menu>
                <template #activator="{ props }">
                  <v-btn
                    icon="mdi-dots-vertical"
                    size="small"
                    variant="text"
                    v-bind="props"
                  />
                </template>
                <v-list>
                  <v-list-item
                    prepend-icon="mdi-history"
                    @click="viewOrderHistory(item)"
                  >
                    Order History
                  </v-list-item>
                  <v-list-item
                    prepend-icon="mdi-receipt"
                    @click="viewInvoices(item)"
                  >
                    Invoices
                  </v-list-item>
                  <v-divider />
                  <v-list-item
                    :prepend-icon="item.isActive ? 'mdi-pause' : 'mdi-play'"
                    @click="toggleCustomerStatus(item)"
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

    <!-- Create/Edit Dialog -->
    <v-dialog v-model="showCreateDialog" max-width="800">
      <v-card>
        <v-card-title>
          {{ selectedCustomer ? 'Edit Customer' : 'Add New Customer' }}
        </v-card-title>
        <v-card-text>
          <v-form ref="customerForm" v-model="validForm">
            <v-row>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="customerData.name"
                  label="Customer Name *"
                  :rules="[required]"
                  required
                />
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="customerData.email"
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
                  v-model="customerData.phone"
                  label="Phone"
                />
              </v-col>
              <v-col cols="12" md="4">
                <v-text-field
                  v-model="customerData.taxId"
                  label="Tax ID"
                />
              </v-col>
              <v-col cols="12" md="4">
                <v-text-field
                  v-model="customerData.creditLimit"
                  label="Credit Limit"
                  type="number"
                  min="0"
                  step="0.01"
                />
              </v-col>
            </v-row>

            <v-row>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="customerData.address.street"
                  label="Street Address"
                />
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="customerData.address.city"
                  label="City"
                />
              </v-col>
            </v-row>

            <v-row>
              <v-col cols="12" md="4">
                <v-text-field
                  v-model="customerData.address.state"
                  label="State/Province"
                />
              </v-col>
              <v-col cols="12" md="4">
                <v-text-field
                  v-model="customerData.address.postalCode"
                  label="Postal Code"
                />
              </v-col>
              <v-col cols="12" md="4">
                <v-text-field
                  v-model="customerData.address.country"
                  label="Country"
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
            @click="saveCustomer"
            :loading="saving"
            :disabled="!validForm"
          >
            {{ selectedCustomer ? 'Update' : 'Create' }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Customer Details Dialog -->
    <v-dialog v-model="showDetailsDialog" max-width="800">
      <v-card v-if="selectedCustomer">
        <v-card-title class="d-flex align-center">
          <v-icon class="mr-2">mdi-account</v-icon>
          Customer Details - {{ selectedCustomer.name }}
        </v-card-title>
        <v-card-text>
          <v-row>
            <v-col cols="12" md="6">
              <v-card variant="outlined">
                <v-card-title class="text-subtitle-1">Contact Information</v-card-title>
                <v-card-text>
                  <div><strong>Name:</strong> {{ selectedCustomer.name }}</div>
                  <div><strong>Email:</strong> {{ selectedCustomer.email }}</div>
                  <div><strong>Phone:</strong> {{ selectedCustomer.phone || 'N/A' }}</div>
                  <div><strong>Tax ID:</strong> {{ selectedCustomer.taxId || 'N/A' }}</div>
                </v-card-text>
              </v-card>
            </v-col>
            <v-col cols="12" md="6">
              <v-card variant="outlined">
                <v-card-title class="text-subtitle-1">Financial Information</v-card-title>
                <v-card-text>
                  <div><strong>Total Purchases:</strong> {{ currency.currentCurrency?.symbol }}{{ (selectedCustomer.totalPurchases || 0).toFixed(2) }}</div>
                  <div><strong>Credit Limit:</strong> {{ currency.currentCurrency?.symbol }}{{ (selectedCustomer.creditLimit || 0).toFixed(2) }}</div>
                  <div><strong>Current Balance:</strong> {{ currency.currentCurrency?.symbol }}{{ (selectedCustomer.currentBalance || 0).toFixed(2) }}</div>
                  <div><strong>Status:</strong> 
                    <v-chip
                      :color="selectedCustomer.isActive ? 'success' : 'error'"
                      size="small"
                      class="ml-2"
                    >
                      {{ selectedCustomer.isActive ? 'Active' : 'Inactive' }}
                    </v-chip>
                  </div>
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>

          <v-card variant="outlined" class="mt-4">
            <v-card-title class="text-subtitle-1">Address</v-card-title>
            <v-card-text v-if="selectedCustomer.address">
              <div>{{ selectedCustomer.address.street }}</div>
              <div>{{ selectedCustomer.address.city }}, {{ selectedCustomer.address.state }}</div>
              <div>{{ selectedCustomer.address.postalCode }}</div>
              <div>{{ selectedCustomer.address.country }}</div>
            </v-card-text>
            <v-card-text v-else>
              No address provided
            </v-card-text>
          </v-card>

          <v-card variant="outlined" class="mt-4">
            <v-card-title class="text-subtitle-1">Account Summary</v-card-title>
            <v-card-text>
              <div><strong>Customer Since:</strong> {{ formatDate(selectedCustomer.createdAt) }}</div>
              <div><strong>Last Purchase:</strong> {{ selectedCustomer.lastPurchaseAt ? formatDate(selectedCustomer.lastPurchaseAt) : 'No purchases yet' }}</div>
              <div><strong>Last Updated:</strong> {{ formatDate(selectedCustomer.updatedAt) }}</div>
            </v-card-text>
          </v-card>
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn @click="showDetailsDialog = false">Close</v-btn>
          <v-btn
            color="primary"
            @click="editCustomer(selectedCustomer)"
            v-if="auth.hasPermission('customer:edit')"
          >
            Edit
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Delete Confirmation -->
    <v-dialog v-model="showDeleteDialog" max-width="400">
      <v-card>
        <v-card-title>Delete Customer</v-card-title>
        <v-card-text>
          Are you sure you want to delete "{{ customerToDelete?.name }}"? This action cannot be undone.
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn @click="showDeleteDialog = false">Cancel</v-btn>
          <v-btn
            color="error"
            @click="deleteCustomer"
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
import type { Customer } from '~/types/api'

// Stores
const auth = useERPAuthStore()
const currency = useCurrencyStore()

// State
const customers = ref<Customer[]>([])
const loading = ref(false)
const saving = ref(false)
const deleting = ref(false)
const searchQuery = ref('')
const selectedStatus = ref('')
const selectedCategory = ref('')
const dateRange = ref('')
const currentPage = ref(1)
const itemsPerPage = ref(10)

// Dialogs
const showCreateDialog = ref(false)
const showDetailsDialog = ref(false)
const showDeleteDialog = ref(false)
const selectedCustomer = ref<Customer | null>(null)
const customerToDelete = ref<Customer | null>(null)

// Form
const validForm = ref(false)
const customerForm = ref()

const customerData = ref({
  name: '',
  email: '',
  phone: '',
  taxId: '',
  creditLimit: 0,
  address: {
    street: '',
    city: '',
    state: '',
    postalCode: '',
    country: ''
  }
})

// Customer statistics
const customerStats = ref({
  total: 0,
  active: 0,
  newThisMonth: 0,
  totalRevenue: 0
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
  { title: 'Customer', key: 'name', sortable: true },
  { title: 'Contact', key: 'contact', sortable: true },
  { title: 'Address', key: 'address', sortable: true },
  { title: 'Financial', key: 'financial', sortable: true },
  { title: 'Status', key: 'status', sortable: true },
  { title: 'Actions', key: 'actions', sortable: false, width: '120px' }
])

// Computed
const filteredCustomers = computed(() => {
  let filtered = [...customers.value]
  
  // Status filter
  if (selectedStatus.value) {
    const isActive = selectedStatus.value === 'active'
    filtered = filtered.filter(customer => customer.isActive === isActive)
  }
  
  // Search filter
  if (searchQuery.value) {
    const search = searchQuery.value.toLowerCase()
    filtered = filtered.filter(customer => 
      customer.name.toLowerCase().includes(search) ||
      customer.email.toLowerCase().includes(search) ||
      customer.phone?.toLowerCase().includes(search) ||
      customer.taxId?.toLowerCase().includes(search)
    )
  }
  
  // Category filter
  if (selectedCategory.value) {
    filtered = filtered.filter(customer => 
      customer.name.toLowerCase().includes(selectedCategory.value.toLowerCase())
    )
  }
  
  return filtered
})

// Methods
const loadCustomers = async () => {
  loading.value = true
  try {
    // Mock customers data - replace with actual API call
    const mockCustomers: Customer[] = [
      {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+1234567890',
        address: {
          street: '123 Main St',
          city: 'New York',
          state: 'NY',
          postalCode: '10001',
          country: 'USA'
        },
        taxId: 'TAX123456',
        creditLimit: 1000,
        currentBalance: 0,
        isActive: true,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
        totalPurchases: 2500
      }
    ]
    
    customers.value = mockCustomers
    calculateCustomerStats()
  } catch (error) {
    console.error('Failed to load customers:', error)
  } finally {
    loading.value = false
  }
}

const calculateCustomerStats = () => {
  const currentMonth = new Date().getMonth()
  const currentYear = new Date().getFullYear()
  
  customerStats.value = {
    total: customers.value.length,
    active: customers.value.filter(customer => customer.isActive).length,
    newThisMonth: customers.value.filter(customer => {
      const createdDate = new Date(customer.createdAt)
      return createdDate.getMonth() === currentMonth && createdDate.getFullYear() === currentYear
    }).length,
    totalRevenue: customers.value.reduce((sum, customer) => sum + (customer.totalPurchases || 0), 0)
  }
}

const searchCustomers = () => {
  currentPage.value = 1
}

const filterCustomers = () => {
  currentPage.value = 1
}

const viewCustomer = (customer: Customer) => {
  selectedCustomer.value = customer
  showDetailsDialog.value = true
}

const editCustomer = (customer: Customer) => {
  selectedCustomer.value = customer
  customerData.value = {
    name: customer.name,
    email: customer.email,
    phone: customer.phone || '',
    taxId: customer.taxId || '',
    creditLimit: customer.creditLimit || 0,
    address: {
      street: customer.address?.street || '',
      city: customer.address?.city || '',
      state: customer.address?.state || '',
      postalCode: customer.address?.postalCode || '',
      country: customer.address?.country || ''
    }
  }
  showCreateDialog.value = true
}

const confirmDelete = (customer: Customer) => {
  customerToDelete.value = customer
  showDeleteDialog.value = true
}

const deleteCustomer = async () => {
  if (!customerToDelete.value) return
  
  deleting.value = true
  try {
    // await apiService.deleteCustomer(customerToDelete.value.id)
    console.log('Deleting customer:', customerToDelete.value.name)
    
    showDeleteDialog.value = false
    customerToDelete.value = null
    await loadCustomers()
  } catch (error) {
    console.error('Failed to delete customer:', error)
  } finally {
    deleting.value = false
  }
}

const saveCustomer = async () => {
  if (!validForm.value) return
  
  saving.value = true
  try {
    if (selectedCustomer.value?.id) {
      // await apiService.updateCustomer(selectedCustomer.value.id, customerData.value)
      console.log('Updating customer:', customerData.value)
    } else {
      // await apiService.createCustomer(customerData.value)
      console.log('Creating customer:', customerData.value)
    }
    
    showCreateDialog.value = false
    selectedCustomer.value = null
    resetForm()
    await loadCustomers()
  } catch (error) {
    console.error('Failed to save customer:', error)
  } finally {
    saving.value = false
  }
}

const toggleCustomerStatus = async (customer: Customer) => {
  try {
    // await apiService.updateCustomer(customer.id, { isActive: !customer.isActive })
    console.log('Toggling customer status:', customer.name)
    await loadCustomers()
  } catch (error) {
    console.error('Failed to toggle customer status:', error)
  }
}

const viewOrderHistory = (customer: Customer) => {
  navigateTo(`/worker/orders?customer=${customer.id}`)
}

const viewInvoices = (customer: Customer) => {
  console.log('Viewing invoices for customer:', customer.name)
  // Navigate to invoices page
}

const resetForm = () => {
  customerData.value = {
    name: '',
    email: '',
    phone: '',
    taxId: '',
    creditLimit: 0,
    address: {
      street: '',
      city: '',
      state: '',
      postalCode: '',
      country: ''
    }
  }
  if (customerForm.value) {
    customerForm.value.reset()
  }
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString()
}

// Lifecycle
onMounted(() => {
  loadCustomers()
})
</script>

<style scoped>
.customers {
  padding: 24px;
  min-height: 100vh;
}

.stat-card {
  border-left: 4px solid;
  border-left-color: rgb(var(--v-theme-primary));
}

:deep(.v-data-table) {
  border-radius: 8px;
}
</style>
