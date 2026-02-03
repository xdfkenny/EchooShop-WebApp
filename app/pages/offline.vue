<template>
  <div class="min-h-screen bg-gray-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
    
    <div class="w-24 h-24 bg-gray-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6 ring-8 ring-gray-100 dark:ring-slate-900/50">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor" class="w-12 h-12 text-gray-400 dark:text-gray-500">
        <path d="M229.66 98.34a8 8 0 0 1-11.32 11.32L200 91.31l-18.34 18.35a8 8 0 0 1-11.32-11.32L188.69 80l-18.35-18.34a8 8 0 0 1 11.32-11.32L200 68.69l18.34-18.35a8 8 0 0 1 11.32 11.32L211.31 80ZM128 192a12 12 0 1 0 12 12a12 12 0 0 0-12-12m44.71-33.47a76.05 76.05 0 0 0-89.42 0a8 8 0 0 0 9.42 12.94a60 60 0 0 1 70.58 0a8 8 0 1 0 9.42-12.94m-37.09-94.35a8 8 0 1 0 .76-16c-2.78-.13-5.6-.2-8.38-.2A172.35 172.35 0 0 0 18.92 87a8 8 0 1 0 10.16 12.37A156.25 156.25 0 0 1 128 64c2.53 0 5.09.06 7.62.18m-.16 48.07a8 8 0 1 0 1.08-16c-2.83-.19-5.7-.29-8.54-.29a122.74 122.74 0 0 0-77 26.77A8 8 0 0 0 56 137a7.93 7.93 0 0 0 5-1.73A106.87 106.87 0 0 1 128 112c2.48 0 5 .08 7.46.25"/>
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
