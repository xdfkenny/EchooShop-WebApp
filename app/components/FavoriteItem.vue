<template>
  <div class="flex items-center gap-3 p-3 bg-white dark:bg-slate-900 rounded-lg shadow-sm border border-gray-100 dark:border-slate-800">
    <NuxtImg 
      :src="product.image || '/placeholder.png'" 
      :alt="product.name"
      class="w-16 h-16 object-cover rounded-md"
      loading="lazy"
      decoding="async"
      width="64"
      height="64"
      sizes="64px"
      format="webp"
      quality="70"
    />
    
    <div class="flex-1 min-w-0">
      <h3 class="font-medium text-gray-900 dark:text-white text-sm truncate">{{ product.name }}</h3>
      <PriceDisplay :price="product.price" :currency="product.currency" class="text-sm dark:text-gray-300" />
    </div>
    
    <button 
      @click="$emit('remove', product.id)"
      class="w-8 h-8 flex items-center justify-center rounded-full hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
      :aria-label="$t('favorites.remove')"
    >
      <Icon name="lucide:heart-off" class="w-4 h-4 text-red-500" />
    </button>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'

interface Product {
  id: number | string
  name: string
  description: string
  price: number
  currency: string
  image?: string
}

defineProps({
  product: {
    type: Object as PropType<Product>,
    required: true
  }
})

defineEmits<{
  (e: 'remove', id: number | string): void
}>()
</script>
