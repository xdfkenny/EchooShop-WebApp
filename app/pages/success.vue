<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
    
    <!-- Background Decor -->
    <div class="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-green-200/30 rounded-full blur-[100px] pointer-events-none"></div>
    <div class="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-emerald-200/30 rounded-full blur-[100px] pointer-events-none"></div>

    <div class="relative z-10 w-full max-w-sm bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-xl border border-slate-100 dark:border-slate-800 flex flex-col items-center animate-fade-in-up">
        
        <!-- Success / Invalid Icon -->
        <div :class="hasOrderId ? 'w-16 h-16 bg-green-100 text-green-600' : 'w-16 h-16 bg-red-100 text-red-600'" class="rounded-full flex items-center justify-center mb-6">
            <Icon :name="hasOrderId ? 'lucide:check' : 'lucide:x-circle'" class="w-8 h-8" />
        </div>

        <!-- Cash Payment Badge -->
        <div v-if="hasOrderId && isCash" class="flex items-center gap-2 bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 px-4 py-2 rounded-full text-sm font-bold mb-6 border border-amber-100 dark:border-amber-900/50 animate-bounce-slow">
            <Icon name="lucide:coins" class="w-5 h-5" />
            <span>{{ $t('success.cash_badge') }}</span>
            <Icon name="lucide:banknote" class="w-5 h-5" />
        </div>

        <!-- Pago Movil Payment Badge -->
        <div v-if="hasOrderId && isPagoMovil" class="flex items-center gap-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 px-4 py-2 rounded-full text-sm font-bold mb-6 border border-indigo-100 dark:border-indigo-900/50 animate-bounce-slow">
            <Icon name="lucide:smartphone" class="w-5 h-5" />
            <span>{{ $t('success.pago_movil_badge') }}</span>
            <Icon name="lucide:check-circle" class="w-5 h-5" />
        </div>

        <template v-if="hasOrderId">
            <h1 class="text-2xl font-bold text-slate-900 dark:text-white mb-2">{{ $t('success.confirmed') }}</h1>
            <p class="text-slate-500 dark:text-slate-400 text-sm mb-8">{{ $t('success.thanks') }}</p>

            <!-- Order ID Card -->
            <div class="w-full bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 mb-6 flex flex-col items-center">
                <span class="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">{{ $t('success.order_id') }}</span>
                <span class="text-xl font-mono font-bold text-slate-800 dark:text-white tracking-wider mb-6">#{{ orderId }}</span>
                
                <!-- QR Code -->
                <div v-if="orderId" class="bg-white dark:bg-white p-3 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
                    <img 
                        v-if="qrCodeUrl"
                        :src="qrCodeUrl" 
                        :alt="$t('success.qr_alt')" 
                        class="w-32 h-32 dark:invert-0"
                    />
                </div>
            </div>

            <!-- Instruction Note -->
            <div class="bg-indigo-50 text-indigo-900 text-xs font-medium px-4 py-3 rounded-xl flex items-start gap-2 text-left mb-8">
                <Icon name="lucide:info" class="w-4 h-4 mt-0.5 shrink-0" />
                <p>
                    {{ $t('success.info') }}
                </p>
            </div>

            <NuxtLink 
                :to="localePath('/')" 
                class="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-lg hover:bg-slate-800 transition-colors active:scale-95 flex items-center justify-center gap-2"
            >
                <span>{{ $t('success.back') }}</span>
            </NuxtLink>
        </template>

        <template v-else>
            <div class="py-8">
                <h2 class="text-lg font-bold mb-4">{{ $t('success.invalid') }}</h2>
                <p class="text-sm text-gray-600 mb-6 font-bold">{{ $t('success.invalid_hint') }}</p>
                <NuxtLink :to="localePath('/')" class="px-6 py-3 bg-gray-900 text-white rounded-xl">{{ $t('success.go_home') }}</NuxtLink>
            </div>
        </template>

        

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useOnline } from '@vueuse/core'
import { useRoute } from 'vue-router'
import QRCode from 'qrcode'

const online = useOnline()
const qrCodeUrl = ref('')

const route = useRoute()
const localePath = useLocalePath()
const isCash = computed(() => route.query.method === 'cash')
const isPagoMovil = computed(() => route.query.method === 'pago_movil')

// Read orderId from the route query.
const orderId = computed(() => {
        const id = route.query.orderId
        if (Array.isArray(id)) return id[0] || ''
        return (id as string) || ''
})

// Validate order against server or local storage
const { data: orderData, error: orderError, pending, refresh } = useAsyncData(
    'order-details',
    async () => {
        if (!orderId.value) return null
        
        // 1. ONLINE: Strict Server Validation
        if (online.value) {
            try {
                return await $fetch(`/api/orders/${orderId.value}`)
            } catch (e) {
                // If server rejects it, it is INVALID. Do not fallback.
                throw e
            }
        }

        // 2. OFFLINE: Local Storage Verification
        // Only allow if the order exists in OUR local history (Authentication bypass)
        if (import.meta.client) {
            try {
                const history = JSON.parse(localStorage.getItem('echoo_history') || '[]')
                const localOrder = history.find((o: any) => o.id === orderId.value)
                
                if (localOrder) {
                    return localOrder
                }
                // If not in local history, return null (Invalid Access) to prevent spoofing
            } catch (e) {
                console.error('Failed to read local history', e)
            }
        }

        return null
    },
    { 
        server: false,
        immediate: !!orderId.value,
        watch: [orderId]
    }
)

// Re-validate when connection is restored
watch(online, (isOnline) => {
    if (isOnline) {
        refresh()
    }
})

// Generate QR Code locally
watch(orderId, async (newId) => {
    if (newId) {
        try {
            qrCodeUrl.value = await QRCode.toDataURL(newId, {
                margin: 2,
                scale: 10,
                color: {
                    dark: '#000000',
                    light: '#ffffff'
                }
            })
        } catch (err) {
            console.error('QR Generation failed', err)
        }
    }
}, { immediate: true })

// Detect payment method anomaly: compare method in query vs server record
const methodInQuery = computed(() => {
    const m = route.query.method
    if (Array.isArray(m)) return m[0] || ''
    return (m as string) || ''
})

const paymentMethodMismatch = computed(() => {
    if (!orderData.value) return false
    return !!methodInQuery.value && methodInQuery.value !== (orderData.value as any).method
})

// Only consider the order valid when server/local confirms it and payment method matches
const hasOrderId = computed(() => !!orderData.value && !paymentMethodMismatch.value)
</script>

<style scoped>
.animate-fade-in-up {
    animation: fadeInUp 0.6s ease-out forwards;
    opacity: 0;
}

@keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
}

@keyframes bounce-slow {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-3px); }
}
.animate-bounce-slow {
    animation: bounce-slow 2s ease-in-out infinite;
}
</style>
