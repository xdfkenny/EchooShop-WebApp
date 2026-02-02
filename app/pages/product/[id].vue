<template>
  <div class="min-h-screen bg-gray-50 dark:bg-slate-950 pb-24 relative" v-loading="pending">
    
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

    </div>

    <!-- Product Info Section -->
    <div v-if="product" class="px-5 py-6 -mt-6 relative z-10 bg-white dark:bg-slate-900 rounded-t-3xl shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
      <!-- Drag Handle (Visual cue) -->
      <div class="w-12 h-1.5 bg-gray-200 dark:bg-slate-800 rounded-full mx-auto mb-6"></div>

      <div class="flex items-start justify-between mb-2">
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white leading-tight flex-1 mr-4">{{ product.name }}</h1>
        <div class="flex flex-col items-end">
             <PriceDisplay :price="product.price" currency="USD" class="text-xl font-bold text-indigo-600" />
        </div>
      </div>
      
      <div class="flex items-center gap-2 mb-6">
           <span class="px-2.5 py-0.5 rounded-full bg-gray-100 dark:bg-slate-800 text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide">{{ product.category }}</span>
           <div class="flex items-center text-amber-400 text-sm">
                <Icon name="lucide:star" class="w-3.5 h-3.5 fill-current" />
                <span class="ml-1 text-gray-500 dark:text-gray-400 font-medium">4.8 (120 reviews)</span>
           </div>
      </div>

      <div class="prose prose-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-8">
        <p>{{ product.description }}</p>
      </div>

      <!-- Comments Section -->
      <div class="border-t border-gray-100 dark:border-slate-800 pt-8">
        <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            Comments
            <span class="bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400 text-xs py-0.5 px-2 rounded-full">{{ product.comments?.length || 0 }}</span>
        </h3>

        <!-- Add Comment Section -->
        <div class="bg-gray-50 dark:bg-slate-800/50 rounded-2xl p-4 mb-8">
            <h4 class="text-sm font-bold text-gray-900 dark:text-white mb-3">Add a comment</h4>
            <div class="flex items-center gap-2 mb-3">
                <span class="text-xs text-gray-500 dark:text-gray-400">Your rating:</span>
                <el-rate v-model="newComment.rating" />
            </div>
            <textarea 
                v-model="newComment.text"
                placeholder="Share your thoughts..."
                class="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl p-3 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all placeholder:text-gray-400 dark:placeholder:text-gray-600"
                rows="3"
            ></textarea>
            <button 
                @click="submitComment"
                :disabled="!newComment.text.trim()"
                class="mt-3 w-full bg-indigo-600 text-white text-sm font-bold py-2.5 rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
                Post Comment
            </button>
        </div>
        
        <div class="space-y-6">
          <div v-for="(comment, index) in localComments" :key="index" class="flex gap-4">
            <div class="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center shrink-0 font-bold text-indigo-600 text-sm">
                {{ comment.user.charAt(0) }}
            </div>
            <div class="flex-1">
              <div class="flex items-center justify-between mb-1">
                <span class="font-semibold text-gray-900 dark:text-white text-sm">{{ comment.user }}</span>
                <el-rate v-model="comment.rating" disabled />
              </div>
              <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed bg-gray-50 dark:bg-slate-800/50 p-3 rounded-tr-xl rounded-b-xl">{{ comment.text }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Sticky Action Bar -->
    <div class="fixed bottom-0 left-0 w-full bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 p-4 pb-8 z-50 flex items-center gap-3 shadow-lg">
      <button 
        @click="toggleFavorite"
        class="w-12 h-12 rounded-full border border-gray-200 dark:border-slate-700 flex items-center justify-center transition-colors active:scale-95"
        :class="isFav ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-900/50 text-red-500' : 'bg-white dark:bg-slate-900 text-gray-400 dark:text-slate-500 hover:bg-gray-50 dark:hover:bg-slate-800'"
      >
        <Icon :name="isFav ? 'lucide:heart' : 'lucide:heart'" class="w-6 h-6" :class="{'fill-current': isFav}" />
      </button>

      <button 
        @click="handleAddToCart"
        class="flex-1 bg-gray-900 dark:bg-white text-white dark:text-slate-900 font-bold h-12 rounded-full shadow-xl shadow-gray-200 dark:shadow-none hover:bg-gray-800 dark:hover:bg-slate-100 transition-transform active:scale-95 flex items-center justify-center gap-2"
      >
        <Icon name="lucide:shopping-bag" class="w-5 h-5" />
        Add to Cart
      </button>
    </div>
    
    <!-- Cart Confirmation Dialog -->
    <el-dialog
      v-model="showCartDialog"
      title="Success"
      width="90%"
      style="max-width: 400px; border-radius: 20px"
      :show-close="false"
      center
      class="dark:!bg-slate-900"
    >
      <div class="flex flex-col items-center py-4 text-center">
        <div class="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4">
          <Icon name="lucide:check" class="w-8 h-8 text-green-600 dark:text-green-400" />
        </div>
        <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-1">Added to Cart!</h3>
        <p class="text-gray-500 dark:text-gray-400 text-sm">"{{ product?.name }}" has been added to your shopping bag.</p>
      </div>
      <template #footer>
        <div class="flex flex-col gap-2 pb-2">
          <button 
            @click="router.push(localePath('/cart'))"
            class="w-full bg-gray-900 dark:bg-white text-white dark:text-slate-900 font-bold h-12 rounded-xl"
          >
            Go to Cart
          </button>
          <button 
            @click="showCartDialog = false"
            class="w-full bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 font-bold h-12 rounded-xl"
          >
            Continue Shopping
          </button>
        </div>
      </template>
    </el-dialog>

  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProducts } from '~/composables/useProducts'

const showCartDialog = ref(false)
const localePath = useLocalePath()

const route = useRoute()
const router = useRouter()
const id = route.params.id as string

const { currentProduct: product, loading: pending, fetchProductById } = useProducts()

// Ensure data is fetched during SSR and hydrated on client
await useAsyncData(`product-${id}`, () => fetchProductById(id))

const { addToCart } = useCart()
const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites()

const newComment = ref({
    rating: 5,
    text: ''
})

const localComments = ref<any[]>([])

// When product loads, initialize local comments
watch(product, (newVal) => {
    if (newVal?.comments) {
        localComments.value = [...newVal.comments]
    }
}, { immediate: true })

const submitComment = () => {
    if (!newComment.value.text.trim()) return
    
    localComments.value.unshift({
        user: 'You',
        rating: newComment.value.rating,
        text: newComment.value.text,
        date: new Date().toISOString()
    })
    
    // Reset form
    newComment.value.text = ''
    newComment.value.rating = 5
    
    alert('Comment posted (faked)!')
}

const isFav = computed(() => product.value ? isFavorite(product.value.id) : false)

const handleAddToCart = () => {
    if (product.value) {
        addToCart(product.value)
        showCartDialog.value = true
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
