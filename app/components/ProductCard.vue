<template>
  <div class="bg-white dark:bg-slate-900 rounded-lg overflow-hidden shadow-sm mb-4 block hover:shadow-md transition-shadow relative border border-transparent dark:border-slate-800">
    <!-- Main Click Area -->
    <NuxtLink 
      :to="localePath(`/product/${product.id}`)"
      class="block"
    >
      <div class="relative w-full aspect-[4/5]">
        <NuxtImg
          :src="product.image || '/placeholder.png'"
          :alt="product.name"
          class="w-full h-full object-cover"
          loading="lazy"
          decoding="async"
          width="400"
          height="500"
          sizes="(max-width: 640px) 45vw, 200px"
          format="webp"
          quality="70"
        />
      </div>
      <div class="px-3 pt-3 pb-1">
        <h3 class="font-medium text-gray-900 dark:text-white text-sm mb-1 line-clamp-2">{{ product.name }}</h3>
        <p class="text-xs text-gray-500 dark:text-gray-400 mb-2 line-clamp-2">{{ product.description }}</p>
      </div>
    </NuxtLink>

    <!-- Action Area (Separate from link to avoid bubbling issues) -->
    <div class="px-3 pb-3">
      <div class="flex items-center justify-between gap-2">
        <PriceDisplay :price="product.price" :currency="product.currency" />
        <div class="flex items-center gap-2 relative z-10">
          <button 
            @click.stop.prevent="toggleFavorite"
            class="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors active:scale-95 cursor-pointer"
            :class="isFav ? 'text-red-500' : 'text-gray-400 dark:text-slate-500'"
            :aria-label="$t('product.toggle_favorite')"
            :aria-pressed="isFav"
          >
            <Icon 
              :name="isFav ? 'lucide:heart' : 'lucide:heart'" 
              class="w-4 h-4" 
              :class="{ 'fill-current': isFav }"
            />
          </button>
          <button 
            @click.stop.prevent="handleAddToCart"
            class="w-8 h-8 flex items-center justify-center bg-gray-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-full hover:bg-gray-800 dark:hover:bg-white transition-colors active:scale-95 cursor-pointer"
            :aria-label="$t('product.add')"
          >
            <Icon name="lucide:plus" class="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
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
