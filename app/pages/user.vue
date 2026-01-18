<template>
  <div class="min-h-screen bg-white pb-24">
    <TheHeader :show-search="false" />

    <div class="w-full max-w-lg mx-auto px-4 flex flex-col items-center mt-6">
      <h1 class="text-2xl font-bold mb-6 self-start">Your Profile</h1>
      <UserProfile />
    </div>

    <TheDock :items="dockItems" />
  </div>
</template>

<script setup lang="ts">
import { h, resolveComponent } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const Icon = resolveComponent('Icon')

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
