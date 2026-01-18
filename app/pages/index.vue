<template>
  <div class="min-h-screen bg-white pb-32"> <!-- Padding bottom for Dock -->
    <TheHeader />
    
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
const Icon = resolveComponent('Icon')

const products = ref([
  {
    id: 1,
    name: 'Modern Lamp',
    description: 'Minimalist desk lamp with adjustable brightness.',
    price: 45.00,
    currency: 'USD',
    image: '/placeholder.png'
  },
  {
    id: 2,
    name: 'Ceramic Vase',
    description: 'Handcrafted ceramic vase for your flowers.',
    price: 32.50,
    currency: 'USD',
    image: '/placeholder.png'
  },
  {
    id: 3,
    name: 'Wireless Earbuds',
    description: 'High quality sound with noise cancellation.',
    price: 129.99,
    currency: 'USD',
    image: '/placeholder.png'
  },
  {
    id: 4,
    name: 'Leather Notebook',
    description: 'Premium leather notebook for your thoughts.',
    price: 24.00,
    currency: 'USD',
    image: '/placeholder.png'
  },
  {
    id: 5,
    name: 'Smart Watch',
    description: 'Track your fitness and stay connected.',
    price: 199.00,
    currency: 'USD',
    image: '/placeholder.png'
  },
   {
    id: 6,
    name: 'Coffee Mug',
    description: 'Double-walled glass coffee mug.',
    price: 15.00,
    currency: 'USD',
    image: '/placeholder.png'
  }
])

const dockItems = computed(() => [
  {
    icon: () => h(Icon, { name: 'lucide:home', class: 'w-6 h-6 text-gray-700 dark:text-gray-200' }),
    label: t('nav.home'),
    onClick: () => router.push('/')
  },
  {
    icon: () => h(Icon, { name: 'lucide:shopping-cart', class: 'w-6 h-6 text-gray-700 dark:text-gray-200' }),
    label: t('nav.cart'),
    onClick: () => router.push('/cart')
  },
  {
    icon: () => h(Icon, { name: 'lucide:heart', class: 'w-6 h-6 text-gray-700 dark:text-gray-200' }),
    label: t('nav.favorites'),
    onClick: () => router.push('/favorites')
  },
  {
    icon: () => h(Icon, { name: 'lucide:user', class: 'w-6 h-6 text-gray-700 dark:text-gray-200' }),
    label: t('nav.user'),
    onClick: () => router.push('/user')
  }
])
</script>
