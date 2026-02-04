<template>
  <div class="p-4">
    <div v-if="loading" class="grid grid-cols-2 gap-4 sm:grid-cols-3">
      <div
        v-for="n in skeletonCount"
        :key="n"
        class="rounded-lg bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-2 shadow-sm animate-pulse"
      >
        <div class="w-full aspect-[4/5] bg-gray-200 dark:bg-slate-800 rounded-md"></div>
        <div class="mt-3 space-y-2">
          <div class="h-3 bg-gray-200 dark:bg-slate-800 rounded w-5/6"></div>
          <div class="h-3 bg-gray-200 dark:bg-slate-800 rounded w-3/4"></div>
          <div class="h-4 bg-gray-200 dark:bg-slate-800 rounded w-1/3"></div>
        </div>
      </div>
    </div>

    <MasonryWall
      v-else-if="products.length"
      :items="products"
      :column-width="150"
      :gap="16"
    >
      <template #default="{ item }">
        <ProductCard :product="item" />
      </template>
    </MasonryWall>

    <div v-else class="flex flex-col items-center justify-center py-16 text-center">
      <div class="w-16 h-16 bg-gray-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
        <Icon name="lucide:package-search" class="w-7 h-7 text-gray-400 dark:text-slate-600" />
      </div>
      <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">{{ $t('products.empty_title') }}</h2>
      <p class="text-gray-500 dark:text-slate-400">{{ $t('products.empty_hint') }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'

defineProps({
  products: {
    type: Array as PropType<any[]>,
    default: () => []
  },
  loading: {
    type: Boolean,
    default: false
  },
  skeletonCount: {
    type: Number,
    default: 8
  }
})
</script>

<style scoped>
/* vue-masonry-css requires this for gutter to work properly sometimes if not globally set, but usually it handles it via inline styles. 
   We might need to ensure the container doesn't overflow horizontally unexpectedly. 
*/
</style>
