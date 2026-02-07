<template>
  <div class="min-h-screen bg-gray-50 dark:bg-slate-950 pb-24 relative">
    
    <!-- Hero Image Section -->
    <div class="relative w-full aspect-square bg-gray-100">
      <NuxtImg 
        v-if="product"
        :src="product.image || '/placeholder.png'" 
        :alt="product.name" 
        class="w-full h-full object-cover"
        loading="eager"
        decoding="async"
        fetchpriority="high"
        width="800"
        height="800"
        sizes="100vw"
        format="webp"
        quality="75"
      />
      <div v-else-if="pending" class="w-full h-full bg-gray-200 dark:bg-slate-800 animate-pulse"></div>
      <div v-else class="w-full h-full bg-gray-100 dark:bg-slate-800 flex items-center justify-center">
        <Icon name="lucide:image-off" class="w-10 h-10 text-gray-400 dark:text-slate-600" />
      </div>
      
      <!-- Back Button -->
      <button 
        @click="router.back()" 
        class="absolute top-[calc(1rem+env(safe-area-inset-top,0px))] left-4 w-10 h-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm hover:bg-white dark:hover:bg-slate-800 transition-colors z-10"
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
                <span class="ml-1 text-gray-500 dark:text-gray-400 font-medium">{{ $t('product.rating', { rating: '4.8', count: 120 }) }}</span>
           </div>
      </div>

      <div class="prose prose-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-8">
        <p>{{ product.description }}</p>
      </div>

      <!-- Comments Section -->
      <div class="border-t border-gray-100 dark:border-slate-800 pt-8">
        <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            {{ $t('product.comments') }}
            <span class="bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400 text-xs py-0.5 px-2 rounded-full">{{ product.comments?.length || 0 }}</span>
        </h3>

        <!-- Add Comment Section -->
        <div class="bg-gray-50 dark:bg-slate-800/50 rounded-2xl p-4 mb-8">
            <h4 class="text-sm font-bold text-gray-900 dark:text-white mb-3">{{ $t('product.add_comment') }}</h4>
            <div class="flex items-center gap-2 mb-3">
                <span class="text-xs text-gray-500 dark:text-gray-400">{{ $t('product.your_rating') }}</span>
                <el-rate v-model="newComment.rating" />
            </div>
            <textarea 
                v-model="newComment.text"
                :placeholder="$t('product.comment_placeholder')"
                class="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl p-3 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all placeholder:text-gray-400 dark:placeholder:text-gray-600"
                rows="3"
            ></textarea>
            <button 
                @click="submitComment"
                :disabled="!newComment.text.trim()"
                class="mt-3 w-full bg-indigo-600 text-white text-sm font-bold py-2.5 rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
                {{ $t('product.post_comment') }}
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
    <div v-else-if="pending" class="px-5 py-6 -mt-6 relative z-10 bg-white dark:bg-slate-900 rounded-t-3xl shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
      <div class="w-12 h-1.5 bg-gray-200 dark:bg-slate-800 rounded-full mx-auto mb-6 animate-pulse"></div>
      <div class="animate-pulse space-y-4">
        <div class="flex items-start justify-between gap-4">
          <div class="h-6 bg-gray-200 dark:bg-slate-800 rounded w-2/3"></div>
          <div class="h-5 bg-gray-200 dark:bg-slate-800 rounded w-20"></div>
        </div>
        <div class="flex items-center gap-2">
          <div class="h-5 bg-gray-200 dark:bg-slate-800 rounded w-24"></div>
          <div class="h-4 bg-gray-200 dark:bg-slate-800 rounded w-32"></div>
        </div>
        <div class="space-y-2">
          <div class="h-3 bg-gray-200 dark:bg-slate-800 rounded w-full"></div>
          <div class="h-3 bg-gray-200 dark:bg-slate-800 rounded w-5/6"></div>
          <div class="h-3 bg-gray-200 dark:bg-slate-800 rounded w-4/6"></div>
        </div>
        <div class="pt-6">
          <div class="h-4 bg-gray-200 dark:bg-slate-800 rounded w-32 mb-4"></div>
          <div class="h-24 bg-gray-200 dark:bg-slate-800 rounded-xl"></div>
        </div>
      </div>
    </div>
    <div v-else class="px-5 py-10 -mt-6 relative z-10 bg-white dark:bg-slate-900 rounded-t-3xl shadow-[0_-5px_20px_rgba(0,0,0,0.05)] text-center">
      <div class="w-16 h-16 bg-gray-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
        <Icon name="lucide:package-x" class="w-7 h-7 text-gray-400 dark:text-slate-600" />
      </div>
      <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">{{ $t('product.not_found_title') }}</h2>
      <p class="text-sm text-gray-500 dark:text-slate-400 mb-6">{{ $t('product.not_found_hint') }}</p>
      <NuxtLink 
        :to="localePath('/')" 
        class="inline-flex items-center justify-center px-6 py-3 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-colors"
      >
        {{ $t('product.back_to_home') }}
      </NuxtLink>
    </div>

    <!-- Sticky Action Bar -->
    <div class="fixed bottom-0 left-0 w-full bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 p-4 pb-10 z-50 flex items-center gap-4 shadow-lg transition-all duration-300">
      <button 
        @click="toggleFavorite"
        :aria-label="$t('product.toggle_favorite')"
        :aria-pressed="isFav"
        class="rounded-full border border-gray-200 dark:border-slate-700 flex items-center justify-center transition-all duration-300 active:scale-95 shrink-0"
        :class="[
          isFav ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-900/50 text-red-500' : 'bg-white dark:bg-slate-900 text-gray-400 dark:text-slate-500 hover:bg-gray-50 dark:hover:bg-slate-800',
          inCartQty > 0 ? 'w-10 h-10' : 'w-12 h-12'
        ]"
      >
        <Icon :name="isFav ? 'lucide:heart' : 'lucide:heart'" :class="[inCartQty > 0 ? 'w-5 h-5' : 'w-6 h-6', {'fill-current': isFav}]" />
      </button>

      <!-- Morphing Cart Control -->
      <div 
        class="flex-1 relative h-12 flex items-center overflow-hidden transition-all duration-500 ease-in-out"
        :class="inCartQty > 0 ? 'bg-gray-100 dark:bg-slate-800 rounded-full px-2' : ''"
      >
        <transition name="morph" mode="out-in">
          <div v-if="inCartQty > 0" class="flex items-center justify-between w-full px-2">
            <button 
              @click="handleDecrement"
              class="w-10 h-10 flex items-center justify-center bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-full shadow-md hover:bg-gray-50 dark:hover:bg-slate-600 transition-colors active:scale-90"
            >
              <Icon name="lucide:minus" class="w-6 h-6" />
            </button>
            
            <div class="flex flex-col items-center">
              <span class="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest leading-none mb-1.5">{{ $t('product.qty') }}</span>
              <span class="text-xl font-black text-gray-900 dark:text-white leading-none">
                {{ inCartQty }}
              </span>
            </div>

            <button 
              @click="handleIncrement"
              @mousedown="startLongPress"
              @touchstart="startLongPress"
              @mouseup="stopLongPress"
              @mouseleave="stopLongPress"
              @touchend="stopLongPress"
              class="w-10 h-10 flex items-center justify-center bg-gray-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-full shadow-md hover:bg-gray-800 dark:hover:bg-white transition-colors active:scale-90"
            >
              <Icon name="lucide:plus" class="w-6 h-6" />
            </button>
          </div>

          <button 
            v-else
            @click="handleAddToCart"
            class="w-full bg-gray-900 dark:bg-white text-white dark:text-slate-900 font-bold h-12 rounded-full shadow-xl shadow-gray-200 dark:shadow-none hover:bg-gray-800 dark:hover:bg-slate-100 transition-all active:scale-95 flex items-center justify-center gap-3"
          >
            <Icon name="lucide:shopping-bag" class="w-5 h-5" />
            <span class="text-base tracking-wide">{{ $t('product.add') }}</span>
          </button>
        </transition>
      </div>
    </div>
    
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProducts } from '~/composables/useProducts'
import { useI18n } from 'vue-i18n'

