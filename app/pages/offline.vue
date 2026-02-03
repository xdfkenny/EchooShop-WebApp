<template>
  <div class="min-h-screen bg-gray-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
    
    <div class="w-24 h-24 bg-gray-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6 ring-8 ring-gray-100 dark:ring-slate-900/50">
      <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12 text-gray-400 dark:text-gray-500">
        <path d="M2 2l20 20"/>
        <path d="M8.5 16.5a5 5 0 0 1 7 0"/>
        <path d="M2 8.82a15 15 0 0 1 4.17-2.66"/>
        <path d="M10.66 5c1.34-.36 2.75-.5 4.19-.5a18.94 18.94 0 0 1 7.15 1.5"/>
        <path d="M16.85 11.25a10 10 0 0 1 2.23 1.37"/>
        <path d="M1 1l22 22"/>
        <line x1="2" y1="2" x2="22" y2="22" opacity="0"/>
        <path d="M12 20h.01"/>
      </svg>
    </div>

    <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-3">
      {{ $t('common.offline_title', 'No Internet Connection') }}
    </h1>
    
    <p class="text-gray-500 dark:text-gray-400 max-w-xs mb-10 leading-relaxed">
      {{ $t('common.offline_desc', 'You seem to be offline. Please check your connection.') }}
    </p>

    <div class="w-full max-w-xs space-y-3">
      <button 
        @click="checkConnection" 
        class="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-200 dark:shadow-none transition-all active:scale-95 flex items-center justify-center gap-2"
      >
        <Icon name="lucide:refresh-cw" class="w-4 h-4" :class="{'animate-spin': checking}" />
        {{ $t('common.try_again', 'Try Again') }}
      </button>

      <NuxtLink 
        :to="localePath('/orders')" 
        class="w-full py-3.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white font-bold rounded-xl hover:bg-gray-50 dark:hover:bg-slate-700 transition-all active:scale-95 flex items-center justify-center gap-2"
      >
        <Icon name="lucide:history" class="w-4 h-4" />
        {{ $t('user_profile.order_history') }}
      </NuxtLink>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useOnline } from '@vueuse/core'

const router = useRouter()
const localePath = useLocalePath()
const online = useOnline()
const checking = ref(false)

const checkConnection = () => {
  checking.value = true
  
  // Artificial delay to show processing
  setTimeout(() => {
    checking.value = false
    if (online.value) {
      router.back() // Go back to where they were
    } else {
      // Still offline, maybe show toast
    }
  }, 1000)
}
</script>
