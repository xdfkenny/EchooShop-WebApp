<template>
  <div class="bg-white dark:bg-slate-900 rounded-lg overflow-hidden shadow-sm mb-4 block hover:shadow-md transition-shadow relative border border-transparent dark:border-slate-800">
    <!-- Main Click Area -->
    <NuxtLink 
      :to="localePath(`/product/${product.id}`)"
      class="block relative group"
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
        
        <!-- Favorite Button (Top Right) -->
        <button 
          @click.stop.prevent="toggleFavorite"
          class="absolute top-2 right-2 w-8 h-8 flex items-center justify-center rounded-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm shadow-sm hover:bg-white dark:hover:bg-slate-800 transition-all active:scale-95 z-20"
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
      </div>
      <div class="px-3 pt-3 pb-1">
        <h3 class="font-medium text-gray-900 dark:text-white text-sm mb-1 line-clamp-2">{{ product.name }}</h3>
        <p class="text-xs text-gray-500 dark:text-gray-400 mb-2 line-clamp-2">{{ product.description }}</p>
      </div>
    </NuxtLink>

    <!-- Action Area (Separate from link to avoid bubbling issues) -->
    <div class="px-3 pb-3">
      <div class="flex items-center justify-between gap-2 h-10">
        <PriceDisplay :price="product.price" :currency="product.currency" />
        
        <div class="flex items-center justify-end relative z-10 flex-1 min-w-0">
          <!-- Morphing Cart Control -->
          <div 
            class="relative h-9 flex items-center overflow-hidden transition-all duration-300 ease-out"
            :class="inCartQty > 0 ? 'bg-gray-100 dark:bg-slate-800 rounded-full px-1 w-full max-w-[100px]' : 'w-9'"
          >
            <transition name="morph" mode="out-in">
              <div v-if="inCartQty > 0" class="flex items-center justify-between w-full px-0.5">
                <button 
                  @click.stop.prevent="handleDecrement"
                  class="w-7 h-7 flex items-center justify-center bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-full shadow-sm hover:bg-gray-50 dark:hover:bg-slate-600 transition-colors active:scale-90"
                >
                  <Icon name="lucide:minus" class="w-4 h-4" />
                </button>
                
                <span class="text-sm font-bold text-gray-900 dark:text-white min-w-[20px] text-center">
                  {{ inCartQty }}
                </span>

                <button 
                  @click.stop.prevent="handleIncrement"
                  @mousedown="startLongPress"
                  @touchstart="startLongPress"
                  @mouseup="stopLongPress"
                  @mouseleave="stopLongPress"
                  @touchend="stopLongPress"
                  class="w-7 h-7 flex items-center justify-center bg-gray-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-full hover:bg-gray-800 dark:hover:bg-white transition-colors active:scale-90"
                >
                  <Icon name="lucide:plus" class="w-4 h-4" />
                </button>
              </div>

              <button 
                v-else
                @click.stop.prevent="handleAddToCart"
                class="w-9 h-9 flex items-center justify-center bg-gray-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-full hover:bg-gray-800 dark:hover:bg-white transition-colors active:scale-95 cursor-pointer ml-auto"
                :aria-label="$t('product.add')"
              >
                <Icon name="lucide:plus" class="w-5 h-5" />
              </button>
            </transition>
          </div>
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
  category: string
  image?: string
}

const props = defineProps({
  product: {
    type: Object as PropType<Product>,
    required: true
  }
})

const { addToCart, updateQuantity, cartItems } = useCart()
const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites()
const localePath = useLocalePath()

const isFav = computed(() => isFavorite(props.product.id))
const inCartQty = computed(() => {
  const item = cartItems.value.find(i => i.id === props.product.id)
  return item ? item.quantity : 0
})

const handleAddToCart = () => {
  addToCart(props.product)
}

const handleIncrement = () => {
  updateQuantity(props.product.id, inCartQty.value + 1)
}

const handleDecrement = () => {
  updateQuantity(props.product.id, inCartQty.value - 1)
}

const toggleFavorite = () => {
  if (isFav.value) {
    removeFromFavorites(props.product.id)
  } else {
    addToFavorites(props.product)
  }
}

// Long-press logic
let holdTimer: any = null
const startLongPress = () => {
  holdTimer = setInterval(() => {
    handleIncrement()
  }, 150)
}

const stopLongPress = () => {
  if (holdTimer) {
    clearInterval(holdTimer)
    holdTimer = null
  }
}
</script>

<style scoped>
.morph-enter-active,
.morph-leave-active {
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.morph-enter-from {
  opacity: 0;
  transform: scale(0.5);
}

.morph-leave-to {
  opacity: 0;
  transform: scale(0.5);
}

/* Ensure smooth expansion of the container */
.bg-gray-100 {
  min-width: 80px;
}
</style>
