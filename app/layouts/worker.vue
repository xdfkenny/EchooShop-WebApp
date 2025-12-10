<template>
  <v-app>
    <!-- Worker Navigation Sidebar -->
    <v-navigation-drawer
      v-model="drawer"
      :rail="rail"
      expand-on-hover
      permanent
      class="worker-sidebar"
    >
      <!-- Worker Header -->
      <v-list-item
        :title="erpAuth.workerSession?.userName || 'Worker'"
        nav
      >
        <template #prepend>
          <v-avatar color="primary" size="32">
            <v-icon>mdi-account-tie</v-icon>
          </v-avatar>
        </template>
        <template #append>
          <v-btn
            variant="text"
            icon="mdi-chevron-left"
            @click.stop="rail = !rail"
          />
        </template>
      </v-list-item>

      <v-divider />

      <!-- Navigation Menu -->
      <v-list density="compact" nav>
        <!-- Dashboard -->
        <v-list-item
          to="/worker/dashboard"
          prepend-icon="mdi-view-dashboard"
          title="Dashboard"
          value="dashboard"
        />

        <!-- Product Management -->
        <v-list-group value="products">
          <template #activator="{ props }">
            <v-list-item v-bind="props" title="Products">
              <template #prepend>
                <v-icon>mdi-package-variant</v-icon>
              </template>
            </v-list-item>
          </template>
          <v-list-item
            to="/worker/products/manage"
            prepend-icon="mdi-format-list-bulleted"
            title="Manage Products"
            value="products-manage"
          />
          <v-list-item
            to="/worker/products/categories"
            prepend-icon="mdi-folder-multiple"
            title="Categories"
            value="products-categories"
          />
          <v-list-item
            to="/worker/products/inventory"
            prepend-icon="mdi-warehouse"
            title="Inventory"
            value="products-inventory"
          />
          <v-list-item
            to="/worker/products/pricing"
            prepend-icon="mdi-currency-usd"
            title="Pricing"
            value="products-pricing"
          />
        </v-list-group>

        <!-- Order Management -->
        <v-list-group value="orders">
          <template #activator="{ props }">
            <v-list-item v-bind="props" title="Orders">
              <template #prepend>
                <v-icon>mdi-receipt-text</v-icon>
              </template>
            </v-list-item>
          </template>
          <v-list-item
            to="/worker/orders/process"
            prepend-icon="mdi-playlist-edit"
            title="Process Orders"
            value="orders-process"
          />
          <v-list-item
            to="/worker/orders/settle"
            prepend-icon="mdi-cash-register"
            title="Settlement"
            value="orders-settle"
          />
          <v-list-item
            to="/worker/orders/parked"
            prepend-icon="mdi-pause-circle"
            title="Parked Orders"
            value="orders-parked"
          />
        </v-list-group>

        <!-- Purchase Management -->
        <v-list-group value="purchase">
          <template #activator="{ props }">
            <v-list-item v-bind="props" title="Purchase">
              <template #prepend>
                <v-icon>mdi-cart-arrow-down</v-icon>
              </template>
            </v-list-item>
          </template>
          <v-list-item
            to="/worker/purchase/suppliers"
            prepend-icon="mdi-account-group"
            title="Suppliers"
            value="purchase-suppliers"
          />
          <v-list-item
            to="/worker/purchase/orders"
            prepend-icon="mdi-file-document-plus"
            title="Purchase Orders"
            value="purchase-orders"
          />
          <v-list-item
            to="/worker/purchase/inbound"
            prepend-icon="mdi-package-down"
            title="Inbound"
            value="purchase-inbound"
          />
        </v-list-group>

        <!-- Customer Management -->
        <v-list-item
          to="/worker/customers"
          prepend-icon="mdi-account-multiple"
          title="Customers"
          value="customers"
        />

        <!-- Device Management -->
        <v-list-item
          to="/worker/devices"
          prepend-icon="mdi-devices"
          title="Devices"
          value="devices"
        />

        <!-- Logging & Audit -->
        <v-list-group value="logs">
          <template #activator="{ props }">
            <v-list-item v-bind="props" title="Logs">
              <template #prepend>
                <v-icon>mdi-file-document-multiple</v-icon>
              </template>
            </v-list-item>
          </template>
          <v-list-item
            to="/worker/logs/audit"
            prepend-icon="mdi-eye-check"
            title="Audit Trail"
            value="logs-audit"
          />
          <v-list-item
            to="/worker/logs/system"
            prepend-icon="mdi-server"
            title="System Logs"
            value="logs-system"
          />
        </v-list-group>

        <!-- System Settings -->
        <v-list-group value="settings">
          <template #activator="{ props }">
            <v-list-item v-bind="props" title="Settings">
              <template #prepend>
                <v-icon>mdi-cog</v-icon>
              </template>
            </v-list-item>
          </template>
          <v-list-item
            to="/worker/settings/system"
            prepend-icon="mdi-application-cog"
            title="System"
            value="settings-system"
          />
          <v-list-item
            to="/worker/settings/currency"
            prepend-icon="mdi-currency-exchange"
            title="Currency"
            value="settings-currency"
          />
          <v-list-item
            to="/worker/settings/users"
            prepend-icon="mdi-account-key"
            title="Users"
            value="settings-users"
          />
        </v-list-group>

        <!-- Print Management -->
        <v-list-item
          to="/worker/print"
          prepend-icon="mdi-printer"
          title="Print"
          value="print"
        />

        <!-- File Upload -->
        <v-list-item
          to="/worker/upload"
          prepend-icon="mdi-cloud-upload"
          title="Upload"
          value="upload"
        />
      </v-list>

      <v-divider />

      <!-- User Actions -->
      <v-list density="compact" nav>
        <v-list-item
          prepend-icon="mdi-logout"
          title="Logout"
          @click="handleLogout"
        />
        <v-list-item
          prepend-icon="mdi-theme-light-dark"
          title="Toggle Theme"
          @click="themeToggle.toggleTheme"
        />
      </v-list>
    </v-navigation-drawer>

    <!-- Main App Bar -->
    <v-app-bar>
      <v-app-bar-nav-icon @click="rail = !rail" />
      <v-app-bar-title>{{ pageTitle }}</v-app-bar-title>
      
      <v-spacer />

      <!-- Quick Actions -->
      <v-btn icon="mdi-bell" variant="text">
        <v-badge content="3" color="error">
          <v-icon>mdi-bell</v-icon>
        </v-badge>
      </v-btn>

      <v-btn icon="mdi-refresh" variant="text" @click="refreshData">
        <v-icon>mdi-refresh</v-icon>
      </v-btn>

      <!-- User Menu -->
      <v-menu>
        <template #activator="{ props }">
          <v-btn icon v-bind="props">
            <v-avatar color="primary" size="32">
              <v-icon>mdi-account-tie</v-icon>
            </v-avatar>
          </v-btn>
        </template>
        <v-list>
          <v-list-item prepend-icon="mdi-account" title="Profile" />
          <v-list-item prepend-icon="mdi-cog" title="Settings" />
          <v-divider />
          <v-list-item
            prepend-icon="mdi-logout"
            title="Logout"
            @click="handleLogout"
          />
        </v-list>
      </v-menu>
    </v-app-bar>

    <!-- Main Content -->
    <v-main>
      <v-container fluid class="pa-4">
        <!-- Loading State -->
        <div v-if="erpAuth.isLoading" class="d-flex justify-center align-center" style="height: 400px;">
          <v-progress-circular indeterminate size="64" color="primary" />
        </div>

        <!-- Error State -->
        <v-alert
          v-else-if="erpAuth.errorMessage"
          type="error"
          prominent
          class="mb-4"
        >
          {{ erpAuth.errorMessage }}
        </v-alert>

        <!-- Page Content -->
        <slot v-else />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { useERPAuthStore } from '~/stores/erpAuthStore'
