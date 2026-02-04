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
    <div class="fixed bottom-0 left-0 w-full bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 p-4 pb-8 z-50 flex items-center gap-3 shadow-lg">
      <button 
        @click="toggleFavorite"
        :aria-label="$t('product.toggle_favorite')"
        :aria-pressed="isFav"
        class="w-12 h-12 rounded-full border border-gray-200 dark:border-slate-700 flex items-center justify-center transition-colors active:scale-95"
        :class="isFav ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-900/50 text-red-500' : 'bg-white dark:bg-slate-900 text-gray-400 dark:text-slate-500 hover:bg-gray-50 dark:hover:bg-slate-800'"
      >
        <Icon :name="isFav ? 'lucide:heart' : 'lucide:heart'" class="w-6 h-6" :class="{'fill-current': isFav}" />
      </button>

      <el-badge :value="cartCount" :hidden="!showCartBadge" class="flex-1">
        <button 
          @click="handleAddToCart"
          class="w-full bg-gray-900 dark:bg-white text-white dark:text-slate-900 font-bold h-12 rounded-full shadow-xl shadow-gray-200 dark:shadow-none hover:bg-gray-800 dark:hover:bg-slate-100 transition-transform active:scale-95 flex items-center justify-center gap-2"
        >
          <Icon name="lucide:shopping-bag" class="w-5 h-5" />
          {{ $t('product.add') }}
        </button>
      </el-badge>
    </div>
    
    <!-- Cart Confirmation Dialog -->
    <el-dialog
      v-model="showCartDialog"
      :title="$t('product.added_title')"
      width="92%"
      style="max-width: 420px; border-radius: 22px"
      :show-close="false"
      center
      class="dark:!bg-slate-900"
    >
      <div class="py-2 text-left">
        <div class="flex items-start gap-3">
          <div class="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center shrink-0">
            <Icon name="lucide:check" class="w-6 h-6 text-green-600 dark:text-green-400" />
          </div>
          <div class="flex-1">
            <p class="text-sm font-semibold text-gray-900 dark:text-white">{{ $t('product.added_title') }}</p>
            <p class="text-xs text-gray-500 dark:text-gray-400">{{ $t('product.added_message', { name: product?.name }) }}</p>
          </div>
        </div>

        <div class="mt-4 flex items-center gap-3 rounded-2xl border border-gray-100 dark:border-slate-800 bg-gray-50 dark:bg-slate-800/60 p-3">
          <NuxtImg
            :src="product?.image || '/placeholder.png'"
            :alt="product?.name || ''"
            class="w-14 h-14 rounded-xl object-cover bg-white"
            loading="lazy"
            decoding="async"
            width="56"
            height="56"
            sizes="56px"
            format="webp"
            quality="70"
          />
          <div class="min-w-0 flex-1">
            <p class="text-sm font-semibold text-gray-900 dark:text-white line-clamp-1">{{ product?.name }}</p>
            <PriceDisplay :price="product?.price || 0" currency="USD" class="text-xs text-gray-500 dark:text-gray-400" />
          </div>
          <div class="text-right">
            <span class="text-[10px] font-semibold text-gray-400 dark:text-gray-500 uppercase">{{ $t('product.qty') }}</span>
            <p class="text-lg font-bold text-gray-900 dark:text-white">{{ dialogQuantity }}</p>
          </div>
        </div>

        <div class="mt-4 rounded-2xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-3">
          <div class="flex items-center justify-between mb-2">
            <p class="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">{{ $t('product.add_more') }}</p>
          </div>
          <div class="flex items-center gap-2">
            <div class="flex items-center gap-2">
              <button
                @click="dialogQuantity = Math.max(1, dialogQuantity - 1)"
                class="w-9 h-9 rounded-full border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-200 flex items-center justify-center active:scale-95"
              >
                <Icon name="lucide:minus" class="w-4 h-4" />
              </button>
              <div class="min-w-8 text-center text-base font-bold text-gray-900 dark:text-white">
                {{ dialogQuantity }}
              </div>
              <button
                @click="dialogQuantity++"
                class="w-9 h-9 rounded-full border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-200 flex items-center justify-center active:scale-95"
              >
                <Icon name="lucide:plus" class="w-4 h-4" />
              </button>
            </div>
            <button
              @click="addMoreToCart"
              class="flex-1 bg-indigo-600 text-white font-bold h-10 rounded-xl hover:bg-indigo-700"
            >
              {{ $t('product.add_more_button', { count: dialogQuantity }) }}
            </button>
          </div>
        </div>
      </div>
      <template #footer>
        <div class="flex flex-col gap-2 pb-1">
          <button 
            @click="router.push(localePath('/cart'))"
            class="w-full bg-gray-900 dark:bg-white text-white dark:text-slate-900 font-bold h-12 rounded-xl"
          >
            {{ $t('product.go_to_cart') }}
          </button>
          <button 
            @click="showCartDialog = false"
            class="w-full bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 font-semibold h-11 rounded-xl"
          >
            {{ $t('product.continue_shopping') }}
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
import { useI18n } from 'vue-i18n'

const showCartDialog = ref(false)
const localePath = useLocalePath()
const { t } = useI18n()

const route = useRoute()
const router = useRouter()
const id = route.params.id as string

const { currentProduct: product, loading: pending, fetchProductById } = useProducts()

// Ensure data is fetched during SSR and hydrated on client
await useAsyncData(`product-${id}`, () => fetchProductById(id))

const { addToCart, cartCount } = useCart()
const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites()

const dialogQuantity = ref(1)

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
const showCartBadge = computed(() => cartCount.value > 0)

const handleAddToCart = () => {
    if (product.value) {
        addToCart(product.value)
        dialogQuantity.value = 1
        showCartDialog.value = true
    }
}

const addMoreToCart = () => {
    if (!product.value) return
    addToCart(product.value, dialogQuantity.value)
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
