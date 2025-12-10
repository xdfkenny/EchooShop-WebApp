<template>
  <div class="orders-management">
    <div class="d-flex align-center justify-space-between mb-6">
      <h1 class="text-h4 font-weight-bold">Orders Management</h1>
      <div class="d-flex gap-2">
        <v-btn
          color="primary"
          prepend-icon="mdi-plus"
          @click="createOrder"
        >
          Create Order
        </v-btn>
        <v-btn
          color="success"
          prepend-icon="mdi-download"
          @click="exportOrders"
        >
          Export
        </v-btn>
      </div>
    </div>

    <!-- Stats Overview -->
    <v-row class="mb-6">
      <v-col cols="12" sm="6" md="3">
        <v-card class="stat-card" elevation="2">
          <v-card-text>
            <div class="d-flex align-center">
              <v-avatar color="primary" size="48" class="mr-3">
                <v-icon>mdi-shopping</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold">234</div>
                <div class="text-body-2 text-medium-emphasis">Total Orders</div>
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
                <v-icon>mdi-clock</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold">45</div>
                <div class="text-body-2 text-medium-emphasis">Pending</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12" sm="6" md="3">
        <v-card class="stat-card" elevation="2">
          <v-card-text>
            <div class="d-flex align-center">
              <v-avatar color="info" size="48" class="mr-3">
                <v-icon>mdi-truck</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold">12</div>
                <div class="text-body-2 text-medium-emphasis">In Transit</div>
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
                <v-icon>mdi-check-circle</v-icon>
              </v-avatar>
              <div>
                <div class="text-h4 font-weight-bold">177</div>
                <div class="text-body-2 text-medium-emphasis">Completed</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Orders Table -->
    <v-card elevation="2">
      <v-card-text>
        <v-data-table
          :headers="tableHeaders"
          :items="orders"
          :loading="loading"
          class="elevation-0"
        >
          <!-- Order Info -->
          <template #item.order="{ item }">
            <div>
              <div class="font-weight-medium">#{{ item.id }}</div>
              <div class="text-caption text-medium-emphasis">{{ item.date }}</div>
            </div>
          </template>

          <!-- Customer -->
          <template #item.customer="{ item }">
            <div>
              <div class="font-weight-medium">{{ item.customer }}</div>
              <div class="text-caption text-medium-emphasis">{{ item.email }}</div>
            </div>
          </template>

          <!-- Amount -->
          <template #item.amount="{ item }">
            <div class="font-weight-medium">${{ item.amount.toFixed(2) }}</div>
          </template>

          <!-- Status -->
          <template #item.status="{ item }">
            <v-chip
              :color="getStatusColor(item.status)"
              size="small"
              variant="flat"
            >
              {{ item.status }}
            </v-chip>
          </template>

          <!-- Payment -->
          <template #item.payment="{ item }">
            <v-chip
              :color="item.paymentStatus === 'Paid' ? 'success' : 'warning'"
              size="small"
              variant="flat"
            >
              {{ item.paymentStatus }}
            </v-chip>
          </template>

          <!-- Actions -->
          <template #item.actions="{ item }">
            <div class="d-flex gap-1">
              <v-btn
                icon="mdi-eye"
                size="small"
                variant="text"
                @click="viewOrder(item)"
              />
              <v-btn
                icon="mdi-pencil"
                size="small"
                variant="text"
                @click="editOrder(item)"
              />
            </div>
          </template>
        </v-data-table>
      </v-card-text>
    </v-card>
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
const loading = ref(false)

const orders = ref([
  {
    id: 'ORD-001',
    date: '2024-01-15',
    customer: 'John Doe',
    email: 'john@example.com',
    amount: 1299.99,
    status: 'Pending',
    paymentStatus: 'Paid'
  },
  {
    id: 'ORD-002',
    date: '2024-01-14',
    customer: 'Jane Smith',
    email: 'jane@example.com',
    amount: 89.99,
    status: 'In Transit',
    paymentStatus: 'Paid'
  },
  {
    id: 'ORD-003',
    date: '2024-01-13',
    customer: 'Bob Johnson',
    email: 'bob@example.com',
    amount: 456.50,
    status: 'Completed',
    paymentStatus: 'Paid'
  }
])

const tableHeaders = [
  { title: 'Order', key: 'order', sortable: true },
  { title: 'Customer', key: 'customer', sortable: true },
  { title: 'Amount', key: 'amount', sortable: true },
  { title: 'Status', key: 'status', sortable: true },
  { title: 'Payment', key: 'payment', sortable: true },
  { title: 'Actions', key: 'actions', sortable: false, width: '100px' }
]

// Methods
const getStatusColor = (status: string) => {
  switch (status) {
    case 'Pending': return 'warning'
    case 'In Transit': return 'info'
    case 'Completed': return 'success'
    case 'Cancelled': return 'error'
    default: return 'grey'
  }
}

const createOrder = () => {
  console.log('Create new order')
}

const exportOrders = () => {
  console.log('Export orders')
}

const viewOrder = (order: any) => {
  console.log('View order:', order)
}

const editOrder = (order: any) => {
  console.log('Edit order:', order)
}
</script>

<style scoped>
.orders-management {
  padding: 24px;
  min-height: 100vh;
}

.stat-card {
  border-left: 4px solid;
  border-left-color: rgb(var(--v-theme-primary));
}
</style>