import { useAppTheme } from '~/composables/useTheme'

// Layout meta
// Note: Middleware is applied at page level, not layout level

// Composables
const erpAuth = useERPAuthStore()
const themeToggle = useAppTheme()

// State
const drawer = ref(true)
const rail = ref(false)

// Computed
const route = useRoute()
const pageTitle = computed(() => {
  const path = route.path
  if (path.includes('/dashboard')) return 'Dashboard'
  if (path.includes('/products')) return 'Product Management'
  if (path.includes('/orders')) return 'Order Management'
  if (path.includes('/purchase')) return 'Purchase Management'
  if (path.includes('/customers')) return 'Customer Management'
  if (path.includes('/devices')) return 'Device Management'
  if (path.includes('/logs')) return 'Logs & Audit'
  if (path.includes('/settings')) return 'System Settings'
  if (path.includes('/print')) return 'Print Management'
  if (path.includes('/upload')) return 'File Upload'
  return 'ERP System'
})

// Methods
const handleLogout = async () => {
  await erpAuth.logoutWorker()
  await navigateTo('/worker/login')
}

const refreshData = () => {
  // Trigger data refresh for current page
  window.location.reload()
}

// Initialize
onMounted(async () => {
  await erpAuth.initialize()
})
</script>

<style scoped>
.worker-sidebar {
  border-right: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
}

/* Dark theme support */
.v-theme--dark .worker-sidebar {
  border-right-color: rgba(255, 255, 255, 0.12);
}

/* Responsive adjustments */
@media (max-width: 960px) {
  .v-navigation-drawer {
    position: fixed;
    top: 0;
    left: 0;
    z-index: 1006;
  }
}
</style>
