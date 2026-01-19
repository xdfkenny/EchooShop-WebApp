<template>
  <div class="w-full max-w-sm bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
    <div class="w-24 h-24 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4 overflow-hidden">
      <Icon name="material-symbols:person" class="w-12 h-12 text-gray-400" />
    </div>
    
    <h2 class="text-xl font-bold text-gray-900 mb-1">John Doe</h2>
    <p class="text-gray-500 text-sm mb-6">john.doe@example.com</p>
    
    <div class="space-y-3">
      <button class="w-full py-3 px-4 bg-gray-50 text-gray-900 rounded-xl text-sm font-medium hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
        <Icon name="lucide:settings" class="w-4 h-4" />
        {{ $t('user_profile.settings') }}
      </button>
      
      <button 
        @click="router.push(localePath('/orders'))"
        class="w-full py-3 px-4 bg-gray-50 text-gray-900 rounded-xl text-sm font-medium hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
      >
        <Icon name="lucide:history" class="w-4 h-4" />
        {{ $t('user_profile.order_history') }}
      </button>
      
      <button class="w-full py-3 px-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium hover:bg-red-100 transition-colors mt-4">
        {{ $t('user_profile.sign_out') }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
const router = useRouter()
const localePath = useLocalePath()
</script>
