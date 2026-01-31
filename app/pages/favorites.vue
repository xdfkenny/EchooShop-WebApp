<template>
  <div class="min-h-screen bg-gray-50 dark:bg-slate-950 pb-24">
    <TheHeader :hide-logo="true" :hide-user-icon="true" />
    
    <div class="w-full max-w-lg mx-auto px-4 mt-6">


      <div v-if="favorites.length === 0" class="flex flex-col items-center justify-center py-12 text-center">
        <div class="w-16 h-16 bg-gray-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
          <Icon name="lucide:heart" class="w-8 h-8 text-gray-300 dark:text-slate-600" />
        </div>
        <h2 class="text-lg font-medium text-gray-900 dark:text-white mb-2">Your favorite is empty</h2>
        <p class="text-gray-500 dark:text-slate-400 mb-6">{{ $t('favorites.empty') }}</p>
        <NuxtLink 
          :to="localePath('/')" 
          class="inline-block px-6 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-colors"
        >
          {{ $t('favorites.browse') }}
        </NuxtLink>
      </div>

      <div v-else class="grid gap-4 w-full">
        <FavoriteItem
          v-for="item in favorites"
          :key="item.id"
          :product="item"
          @remove="remove"
        />
      </div>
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

const { favorites, removeFromFavorites } = useFavorites()
const { cartItems, cartCount } = useCart()
const remove = (id: number | string) => removeFromFavorites(id)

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
