<template>
  <div class="min-h-screen bg-gray-50 pb-24 relative">
    
    <!-- Hero Image Section -->
    <div class="relative w-full aspect-square bg-gray-100">
      <img 
        v-if="product"
        :src="product.image || '/placeholder.png'" 
        :alt="product.name" 
        class="w-full h-full object-cover"
      />
      
      <!-- Back Button -->
      <button 
        @click="router.back()" 
        class="absolute top-4 left-4 w-10 h-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm hover:bg-white dark:hover:bg-slate-800 transition-colors z-10"
      >
        <Icon name="lucide:arrow-left" class="w-6 h-6 text-gray-900 dark:text-white" />
      </button>

      <!-- Loading State -->
      <div v-if="pending" class="absolute inset-0 flex items-center justify-center bg-gray-50">
        <Icon name="lucide:loader-2" class="w-8 h-8 animate-spin text-gray-400" />
      </div>
    </div>

    <!-- Product Info Section -->
    <div v-if="product" class="px-5 py-6 -mt-6 relative z-10 bg-white rounded-t-3xl shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
      <!-- Drag Handle (Visual cue) -->
      <div class="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6"></div>

      <div class="flex items-start justify-between mb-2">
        <h1 class="text-2xl font-bold text-gray-900 leading-tight flex-1 mr-4">{{ product.name }}</h1>
        <div class="flex flex-col items-end">
             <PriceDisplay :price="product.price" currency="USD" class="text-xl font-bold text-indigo-600" />
        </div>
      </div>
      
      <div class="flex items-center gap-2 mb-6">
           <span class="px-2.5 py-0.5 rounded-full bg-gray-100 text-xs font-medium text-gray-600 uppercase tracking-wide">{{ product.category }}</span>
           <div class="flex items-center text-amber-400 text-sm">
                <Icon name="lucide:star" class="w-3.5 h-3.5 fill-current" />
                <span class="ml-1 text-gray-500 font-medium">4.8 (120 reviews)</span>
           </div>
      </div>

      <div class="prose prose-sm text-gray-500 leading-relaxed mb-8">
        <p>{{ product.description }}</p>
      </div>

      <!-- Comments Section -->
      <div class="border-t border-gray-100 pt-8">
        <h3 class="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
            Comments
            <span class="bg-gray-100 text-gray-600 text-xs py-0.5 px-2 rounded-full">{{ product.comments?.length || 0 }}</span>
        </h3>
        
        <div class="space-y-6">
          <div v-for="(comment, index) in product.comments" :key="index" class="flex gap-4">
            <div class="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center shrink-0 font-bold text-indigo-600 text-sm">
                {{ comment.user.charAt(0) }}
            </div>
            <div class="flex-1">
              <div class="flex items-center justify-between mb-1">
                <span class="font-semibold text-gray-900 text-sm">{{ comment.user }}</span>
                <div class="flex text-amber-400">
                  <Icon v-for="i in 5" :key="i" :name="i <= comment.rating ? 'lucide:star' : 'lucide:star'" class="w-3 h-3" :class="{'fill-current': i <= comment.rating, 'text-gray-200': i > comment.rating}" />
                </div>
              </div>
              <p class="text-sm text-gray-600 leading-relaxed bg-gray-50 p-3 rounded-tr-xl rounded-b-xl">{{ comment.text }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Sticky Action Bar -->
    <div class="fixed bottom-0 left-0 w-full bg-white border-t border-gray-100 p-4 pb-8 z-50 flex items-center gap-3 shadow-lg">
      <button 
        @click="toggleFavorite"
        class="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center transition-colors active:scale-95"
        :class="isFav ? 'bg-red-50 border-red-200 text-red-500' : 'bg-white text-gray-400 hover:bg-gray-50'"
      >
        <Icon :name="isFav ? 'lucide:heart' : 'lucide:heart'" class="w-6 h-6" :class="{'fill-current': isFav}" />
      </button>

      <button 
        @click="handleAddToCart"
        class="flex-1 bg-gray-900 text-white font-bold h-12 rounded-full shadow-xl shadow-gray-200 hover:bg-gray-800 transition-transform active:scale-95 flex items-center justify-center gap-2"
      >
        <Icon name="lucide:shopping-bag" class="w-5 h-5" />
        Add to Cart
      </button>
    </div>

  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const id = route.params.id

const { data: product, pending } = await useFetch<any>(`/api/products/${id}`)

const { addToCart } = useCart()
const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites()

const isFav = computed(() => product.value ? isFavorite(product.value.id) : false)

const handleAddToCart = () => {
    if (product.value) {
        addToCart(product.value)
        // Ideally show a toast here
        alert('Added to cart')
    }
}

const toggleFavorite = () => {
    if (!product.value) return
    
    if (isFav.value) {
        removeFromFavorites(product.value.id)
    } else {
        addToFavorites(product.value)
    }
}
</script>

<style scoped>
/* Hide scrollbar for clean look if needed, though standard scroll is fine */
</style>
