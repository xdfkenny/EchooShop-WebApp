<template>
  <div class="worker-dashboard">
    <!-- Welcome Section -->
    <v-row class="mb-6">
      <v-col cols="12">
        <v-card class="welcome-card" elevation="2">
          <v-card-text>
            <div class="d-flex align-center justify-space-between">
              <div>
                <h1 class="text-h4 font-weight-bold mb-2">
                  Welcome back, {{ erpAuth.workerSession?.userName || 'Worker' }}!
                </h1>
                <p class="text-body-1 text-medium-emphasis">
                  Here's what's happening in your system today
                </p>
              </div>
              <v-avatar size="80" color="primary">
                <v-icon size="40">mdi-account-tie</v-icon>
              </v-avatar>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Quick Stats -->
    <v-row class="mb-6">
      <v-col cols="12" sm="6" md="3">
        <v-card class="stat-card" elevation="2">
          <v-card-text>
            <div class="d-flex align-center">
              <v-avatar color="blue" size="48" class="mr-4">
                <v-icon>mdi-package-variant</v-icon>
              </v-avatar>
              <div>
                <div class="text-h5 font-weight-bold">{{ stats.totalProducts }}</div>
                <div class="text-body-2 text-medium-emphasis">Total Products</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="3">
        <v-card class="stat-card" elevation="2">
          <v-card-text>
            <div class="d-flex align-center">
              <v-avatar color="green" size="48" class="mr-4">
                <v-icon>mdi-receipt-text</v-icon>
              </v-avatar>
              <div>
                <div class="text-h5 font-weight-bold">{{ stats.pendingOrders }}</div>
                <div class="text-body-2 text-medium-emphasis">Pending Orders</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="3">
        <v-card class="stat-card" elevation="2">
          <v-card-text>
            <div class="d-flex align-center">
              <v-avatar color="orange" size="48" class="mr-4">
                <v-icon>mdi-account-multiple</v-icon>
              </v-avatar>
              <div>
                <div class="text-h5 font-weight-bold">{{ stats.totalCustomers }}</div>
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
              <v-avatar color="purple" size="48" class="mr-4">
                <v-icon>mdi-currency-usd</v-icon>
              </v-avatar>
              <div>
                <div class="text-h5 font-weight-bold">${{ stats.totalRevenue.toLocaleString() }}</div>
                <div class="text-body-2 text-medium-emphasis">Total Revenue</div>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Quick Actions -->
    <v-row class="mb-6">
      <v-col cols="12">
        <v-card elevation="2">
          <v-card-title class="d-flex align-center">
            <v-icon class="mr-2">mdi-lightning-bolt</v-icon>
            Quick Actions
          </v-card-title>
          <v-card-text>
            <v-row>
              <v-col cols="12" sm="6" md="4" lg="2">
                <v-btn
                  color="primary"
                  variant="outlined"
                  block
                  prepend-icon="mdi-plus"
                  @click="navigateTo('/worker/products/manage?action=create')"
                >
                  New Product
                </v-btn>
              </v-col>
              <v-col cols="12" sm="6" md="4" lg="2">
                <v-btn
                  color="success"
                  variant="outlined"
                  block
                  prepend-icon="mdi-receipt-plus"
                  @click="navigateTo('/worker/orders/process?action=create')"
                >
                  New Order
                </v-btn>
              </v-col>
              <v-col cols="12" sm="6" md="4" lg="2">
                <v-btn
                  color="info"
                  variant="outlined"
                  block
                  prepend-icon="mdi-account-plus"
                  @click="navigateTo('/worker/customers?action=create')"
                >
                  New Customer
                </v-btn>
              </v-col>
              <v-col cols="12" sm="6" md="4" lg="2">
                <v-btn
                  color="warning"
                  variant="outlined"
                  block
                  prepend-icon="mdi-cart-arrow-down"
                  @click="navigateTo('/worker/purchase/orders?action=create')"
                >
                  Purchase Order
                </v-btn>
              </v-col>
              <v-col cols="12" sm="6" md="4" lg="2">
                <v-btn
                  color="error"
                  variant="outlined"
                  block
                  prepend-icon="mdi-printer"
                  @click="navigateTo('/worker/print')"
                >
                  Print Docs
                </v-btn>
              </v-col>
              <v-col cols="12" sm="6" md="4" lg="2">
                <v-btn
                  color="secondary"
                  variant="outlined"
                  block
                  prepend-icon="mdi-chart-line"
                  @click="navigateTo('/worker/logs/audit')"
                >
                  View Reports
                </v-btn>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Recent Activity & System Status -->
    <v-row>
      <v-col cols="12" md="8">
        <v-card elevation="2">
          <v-card-title class="d-flex align-center">
            <v-icon class="mr-2">mdi-history</v-icon>
            Recent Activity
          </v-card-title>
          <v-card-text>
            <v-timeline density="compact">
              <v-timeline-item
                v-for="activity in recentActivity"
                :key="activity.id"
                :dot-color="activity.color"
                size="small"
              >
                <div class="d-flex justify-space-between align-start">
                  <div>
                    <div class="font-weight-medium">{{ activity.title }}</div>
                    <div class="text-body-2 text-medium-emphasis">{{ activity.description }}</div>
                  </div>
                  <div class="text-caption text-medium-emphasis">{{ activity.time }}</div>
                </div>
              </v-timeline-item>
            </v-timeline>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card elevation="2">
          <v-card-title class="d-flex align-center">
            <v-icon class="mr-2">mdi-server</v-icon>
            System Status
          </v-card-title>
          <v-card-text>
            <div class="mb-4">
              <div class="d-flex justify-space-between mb-2">
                <span class="text-body-2">Database</span>
                <v-chip color="success" size="x-small">Online</v-chip>
              </div>
              <v-progress-linear
                model-value="95"
                color="success"
                height="4"
                rounded
              />
            </div>

            <div class="mb-4">
              <div class="d-flex justify-space-between mb-2">
                <span class="text-body-2">API Server</span>
                <v-chip color="success" size="x-small">Online</v-chip>
              </div>
              <v-progress-linear
                model-value="88"
                color="success"
                height="4"
                rounded
              />
            </div>

            <div class="mb-4">
              <div class="d-flex justify-space-between mb-2">
                <span class="text-body-2">Storage</span>
                <v-chip color="warning" size="x-small">78%</v-chip>
              </div>
              <v-progress-linear
                model-value="78"
                color="warning"
                height="4"
                rounded
              />
            </div>

            <div class="d-flex justify-space-between mb-2">
              <span class="text-body-2">Active Users</span>
              <span class="font-weight-medium">{{ systemStatus.activeUsers }}</span>
            </div>

            <div class="d-flex justify-space-between">
              <span class="text-body-2">Uptime</span>
              <span class="font-weight-medium">{{ systemStatus.uptime }}</span>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script setup lang="ts">
