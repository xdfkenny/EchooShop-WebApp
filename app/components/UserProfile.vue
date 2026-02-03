<template>
  <div class="w-full max-w-sm bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-lg shadow-gray-100/50 dark:shadow-none border border-gray-100 dark:border-slate-800 text-center relative overflow-hidden">
    <!-- Background element for visual flair -->
    <div class="absolute top-0 left-0 w-full h-24 bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-950/50 dark:to-indigo-900/50 -z-0"></div>
 
    <div class="relative z-10">
        <div class="w-24 h-24 mx-auto bg-white dark:bg-slate-800 rounded-full flex items-center justify-center mb-4 overflow-hidden shadow-sm border-4 border-white dark:border-slate-900">
        <Icon name="fluent:person-24-filled" class="w-12 h-12 text-gray-300 dark:text-slate-600" />
        </div>
        
        <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-1">{{ $t('user_profile.name_placeholder') }}</h2>
        <p class="text-gray-500 dark:text-slate-400 text-sm mb-8">{{ $t('user_profile.email_placeholder') }}</p>
        
        <div class="space-y-3">
        <button 
            @click="router.push(localePath('/settings'))"
            class="group w-full py-3 px-4 bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white rounded-xl text-sm font-bold hover:bg-white dark:hover:bg-slate-700 hover:shadow-md hover:scale-[1.02] border border-transparent hover:border-gray-100 dark:hover:border-slate-600 transition-all duration-200 flex items-center justify-center gap-2"
        >
            <Icon name="lucide:settings" class="w-4 h-4 text-gray-500 dark:text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors" />
            {{ $t('user_profile.settings') }}
        </button>
        
        <button 
            @click="router.push(localePath('/orders'))"
            class="group w-full py-3 px-4 bg-gray-900 dark:bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-gray-800 dark:hover:bg-indigo-500 hover:shadow-lg hover:shadow-gray-900/20 hover:scale-[1.02] transition-all duration-200 flex items-center justify-center gap-2"
        >
            <Icon name="lucide:history" class="w-4 h-4 text-gray-300 dark:text-indigo-200 group-hover:text-white transition-colors" />
            {{ $t('user_profile.order_history') }}
        </button>
        
        <button class="group w-full py-3 px-4 bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 rounded-xl text-sm font-bold hover:bg-red-100 dark:hover:bg-red-950/50 transition-all duration-200 mt-4 flex items-center justify-center gap-2">
            <Icon name="lucide:log-out" class="w-4 h-4 opacity-70 group-hover:opacity-100" />
            {{ $t('user_profile.sign_out') }}
        </button>
        </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
const router = useRouter()
const localePath = useLocalePath()
</script>
