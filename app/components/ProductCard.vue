<template>
  <NuxtLink 
    :to="localePath(`/product/${product.id}`)"
    class="bg-white rounded-lg overflow-hidden shadow-sm mb-4 block hover:shadow-md transition-shadow"
  >
    <div class="relative w-full aspect-[4/5]">
      <img
        :src="product.image || '/placeholder.png'"
        :alt="product.name"
        class="w-full h-full object-cover"
      />
    </div>
    <div class="p-3">
      <h3 class="font-medium text-gray-900 text-sm mb-1 line-clamp-2">{{ product.name }}</h3>
      <p class="text-xs text-gray-500 mb-2 line-clamp-2">{{ product.description }}</p>
      <div class="flex items-center justify-between gap-2">
        <PriceDisplay :price="product.price" :currency="product.currency" />
        <div class="flex items-center gap-2">
          <button 
            @click.stop="toggleFavorite"
            class="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors active:scale-95"
            :class="isFav ? 'text-red-500' : 'text-gray-400'"
            aria-label="Toggle favorite"
          >
            <Icon 
              :name="isFav ? 'lucide:heart' : 'lucide:heart'" 
              class="w-4 h-4" 
              :class="{ 'fill-current': isFav }"
            />
          </button>
          <button 
            @click.stop="handleAddToCart"
            class="w-8 h-8 flex items-center justify-center bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-colors active:scale-95"
            aria-label="Add to cart"
          >
            <Icon name="lucide:plus" class="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  </NuxtLink>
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

const props = defineProps({
  product: {
    type: Object as PropType<Product>,
    required: true
  }
})

const { addToCart } = useCart()
const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites()
const localePath = useLocalePath()

const isFav = computed(() => isFavorite(props.product.id))

const handleAddToCart = () => {
  addToCart(props.product)
}

const toggleFavorite = () => {
  if (isFav.value) {
    removeFromFavorites(props.product.id)
  } else {
    addToFavorites(props.product)
  }
}
</script>
