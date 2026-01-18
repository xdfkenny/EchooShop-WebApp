<template>
  <div class="min-h-screen bg-white pb-24">
    <TheHeader />
    
    <div class="w-full max-w-lg mx-auto px-4 mt-6">
      <h1 class="text-2xl font-bold mb-6 mt-4">Favorites</h1>

      <div v-if="favorites.length === 0" class="flex flex-col items-center justify-center py-12 text-center">
        <div class="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
          <Icon name="lucide:heart" class="w-8 h-8 text-gray-300" />
        </div>
        <p class="text-gray-500 mb-6">You have no favorite items yet.</p>
        <NuxtLink 
          to="/" 
          class="inline-block px-6 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-colors"
        >
          Browse Products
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
import { h, resolveComponent } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const Icon = resolveComponent('Icon')

const { favorites, removeFromFavorites } = useFavorites()
const remove = (id: number | string) => removeFromFavorites(id)

const dockItems = [
  {
    icon: () => h(Icon, { name: 'lucide:home', class: 'w-6 h-6 text-gray-700 dark:text-gray-200' }),
    label: 'Home',
    onClick: () => router.push('/')
  },
  {
    icon: () => h(Icon, { name: 'lucide:shopping-cart', class: 'w-6 h-6 text-gray-700 dark:text-gray-200' }),
    label: 'Cart',
    onClick: () => router.push('/cart')
  },
  {
    icon: () => h(Icon, { name: 'lucide:heart', class: 'w-6 h-6 text-gray-700 dark:text-gray-200' }),
    label: 'Favorites',
    onClick: () => router.push('/favorites')
  },
  {
    icon: () => h(Icon, { name: 'lucide:user', class: 'w-6 h-6 text-gray-700 dark:text-gray-200' }),
    label: 'User',
    onClick: () => router.push('/user')
  }
]
</script>
