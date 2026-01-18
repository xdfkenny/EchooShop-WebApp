<template>
  <div class="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
    
    <!-- Background Decor -->
    <div class="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-green-200/30 rounded-full blur-[100px] pointer-events-none"></div>
    <div class="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-emerald-200/30 rounded-full blur-[100px] pointer-events-none"></div>

    <div class="relative z-10 w-full max-w-sm bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex flex-col items-center animate-fade-in-up">
        
        <!-- Success Icon -->
        <div class="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
            <Icon name="lucide:check" class="w-8 h-8" />
        </div>

        <!-- Cash Payment Badge -->
        <div v-if="isCash" class="flex items-center gap-2 bg-amber-50 text-amber-700 px-4 py-2 rounded-full text-sm font-bold mb-6 border border-amber-100 animate-bounce-slow">
            <Icon name="lucide:coins" class="w-5 h-5" />
            <span>Pay in Cash / Efectivo</span>
            <Icon name="lucide:banknote" class="w-5 h-5" />
        </div>

        <!-- Pago Movil Payment Badge -->
        <div v-if="isPagoMovil" class="flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-sm font-bold mb-6 border border-indigo-100 animate-bounce-slow">
            <Icon name="lucide:smartphone" class="w-5 h-5" />
            <span>Pago Móvil Verified</span>
            <Icon name="lucide:check-circle" class="w-5 h-5" />
        </div>

        <h1 class="text-2xl font-bold text-slate-900 mb-2">Order Confirmed!</h1>
        <p class="text-slate-500 text-sm mb-8">Thank you for your purchase.</p>

        <!-- Order ID Card -->
        <div class="w-full bg-slate-50 rounded-2xl p-6 border border-slate-200 mb-6 flex flex-col items-center">
            <span class="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">Order ID</span>
            <span class="text-xl font-mono font-bold text-slate-800 tracking-wider mb-6">#{{ orderId }}</span>
            
            <!-- QR Code -->
            <div class="bg-white p-3 rounded-xl shadow-sm border border-slate-100">
                <img 
                    :src="`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${orderId}`" 
                    alt="Order QR Code" 
                    class="w-32 h-32"
                />
            </div>
        </div>

        <!-- Instruction Note -->
        <div class="bg-indigo-50 text-indigo-900 text-xs font-medium px-4 py-3 rounded-xl flex items-start gap-2 text-left mb-8">
            <Icon name="lucide:info" class="w-4 h-4 mt-0.5 shrink-0" />
            <p>
                Please <b>take a screenshot</b> of this QR code. You will need to present it to the cashier to pick up your products.
            </p>
        </div>

        <NuxtLink 
            to="/" 
            class="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-lg hover:bg-slate-800 transition-colors active:scale-95 flex items-center justify-center gap-2"
        >
            <span>Back to Home</span>
        </NuxtLink>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const isCash = computed(() => route.query.method === 'cash')
const isPagoMovil = computed(() => route.query.method === 'pago_movil')

// Generate a random Order ID like "ORD-XXXX"
const generateId = () => {
    const random = Math.floor(1000 + Math.random() * 9000)
    return `ECHO-${random}`
}

const orderId = ref(generateId())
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
