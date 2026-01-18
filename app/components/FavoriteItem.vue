<template>
  <div class="flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm border border-gray-100">
    <img 
      :src="product.image || '/placeholder.png'" 
      :alt="product.name"
      class="w-16 h-16 object-cover rounded-md"
    />
    
    <div class="flex-1 min-w-0">
      <h3 class="font-medium text-gray-900 text-sm truncate">{{ product.name }}</h3>
      <PriceDisplay :price="product.price" :currency="product.currency" class="text-sm" />
    </div>
    
    <button 
      @click="$emit('remove', product.id)"
      class="w-8 h-8 flex items-center justify-center rounded-full hover:bg-red-50 transition-colors"
      aria-label="Remove favorite"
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
