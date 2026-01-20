<template>
  <div class="min-h-screen bg-gray-50 dark:bg-slate-950 pb-32">
    <TheHeader :show-search="false" :hide-logo="true" :hide-user-icon="true" />
    
    <div class="container mx-auto max-w-lg px-4 py-6">
      
      <!-- Cart Items -->
      <div v-if="cartItems.length > 0" class="space-y-3 mb-6">
        <CartItem 
          v-for="item in cartItems" 
          :key="item.id" 
          :item="item"
          @remove="removeFromCart"
          @update-quantity="updateQuantity"
        />
      </div>
      
      <!-- Empty State -->
      <div v-else class="text-center py-16">
        <div class="w-16 h-16 mx-auto mb-4 bg-gray-100 dark:bg-slate-800 rounded-full flex items-center justify-center">
          <Icon name="lucide:shopping-cart" class="w-8 h-8 text-gray-400 dark:text-slate-600" />
        </div>
        <h2 class="text-lg font-medium text-gray-900 dark:text-white mb-2">{{ $t('cart.empty') }}</h2>
        <p class="text-gray-500 dark:text-slate-400 mb-6">{{ $t('cart.empty_hint') }}</p>
        <NuxtLink 
          :to="localePath('/')" 
          class="inline-block px-6 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-colors"
        >
          {{ $t('welcome.enter') }}
        </NuxtLink>
      </div>
      
      <!-- Cart Summary -->
      <CartSummary 
        v-if="cartItems.length > 0"
        :subtotal="cartTotal"
        @checkout="handleCheckout"
        @clear="clearCart"
      />
    </div>

    <TheDock :items="dockItems" />
  </div>
</template>

<script setup lang="ts">
import { h, resolveComponent, computed } from 'vue'
import { useRouter } from 'vue-router'

import { useI18n } from 'vue-i18n'

const router = useRouter()
const Icon = resolveComponent('Icon')
const { t } = useI18n()
const localePath = useLocalePath()

const { cartItems, cartTotal, removeFromCart, updateQuantity, clearCart, cartCount } = useCart()

const handleCheckout = () => {
  alert('Checkout functionality coming soon!')
}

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
