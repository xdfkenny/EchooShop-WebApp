<template>
  <div class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
    <div class="space-y-3">
      <div class="flex justify-between text-sm">
        <span class="text-gray-500">{{ $t('cart.subtotal') }}</span>
        <PriceDisplay :price="subtotal" currency="USD" />
      </div>
      
      <div class="flex justify-between text-sm">
        <span class="text-gray-500">{{ $t('cart.tax') }}</span>
        <PriceDisplay :price="tax" currency="USD" />
      </div>
      
      <div class="border-t border-gray-100 pt-3">
        <div class="flex justify-between font-semibold">
          <span class="text-gray-900">{{ $t('cart.total') }}</span>
          <PriceDisplay :price="total" currency="USD" class="text-lg" />
        </div>
      </div>
    </div>
    
    <button 
      class="w-full mt-4 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-colors active:scale-[0.98]"
      @click="router.push(localePath('/checkout'))"
    >
      {{ $t('cart.checkout') }}
    </button>
    
    <button 
      class="w-full mt-2 py-2 text-gray-500 text-sm hover:text-gray-700 transition-colors"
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
