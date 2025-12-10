<template>
  <v-app>
    <SpeedInsights />
    <SkipNavigation />
    <GlobalHeader />
    <BreadcrumbNavigation v-if="showBreadcrumbs" />
    <v-main>
      <slot />
    </v-main>
    <v-bottom-navigation v-if="route.path !== '/landing'">
      <v-btn to="/home">
        <v-icon>mdi-home</v-icon>
        <span>Inicio</span>
      </v-btn>
      <v-btn to="/categories">
        <v-icon>mdi-view-list</v-icon>
        <span>Categorías</span>
      </v-btn>
      <v-btn to="/products">
        <v-icon>mdi-view-grid</v-icon>
        <span>Productos</span>
      </v-btn>
      <v-btn to="/cart">
        <v-icon>mdi-cart</v-icon>
        <span>Carrito</span>
      </v-btn>
      <v-btn to="/orders">
        <v-icon>mdi-package-variant</v-icon>
        <span>Pedidos</span>
      </v-btn>
      <v-btn to="/chat">
        <v-icon>mdi-chat</v-icon>
        <span>Chat</span>
      </v-btn>
      <v-btn to="/setting">
        <v-icon>mdi-cog</v-icon>
        <span>Configuración</span>
      </v-btn>
    </v-bottom-navigation>
    
    <!-- Global Components -->
    <GlobalLoading :is-loading="isLoading" :message="loadingMessage" />
    <NotificationSystem 
      :notifications="notifications" 
      @remove="removeNotification" 
    />
  </v-app>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useUser } from '~/composables/useUser'
import { useNotifications } from '~/composables/useNotifications'
import SkipNavigation from '~/components/SkipNavigation.vue'
import { SpeedInsights } from '@vercel/speed-insights/vue'

const { checkAuthStatus } = useUser()
const { notifications, removeNotification } = useNotifications()
const route = useRoute()

// Global loading state
const isLoading = ref(false)
const loadingMessage = ref('')

// Show breadcrumbs on all pages except home and landing
const showBreadcrumbs = computed(() => {
  const excludedPaths = ['/home', '/landing', '/']
  return !excludedPaths.includes(route.path)
})

// Check authentication status when app loads
onMounted(() => {
  checkAuthStatus()
})

// Expose loading functions globally
defineExpose({
  showLoading: (message?: string) => {
    isLoading.value = true
    loadingMessage.value = message || ''
  },
  hideLoading: () => {
    isLoading.value = false
    loadingMessage.value = ''
  }
})
</script>
