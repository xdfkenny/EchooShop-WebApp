<template>
  <div class="min-h-screen bg-gray-50 pb-24">
    <header class="bg-white sticky top-0 z-40 border-b border-gray-100 px-4 py-4 flex items-center gap-4">
      <button @click="router.back()" class="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors">
        <Icon name="lucide:arrow-left" class="w-6 h-6 text-gray-900" />
      </button>
      <h1 class="text-lg font-bold text-gray-900">{{ $t('user_profile.order_history') }}</h1>
    </header>

    <div class="container mx-auto max-w-lg px-4 py-6">
      
      <div v-if="loading" class="flex flex-col items-center justify-center py-12">
        <Icon name="lucide:loader-2" class="w-8 h-8 animate-spin text-indigo-500 mb-2" />
        <p class="text-gray-500 text-sm">Loading orders...</p>
      </div>

      <div v-else-if="orders.length === 0" class="flex flex-col items-center justify-center py-12 text-center">
        <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <Icon name="lucide:history" class="w-8 h-8 text-gray-400" />
        </div>
        <p class="text-gray-900 font-medium mb-1">No orders yet</p>
        <p class="text-gray-500 text-sm mb-6">Your past orders will appear here.</p>
        <NuxtLink 
            to="/" 
            class="inline-block px-6 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-colors"
        >
            Start Shopping
        </NuxtLink>
      </div>

      <div v-else class="space-y-4">
        <!-- Link each order card to the success page -->
        <NuxtLink 
            v-for="order in orders" 
            :key="order.id" 
            :to="{ path: '/success', query: { method: order.method || 'cash', orderId: order.id } }"
            class="block bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:border-indigo-100 transition-colors"
        >
          <div class="flex items-center justify-between mb-4 pb-4 border-b border-gray-50">
             <div>
                <p class="text-xs font-medium text-gray-500 uppercase tracking-wider mb-0.5">Order ID</p>
                <div class="flex items-center gap-2">
                    <p class="font-mono font-bold text-gray-900">#{{ order.id }}</p>
                    <!-- Payment Method Badge -->
                    <span v-if="order.method === 'pago_movil'" class="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-700 border border-indigo-200 uppercase">
                        {{ $t('checkout.pago_movil') }}
                    </span>
                    <span v-else-if="order.method === 'cash'" class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200 uppercase">
                        {{ $t('checkout.cash') }}
                    </span>
                </div>
             </div>
             <div class="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-bold border border-green-100">
                Completed
             </div>
          </div>
          
          <div class="space-y-3 mb-4">
             <div v-for="item in order.cart" :key="item.id" class="flex items-center gap-3">
                <div class="w-6 h-6 rounded bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500 shrink-0">
                    {{ item.quantity }}x
                </div>
                <p class="text-sm text-gray-700 line-clamp-1 flex-1">{{ item.name }}</p>
                <PriceDisplay :price="item.price * item.quantity" currency="USD" class="text-sm font-medium text-gray-900" />
             </div>
          </div>

          <div class="flex items-center justify-between pt-2 border-t border-gray-50">
             <span class="text-sm text-gray-500">Total Amount</span>
             <PriceDisplay :price="calculateTotal(order.cart)" currency="USD" class="text-lg font-bold text-indigo-600" />
          </div>
        </NuxtLink>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const { t } = useI18n()
const router = useRouter()
const orders = ref<any[]>([])
const loading = ref(true)

const calculateTotal = (cart: any[]) => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
}

onMounted(async () => {
    loading.value = true
    const ordersCookie = useCookie<string[]>('echoo_orders')
    const orderIds = ordersCookie.value || []

    if (orderIds.length > 0) {
        try {
            // Fetch all orders concurrently
            const results = await Promise.all(
                orderIds.map(id => $fetch(`/api/orders/${id}`).catch(() => null))
            )
            // Filter out failed fetches
            orders.value = results.filter(o => o !== null).reverse() // Show newest first
        } catch (e) {
            console.error('Failed to fetch orders', e)
        }
    }
    
    loading.value = false
})
</script>
