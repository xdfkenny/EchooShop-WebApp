<template>
  <div class="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-slate-800">
    <div class="space-y-3">
      <div class="flex justify-between text-sm">
        <span class="text-gray-500 dark:text-gray-400">{{ $t('cart.subtotal') }}</span>
        <PriceDisplay :price="subtotal" currency="USD" class="dark:text-white" />
      </div>
      
      <div class="flex justify-between text-sm">
        <span class="text-gray-500 dark:text-gray-400">{{ $t('cart.tax') }}</span>
        <PriceDisplay :price="tax" currency="USD" class="dark:text-white" />
      </div>
      
      <div class="border-t border-gray-100 dark:border-slate-800 pt-3">
        <div class="flex justify-between font-semibold">
          <span class="text-gray-900 dark:text-white">{{ $t('cart.total') }}</span>
          <PriceDisplay :price="total" currency="USD" class="text-lg dark:text-white" />
        </div>
      </div>
    </div>
    
    <button 
      class="w-full mt-4 py-3 bg-gray-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-xl font-medium hover:bg-gray-800 dark:hover:bg-white transition-colors active:scale-[0.98]"
      @click="router.push(localePath('/checkout'))"
    >
      {{ $t('cart.checkout') }}
    </button>
    
    <button 
      class="w-full mt-2 py-2 text-gray-500 dark:text-gray-400 text-sm hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
      @click="$emit('clear')"
    >
      {{ $t('cart.clear') }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const localePath = useLocalePath()

const props = defineProps<{
  subtotal: number
}>()

defineEmits<{
  (e: 'checkout'): void
  (e: 'clear'): void
}>()

const TAX_RATE = 0.08 // 8% tax

const tax = computed(() => props.subtotal * TAX_RATE)
const total = computed(() => props.subtotal + tax.value)
</script>
