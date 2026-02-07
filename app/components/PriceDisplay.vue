<template>
  <div class="font-bold text-gray-900 dark:text-white">
    {{ formattedPrice }}
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  price: number
  currency?: string
}>()

const formattedPrice = computed(() => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: props.currency || 'USD',
  }).format(props.price)
})
</script>
