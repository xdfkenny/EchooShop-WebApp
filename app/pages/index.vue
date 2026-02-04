<template>
  <div class="min-h-screen bg-gray-50 dark:bg-slate-950 pb-32"> <!-- Padding bottom for Dock -->
    <TheHeader :hide-logo="true" :hide-user-icon="true" />
    
    <div class="container mx-auto max-w-lg"> <!-- Mobile width constraint if on desktop, otherwise full width -->
      <ProductGrid :products="products" :loading="loading" />
    </div>

    <TheDock :items="dockItems" />
  </div>
</template>

<script setup lang="ts">
import { useProducts } from '~/composables/useProducts'

const { products, fetchProducts, loading } = useProducts()

// Fetch products during SSR and hydrate on client
await useAsyncData('products', () => fetchProducts())

const dockItems = useDockItems()
</script>
