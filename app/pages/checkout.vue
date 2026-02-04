<template>
  <div class="min-h-screen bg-gray-50 dark:bg-slate-950 pb-32" v-loading="isProcessing">
    <!-- Header -->
    <header class="bg-white dark:bg-slate-900 sticky top-0 z-40 border-b border-gray-100 dark:border-slate-800 px-4 pb-4 pt-[calc(1rem+env(safe-area-inset-top,0px))] flex items-center gap-4">
      <button @click="router.back()" class="w-10 h-10 flex items-center justify-center -ml-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-full transition-colors">
        <Icon name="lucide:arrow-left" class="w-6 h-6 text-gray-900 dark:text-white" />
      </button>
      <h1 class="text-lg font-bold text-gray-900 dark:text-white">{{ $t('checkout.title') }}</h1>
    </header>

    <div class="container mx-auto max-w-lg px-4 py-6 space-y-6">
      
      <!-- Order Summary -->
      <section class="bg-white dark:bg-slate-900 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-slate-800">
        <h2 class="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wider">{{ $t('checkout.summary') }}</h2>
        <div class="space-y-4">
          <div v-for="item in cartItems" :key="item.id" class="flex gap-4">
            <NuxtImg
              :src="item.image || '/placeholder.png'"
              class="w-16 h-16 rounded-lg object-cover bg-gray-50 dark:bg-slate-800"
              loading="lazy"
              decoding="async"
              width="64"
              height="64"
              sizes="64px"
              format="webp"
              quality="70"
            />
            <div class="flex-1">
              <h3 class="text-sm font-medium text-gray-900 dark:text-white line-clamp-1">{{ item.name }}</h3>
              <p class="text-xs text-gray-500 mt-1">{{ $t('checkout.qty') }} {{ item.quantity }}</p>
              <PriceDisplay :price="item.price * item.quantity" currency="USD" class="text-sm font-medium mt-1" />
            </div>
          </div>
          
          <div class="border-t border-gray-100 dark:border-slate-800 pt-4 mt-4 space-y-2">
            <div class="flex justify-between text-sm">
                <span class="text-gray-500 dark:text-gray-400">{{ $t('cart.subtotal') }}</span>
                <PriceDisplay :price="cartTotal" currency="USD" class="dark:text-white" />
            </div>
            <div class="flex justify-between text-base font-bold">
                <span class="text-gray-900 dark:text-white">{{ $t('cart.total') }}</span>
                <PriceDisplay :price="totalWithTax" currency="USD" class="dark:text-white" />
            </div>
          </div>
        </div>
      </section>

      <!-- Customer Info -->
      <section class="bg-white dark:bg-slate-900 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-slate-800 space-y-4">
        <div class="flex items-center justify-between mb-2">
          <h2 class="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider">{{ $t('checkout.contact') }}</h2>
        </div>
        
        <CustomerInfoSlider 
          :profiles="customerProfiles" 
          :selected-id="selectedProfileId"
          @add="openAddModal"
          @select="selectProfile"
          @edit="openEditModal"
        />

        <!-- Hidden input form for validation but bound to the current form state -->
        <div v-if="!selectedProfileId && !customerProfiles.length" class="text-center py-4 text-gray-500 text-sm italic">
          {{ $t('checkout.add_info_hint') }}
        </div>
      </section>

      <!-- CustomerInfo Modal -->
      <CustomerInfoModal 
        :is-open="isModalOpen"
        :initial-data="editingProfile"
        @close="isModalOpen = false"
        @save="saveProfile"
      />

      <!-- Welcome/Registration Modal -->
      <CheckoutWelcomeModal
        :is-open="isWelcomeModalOpen"
        @close="isWelcomeModalOpen = false"
        @save="handleQuickRegistration"
      />

      <!-- Payment Method -->
      <section class="space-y-4">
        <h2 class="text-sm font-semibold text-gray-500 px-1 uppercase tracking-wider">{{ $t('checkout.method') }}</h2>
        
        <!-- Pago Móvil Option -->
        <div 
            @click="paymentMethod = 'pago_movil'"
            class="bg-white dark:bg-slate-900 rounded-2xl p-4 shadow-sm border transition-all cursor-pointer relative overflow-hidden"
            :class="paymentMethod === 'pago_movil' ? 'border-indigo-500 ring-1 ring-indigo-500' : 'border-gray-100 dark:border-slate-800'"
        >
            <div class="flex items-center gap-3 mb-2">
                <div class="w-5 h-5 rounded-full border flex items-center justify-center transition-colors"
                     :class="paymentMethod === 'pago_movil' ? 'border-indigo-600 bg-indigo-600' : 'border-gray-300 dark:border-slate-600'"
                >
                    <div class="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <span class="font-medium text-gray-900 dark:text-white">{{ $t('checkout.pago_movil') }}</span>
            </div>
            
            <div v-if="paymentMethod === 'pago_movil'" class="mt-4 space-y-4 pl-8 border-l-2 border-indigo-100 dark:border-indigo-900/50 ml-2 animate-fade-in">
                 <div class="bg-gray-50 dark:bg-slate-800/50 rounded-xl p-3 text-sm space-y-1 text-gray-700 dark:text-gray-300">
                    <p class="font-bold text-gray-900 dark:text-white mb-2">{{ $t('checkout.payment_details') }}</p>
                    <p><span class="font-medium">{{ $t('checkout.bank') }}:</span> {{ $t('checkout.bank_value') }}</p>
                    <p><span class="font-medium">{{ $t('checkout.phone') }}:</span> {{ $t('checkout.phone_value') }}</p>
                    <p><span class="font-medium">{{ $t('checkout.cedula') }}:</span> {{ $t('checkout.cedula_value') }}</p>
                    <p><span class="font-medium">{{ $t('checkout.ref') }}</span> {{ $t('checkout.payment_receipt') }}</p>
                 </div>

                 <div>
                    <label class="block text-xs font-medium text-gray-700 mb-2">{{ $t('checkout.upload') }}</label>
                    <div class="relative">
                        <input 
                            type="file" 
                            accept="image/*" 
                            @change="handleFileUpload"
                            class="hidden" 
                            id="payment-proof"
                        />
                        <label 
                            for="payment-proof" 
                            class="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-indigo-500 hover:bg-indigo-50 transition-all group"
                            :class="{'border-green-500 bg-green-50': form.paymentProof}"
                        >
                            <Icon 
                                :name="form.paymentProof ? 'lucide:check-circle' : 'lucide:upload'" 
                                class="w-5 h-5 text-gray-400 group-hover:text-indigo-600" 
                                :class="{'text-green-600': form.paymentProof}"
                            />
                            <span 
                                class="text-sm font-medium text-gray-600 group-hover:text-indigo-700"
                                :class="{'text-green-700': form.paymentProof}"
                            >
                                {{ form.paymentProof ? $t('checkout.uploaded') : $t('checkout.upload') }}
                            </span>
                        </label>
                    </div>
                 </div>
            </div>
        </div>

        <!-- Efectivo Option -->
        <div 
            @click="paymentMethod = 'cash'"
            class="bg-white dark:bg-slate-900 rounded-2xl p-4 shadow-sm border transition-all cursor-pointer relative overflow-hidden"
            :class="paymentMethod === 'cash' ? 'border-indigo-500 ring-1 ring-indigo-500' : 'border-gray-100 dark:border-slate-800'"
        >
             <div class="flex items-center gap-3">
                <div class="w-5 h-5 rounded-full border flex items-center justify-center transition-colors"
                     :class="paymentMethod === 'cash' ? 'border-indigo-600 bg-indigo-600' : 'border-gray-300 dark:border-slate-600'"
                >
                    <div class="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <span class="font-medium text-gray-900 dark:text-white">{{ $t('checkout.cash') }}</span>
            </div>
             <div v-if="paymentMethod === 'cash'" class="mt-4 pl-8 ml-2 text-sm text-gray-600 dark:text-gray-400 animate-fade-in">
                {{ $t('checkout.cash_note') }}
            </div>
        </div>

      </section>

    </div>

    <!-- Bottom Action -->
    <div class="fixed bottom-0 left-0 w-full bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 p-4 pb-8 z-50">
        <div class="container mx-auto max-w-lg">
            <button 
                @click="confirmOrder"
                :disabled="!isValid || isProcessing"
                class="w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-bold shadow-lg hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
                <span v-if="isProcessing">{{ $t('checkout.processing') }}</span>
                <span v-else>{{ $t('checkout.confirm') }}</span>
                <Icon v-if="!isProcessing" name="lucide:check" class="w-5 h-5" />
            </button>
        </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const router = useRouter()
