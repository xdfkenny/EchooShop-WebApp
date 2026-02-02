<template>
  <div class="min-h-screen bg-gray-50 dark:bg-slate-950 pb-32" v-loading="loading"> <!-- Padding bottom for Dock -->
    <TheHeader :hide-logo="true" :hide-user-icon="true" />
    
    <div class="container mx-auto max-w-lg"> <!-- Mobile width constraint if on desktop, otherwise full width -->
      <ProductGrid :products="products" />
    </div>

    <TheDock :items="dockItems" />
  </div>
</template>

<script setup lang="ts">
import { ref, h, resolveComponent, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useProducts } from '~/composables/useProducts'

const router = useRouter()
const { t } = useI18n()
const localePath = useLocalePath()
const Icon = resolveComponent('Icon')
const { cartCount } = useCart()

const { products, fetchProducts, loading } = useProducts()

// Fetch products during SSR and hydrate on client
await useAsyncData('products', () => fetchProducts())

const dockItems = useDockItems()
</script>
