<template>
  <div class="p-4">
    <MasonryWall
      :items="products"
      :column-width="150"
      :gap="16"
    >
      <template #default="{ item }">
        <ProductCard :product="item" />
      </template>
    </MasonryWall>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'

defineProps({
  products: {
    type: Array as PropType<any[]>,
    default: () => []
  }
})
</script>

<style scoped>
/* vue-masonry-css requires this for gutter to work properly sometimes if not globally set, but usually it handles it via inline styles. 
   We might need to ensure the container doesn't overflow horizontally unexpectedly. 
*/
</style>