const localePath = useLocalePath()
const { cartItems, cartTotal, clearCart } = useCart()

// Redirect if empty
if (cartItems.value.length === 0) {
    router.push(localePath('/cart'))
}

const TAX_RATE = 0.08
const totalWithTax = computed(() => cartTotal.value * (1 + TAX_RATE))

const paymentMethod = ref<'pago_movil' | 'cash'>('pago_movil')
const isProcessing = ref(false)

// Customer Profiles Management
const customerProfiles = useCookie<any[]>('customer_profiles', { default: () => [] })
const selectedProfileId = ref<string | undefined>(undefined)
const isModalOpen = ref(false)
const editingProfile = ref<any>(null)

const form = ref({
    name: '',
    email: '',
    whatsapp: '',
    cedula: '',
    address: '',
    paymentProof: null as File | null
})

// Initialize with last selected profile if exists
if (customerProfiles.value.length > 0) {
    const lastProfile = customerProfiles.value[0]
    selectProfile(lastProfile)
}

function selectProfile(profile: any) {
    selectedProfileId.value = profile.id
    form.value.name = profile.name
    form.value.email = profile.email
    form.value.whatsapp = profile.whatsapp
    form.value.cedula = profile.cedula
    form.value.address = profile.address
}

const isWelcomeModalOpen = ref(false)