import { useERPAuthStore } from '~/stores/erpAuthStore'

// Page meta
definePageMeta({
  layout: 'worker'
})

// Composables
const erpAuth = useERPAuthStore()

// State
const stats = ref({
  totalProducts: 1247,
  pendingOrders: 23,
  totalCustomers: 892,
  totalRevenue: 45680
})

const recentActivity = ref([
  {
    id: 1,
    title: 'New Order Created',
    description: 'Order #1234 for Customer John Doe',
    time: '2 minutes ago',
    color: 'success'
  },
  {
    id: 2,
    title: 'Product Updated',
    description: 'Product SKU-789 price updated',
    time: '15 minutes ago',
    color: 'info'
  },
  {
    id: 3,
    title: 'Low Stock Alert',
    description: 'Product SKU-456 is running low on stock',
    time: '1 hour ago',
    color: 'warning'
  },
  {
    id: 4,
    title: 'Payment Received',
    description: 'Payment for Order #1230 confirmed',
    time: '2 hours ago',
    color: 'success'
  },
  {
    id: 5,
    title: 'System Backup',
    description: 'Automated backup completed successfully',
    time: '4 hours ago',
    color: 'secondary'
  }
])

const systemStatus = ref({
  activeUsers: 12,
  uptime: '15 days, 7 hours'
})

// Methods
const refreshData = async () => {
  // Simulate data refresh
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  // Update stats with random variations
  stats.value = {
    totalProducts: stats.value.totalProducts + Math.floor(Math.random() * 5) - 2,
    pendingOrders: Math.max(0, stats.value.pendingOrders + Math.floor(Math.random() * 3) - 1),
    totalCustomers: stats.value.totalCustomers + Math.floor(Math.random() * 2),
    totalRevenue: stats.value.totalRevenue + Math.floor(Math.random() * 1000)
  }
}

// Initialize
onMounted(() => {
  // Simulate real-time updates
  setInterval(() => {
    refreshData()
  }, 30000) // Update every 30 seconds
})
</script>

<style scoped>
.worker-dashboard {
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.welcome-card {
  background: linear-gradient(135deg, var(--v-theme-primary) 0%, var(--v-theme-secondary) 100%);
  color: white;
}

.stat-card {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

/* Dark theme support */
.v-theme--dark .stat-card:hover {
  box-shadow: 0 4px 20px rgba(255, 255, 255, 0.1);
}

/* Responsive adjustments */
@media (max-width: 960px) {
  .text-h4 {
    font-size: 1.5rem !important;
  }
}
</style>
