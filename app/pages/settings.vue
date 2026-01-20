<template>
  <div class="min-h-screen bg-gray-50 pb-24">
    <header class="bg-white sticky top-0 z-40 border-b border-gray-100 px-4 py-4 flex items-center gap-4">
      <button @click="router.push(localePath('/user'))" class="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors">
        <Icon name="lucide:arrow-left" class="w-6 h-6 text-gray-900" />
      </button>
      <h1 class="text-lg font-bold text-gray-900">{{ $t('settings.title') }}</h1>
    </header>

    <div class="container mx-auto max-w-lg px-4 py-6 space-y-6">
      
      <!-- Appearance Section -->
      <section class="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <h2 class="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">{{ $t('settings.appearance') }}</h2>
        <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
                    <Icon name="lucide:moon" class="w-5 h-5" />
                </div>
                <span class="font-medium text-gray-900">{{ $t('settings.dark_mode') }}</span>
            </div>
            <!-- Mock Toggle -->
            <button class="w-12 h-7 rounded-full bg-gray-200 relative transition-colors duration-200">
                <span class="absolute left-1 top-1 w-5 h-5 bg-white rounded-full shadow-sm transform transition-transform duration-200"></span>
            </button>
        </div>
      </section>

      <!-- Language Section -->
      <section class="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <h2 class="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">{{ $t('settings.language') }}</h2>
        <div class="space-y-1">
             <button 
                v-for="locale in availableLocales" 
                :key="locale.code"
                @click="setLocale(locale.code)"
                class="w-full flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors"
                :class="{ 'bg-gray-50': currentLocale === locale.code }"
             >
                <div class="flex items-center gap-3">
                    <span class="text-xl">{{ locale.flag }}</span>
                    <span class="font-medium text-gray-900" :class="{ 'font-bold text-indigo-600': currentLocale === locale.code }">
                        {{ locale.name }}
                    </span>
                </div>
                <Icon v-if="currentLocale === locale.code" name="lucide:check" class="w-5 h-5 text-indigo-600" />
             </button>
        </div>
      </section>

      <!-- Notifications Section (Mock) -->
      <section class="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <h2 class="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">{{ $t('settings.notifications') }}</h2>
        <div class="space-y-6">
            <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                        <Icon name="lucide:bell" class="w-5 h-5" />
                    </div>
                    <div>
                        <p class="font-medium text-gray-900">{{ $t('settings.order_updates') }}</p>
                        <p class="text-xs text-gray-500">Get notified about order status</p>
                    </div>
                </div>
                <button class="w-12 h-7 rounded-full bg-indigo-600 relative transition-colors duration-200">
                    <span class="absolute right-1 top-1 w-5 h-5 bg-white rounded-full shadow-sm transform transition-transform duration-200"></span>
                </button>
            </div>
             <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-600">
                        <Icon name="lucide:tag" class="w-5 h-5" />
                    </div>
                    <div>
                        <p class="font-medium text-gray-900">{{ $t('settings.promos') }}</p>
                        <p class="text-xs text-gray-500">Receive offers and discounts</p>
                    </div>
                </div>
                <button class="w-12 h-7 rounded-full bg-gray-200 relative transition-colors duration-200">
                    <span class="absolute left-1 top-1 w-5 h-5 bg-white rounded-full shadow-sm transform transition-transform duration-200"></span>
                </button>
            </div>
        </div>
      </section>

      <!-- About Section -->
      <div class="text-center pt-8 pb-4">
        <p class="text-xs font-medium text-gray-400">Echoo App v1.0.0</p>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

const router = useRouter()
const { locale, setLocale } = useI18n()
const localePath = useLocalePath()

const currentLocale = computed(() => locale.value)

const availableLocales: { code: 'en' | 'es' | 'zh', name: string, flag: string }[] = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'zh', name: '中文', flag: '🇨🇳' }
]
</script>
