<template>
  <div class="min-h-screen bg-gray-50 dark:bg-slate-950 pb-24">
    <header class="bg-white dark:bg-slate-900 sticky top-0 z-40 border-b border-gray-100 dark:border-slate-800 px-4 pb-4 pt-[calc(1rem+env(safe-area-inset-top,0px))] flex items-center gap-4">
      <button @click="router.back()" class="w-10 h-10 flex items-center justify-center -ml-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-full transition-colors">
        <Icon name="lucide:arrow-left" class="w-6 h-6 text-gray-900 dark:text-white" />
      </button>
      <h1 class="text-lg font-bold text-gray-900 dark:text-white">{{ $t('user_profile.order_history') }}</h1>
    </header>

    <div class="container mx-auto max-w-lg px-4 py-6">
      
      <div v-if="loading" class="flex flex-col items-center justify-center py-20">
        <Icon name="lucide:loader-2" class="w-8 h-8 animate-spin text-indigo-600 mb-3" />
        <p class="text-gray-500 font-medium text-sm animate-pulse">{{ $t('orders.loading') }}</p>
      </div>

      <div v-else-if="orders.length === 0" class="flex flex-col items-center justify-center py-20 text-center">
        <div class="w-20 h-20 bg-gray-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6 ring-8 ring-gray-50 dark:ring-slate-900/50">
            <Icon name="lucide:history" class="w-10 h-10 text-gray-400 dark:text-slate-600" />
        </div>
        <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-2">{{ $t('orders.empty') }}</h3>
        <p class="text-gray-500 text-sm mb-8 max-w-xs mx-auto leading-relaxed">{{ $t('orders.empty_hint') }}</p>
        <NuxtLink 
            :to="localePath('/')" 
            class="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-all hover:scale-105 shadow-lg shadow-gray-200"
        >
            <Icon name="lucide:shopping-bag" class="w-4 h-4" />
            {{ $t('orders.start_shopping') }}
        </NuxtLink>
      </div>

      <div v-else class="space-y-4">
        <!-- Link each order card to the success page -->
        <NuxtLink 
            v-for="order in orders" 
            :key="order.id" 
            :to="{ path: localePath('/success'), query: { method: order.method || 'cash', orderId: order.id } }"
            class="group block bg-white dark:bg-slate-900 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-slate-800 hover:border-indigo-100 dark:hover:border-indigo-900 hover:shadow-md transition-all duration-200"
        >
          <div class="flex items-center justify-between mb-4 pb-4 border-b border-gray-50 dark:border-slate-800">
             <div>
                <p class="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                    {{ $t('orders.order_id') }}
                    <span class="w-1 h-1 rounded-full bg-gray-300 dark:bg-slate-700"></span>
                    {{ new Date(order.createdAt || Date.now()).toLocaleDateString() }}
                </p>
                <div class="flex items-center gap-2.5">
                    <p class="font-mono text-base font-bold text-gray-900 dark:text-white">#{{ order.id }}</p>
                    <!-- Payment Method Badge -->
                    <span v-if="order.method === 'pago_movil'" class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-100 uppercase tracking-wide">
                        {{ $t('checkout.pago_movil') }}
                    </span>
                    <span v-else-if="order.method === 'cash'" class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100 uppercase tracking-wide">
                        {{ $t('checkout.cash') }}
                    </span>
                </div>
             </div>
             <div class="flex items-center gap-1.5 px-3 py-1 bg-gray-50 text-gray-600 rounded-full text-xs font-bold border border-gray-100 group-hover:bg-indigo-50 group-hover:text-indigo-600 group-hover:border-indigo-100 transition-colors">
                <span class="relative flex h-2 w-2">
                   <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span class="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                {{ $t('orders.completed') }}
             </div>
          </div>
          
          <div class="space-y-3 mb-5">
             <div v-for="item in (order.items || order.cart || [])" :key="item.id" class="flex items-center gap-3">
                <div class="w-7 h-7 rounded-lg bg-gray-50 flex items-center justify-center text-xs font-bold text-gray-500 shrink-0 border border-gray-100">
                    {{ item.quantity }}
                </div>
                <p class="text-sm font-medium text-gray-700 dark:text-gray-200 line-clamp-1 flex-1">{{ item.name }}</p>
                <PriceDisplay :price="item.price * item.quantity" currency="USD" class="text-sm font-bold text-gray-900" />
             </div>
          </div>

          <div class="flex items-center justify-between pt-4 border-t border-gray-50">
             <span class="text-sm font-medium text-gray-500">{{ $t('orders.total_amount') }}</span>
             <PriceDisplay :price="order.total ?? calculateTotal(order.items || order.cart || [])" currency="USD" class="text-xl font-black text-gray-900" />
          </div>
        </NuxtLink>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const router = useRouter()
const localePath = useLocalePath()
const orders = ref<any[]>([])
const loading = ref(true)

const calculateTotal = (cart: any[]) => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
}

onMounted(() => {
    loading.value = true
    
    // Read directly from LocalStorage (Client Persistence)
    // This bypasses the server memory issues entirely.
    try {
        if (typeof localStorage !== 'undefined') {
            const raw = localStorage.getItem('echoo_history')
            if (raw) {
                const parsed = JSON.parse(raw)
                // Filter out any invalid null/undefined entries or partial records
                orders.value = Array.isArray(parsed) ? parsed.filter((o: any) => o && o.id) : []
            }
        }
    } catch (e) {
        console.error('Failed to load local history', e)
    }
    
    loading.value = false
})
</script>