const localePath = useLocalePath()
const { t } = useI18n()

const route = useRoute()
const router = useRouter()
const id = route.params.id as string

const { currentProduct: product, loading: pending, fetchProductById } = useProducts()

// Ensure data is fetched during SSR and hydrated on client
await useAsyncData(`product-${id}`, () => fetchProductById(id))

const { addToCart, updateQuantity, cartCount, cartItems } = useCart()
const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites()

const inCartQty = computed(() => {
    if (!product.value) return 0
    const item = cartItems.value.find(i => i.id === product.value?.id)
    return item ? item.quantity : 0
})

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
        user: t('common.you'),
        rating: newComment.value.rating,
        text: newComment.value.text,
        date: new Date().toISOString()
    })
    
    // Reset form
    newComment.value.text = ''
    newComment.value.rating = 5
    
    alert(t('product.comment_posted'))
}

const isFav = computed(() => product.value ? isFavorite(product.value.id) : false)

const handleAddToCart = () => {
    if (product.value) {
        addToCart(product.value)
        // Add a subtle toast
        if (process.client) {
            // @ts-ignore - Element Plus ElMessage
            ElMessage({
                message: t('product.added'),
                type: 'success',
                plain: true,
                duration: 2000
            })
        }
    }
}

const handleIncrement = () => {
    if (product.value) {
        updateQuantity(product.value.id, inCartQty.value + 1)
    }
}

const handleDecrement = () => {
    if (product.value) {
        updateQuantity(product.value.id, inCartQty.value - 1)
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
  transform: translateY(10px) scale(0.9);
}

.morph-leave-to {
  opacity: 0;
  transform: translateY(-10px) scale(0.9);
}
</style>
