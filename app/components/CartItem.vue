<template>
  <div class="flex items-center gap-3 p-3 bg-white dark:bg-slate-900 rounded-lg shadow-sm border border-gray-100 dark:border-slate-800">
    <NuxtImg 
      :src="item.image || '/placeholder.png'" 
      :alt="item.name"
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
      <h3 class="font-medium text-gray-900 dark:text-white text-sm truncate">{{ item.name }}</h3>
      <PriceDisplay :price="item.price" :currency="item.currency" class="text-sm" />
    </div>
    
    <div class="flex items-center gap-2">
      <button 
        @click="$emit('updateQuantity', item.id, item.quantity - 1)"
        class="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
        :aria-label="$t('common.decrease_quantity')"
      >
        <Icon name="lucide:minus" class="w-4 h-4 text-gray-600 dark:text-slate-400" />
      </button>
      
      <span class="w-8 text-center font-medium text-gray-900 dark:text-white">{{ item.quantity }}</span>
      
      <button 
        @click="$emit('updateQuantity', item.id, item.quantity + 1)"
        class="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
        :aria-label="$t('common.increase_quantity')"
      >
        <Icon name="lucide:plus" class="w-4 h-4 text-gray-600 dark:text-slate-400" />
      </button>
    </div>
    
    <button 
      @click="$emit('remove', item.id)"
      class="w-8 h-8 flex items-center justify-center rounded-full hover:bg-red-50 transition-colors"
      :aria-label="$t('common.remove_item')"
    >
      <Icon name="lucide:trash-2" class="w-4 h-4 text-red-500" />
    </button>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import type { CartItem } from '~/types'

defineProps({
  item: {
    type: Object as PropType<CartItem>,
    required: true
  }
})

defineEmits<{
  (e: 'remove', id: number | string): void
  (e: 'updateQuantity', id: number | string, quantity: number): void
}>()
</script>
