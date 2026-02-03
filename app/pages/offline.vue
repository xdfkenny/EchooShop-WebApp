<template>
  <div class="min-h-screen bg-gray-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
    
    <div class="w-24 h-24 bg-gray-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6 ring-8 ring-gray-100 dark:ring-slate-900/50">
      <Icon name="lucide:wifi-off" class="w-12 h-12 text-gray-400 dark:text-gray-500" />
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