onMounted(() => {
    // Show welcome modal if no profiles exist
    if (customerProfiles.value.length === 0) {
        // Small delay for better UX
        setTimeout(() => {
            isWelcomeModalOpen.value = true
        }, 500)
    }
})

function handleQuickRegistration(data: { name: string }) {
    isWelcomeModalOpen.value = false
    // Open the full add modal with the name pre-filled
    openAddModal()
    form.value.name = data.name
}

function openAddModal() {
    editingProfile.value = null
    isModalOpen.value = true
}

function openEditModal(profile: any) {
    editingProfile.value = profile
    isModalOpen.value = true
}

function saveProfile(profileData: any) {
    const index = customerProfiles.value.findIndex(p => p.id === profileData.id)
    if (index !== -1) {
        customerProfiles.value[index] = profileData
    } else {
        customerProfiles.value.unshift(profileData)
    }
    selectProfile(profileData)
}

const handleFileUpload = (event: Event) => {
    const target = event.target as HTMLInputElement
    if (target.files && target.files[0]) {
        form.value.paymentProof = target.files[0]
    }
}

const isValid = computed(() => {
    // Basic contact info check
    if (!form.value.name || !form.value.email || !form.value.whatsapp || !form.value.cedula || !form.value.address) {
        return false
    }
    
    // Payment specific check
    if (paymentMethod.value === 'pago_movil') {
        return !!form.value.paymentProof
    }
    
    return true
})

const confirmOrder = async () => {
    isProcessing.value = true

    try {
        const formData = new FormData()
        formData.append('method', paymentMethod.value)
        formData.append('cart', JSON.stringify(cartItems.value || []))
        formData.append('customer', JSON.stringify({
            name: form.value.name,
            email: form.value.email,
            whatsapp: form.value.whatsapp,
            cedula: form.value.cedula,
            address: form.value.address
        }))

        if (paymentMethod.value === 'pago_movil' && form.value.paymentProof) {
            formData.append('paymentProof', form.value.paymentProof)
        }

        const res = await $fetch('/api/orders', { 
            method: 'POST', 
            body: formData 
        })
        const newOrder = res as any
        const orderId = newOrder.id
        const createdAt = newOrder?.createdAt ?? Date.now()
        const method = newOrder?.method ?? paymentMethod.value

        // SAVE TO LOCAL STORAGE (Client-Side Persistence)
        if (import.meta.client) {
            try {
                const MAX_HISTORY_ENTRIES = 20
                const history = JSON.parse(localStorage.getItem('echoo_history') || '[]')
                
                // Create a trimmed summary to save space
                const orderSummary = {
                    id: orderId,
                    createdAt,
                    method,
                    total: totalWithTax.value, // Calculate total here as it might not be in the sanitized response
                    itemsCount: cartItems.value.length,
                    // We can keep the cart names for display, but maybe not full details if we want to save space
                    // For now, keeping a simplified version of items might be good, or just rely on itemsCount/total for the list
                    items: cartItems.value.map(i => ({ name: i.name, quantity: i.quantity, price: i.price }))
                }

                history.unshift(orderSummary) // Add new order to top
                
                // Cap history length
                while (history.length > MAX_HISTORY_ENTRIES) {
                    history.pop()
                }

                localStorage.setItem('echoo_history', JSON.stringify(history))
            } catch (e) {
                console.error('Failed to save order to history', e)
            }
        }

        clearCart()
        router.push({ path: localePath('/success'), query: { method: paymentMethod.value, orderId } })
    } catch (err) {
        console.error('Order creation failed', err)
        isProcessing.value = false
        alert($t('checkout.error'))
    }
}
</script>

<style scoped>
.animate-fade-in {
    animation: fadeIn 0.3s ease-out;
}
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(-5px); }
    to { opacity: 1; transform: translateY(0); }
}
</style>
