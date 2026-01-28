<template>
  <div class="min-h-screen bg-gray-50 dark:bg-slate-950 pb-32"> <!-- Padding bottom for Dock -->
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

const router = useRouter()
const { t } = useI18n()
const localePath = useLocalePath()
const Icon = resolveComponent('Icon')
const { cartCount } = useCart()

const { data: productsData } = await useAsyncData('products', () => $fetch('/api/products'))
const products = computed(() => productsData.value || [])

const dockItems = computed(() => [
  {
    icon: () => h(Icon, { name: 'lucide:home', class: 'w-6 h-6 text-gray-700 dark:text-gray-200' }),
    label: t('nav.home'),
    onClick: () => router.push(localePath('/'))
  },
  {
    icon: () => h(Icon, { name: 'lucide:shopping-cart', class: 'w-6 h-6 text-gray-700 dark:text-gray-200' }),
    label: t('nav.cart'),
    onClick: () => router.push(localePath('/cart')),
    badge: cartCount.value
  },
  {
    icon: () => h(Icon, { name: 'lucide:heart', class: 'w-6 h-6 text-gray-700 dark:text-gray-200' }),
    label: t('nav.favorites'),
    onClick: () => router.push(localePath('/favorites'))
  },
  {
    icon: () => h(Icon, { name: 'lucide:user', class: 'w-6 h-6 text-gray-700 dark:text-gray-200' }),
    label: t('nav.user'),
    onClick: () => router.push(localePath('/user'))
  }
])
</script>
