<template>
  <div class="min-h-screen bg-gray-50 dark:bg-slate-950 pb-24">
    <header class="bg-white dark:bg-slate-900 sticky top-0 z-40 border-b border-gray-100 dark:border-slate-800 px-4 pb-4 pt-[calc(1rem+env(safe-area-inset-top,0px))] flex items-center gap-4">
      <button @click="router.push(localePath('/user'))" class="w-10 h-10 flex items-center justify-center -ml-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-full transition-colors">
        <Icon name="lucide:arrow-left" class="w-6 h-6 text-gray-900 dark:text-white" />
      </button>
      <h1 class="text-lg font-bold text-gray-900 dark:text-white">{{ $t('settings.title') }}</h1>
    </header>

    <div class="container mx-auto max-w-lg px-4 py-6 space-y-6">
      
      <!-- Appearance Section -->
      <section class="bg-white dark:bg-slate-900 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-slate-800">
        <h2 class="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">{{ $t('settings.appearance') }}</h2>
        <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-full bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                    <Icon :name="isDarkMode ? 'lucide:moon' : 'lucide:sun'" class="w-5 h-5" />
                </div>
                <span class="font-medium text-gray-900 dark:text-white">{{ $t('settings.dark_mode') }}</span>
            </div>
            <!-- Theme Toggle -->
            <button 
              @click="toggleTheme"
              class="w-12 h-7 rounded-full relative transition-colors duration-200 flex-shrink-0"
              :class="isDarkMode ? 'bg-indigo-600' : 'bg-gray-200'"
            >
                <span 
                  class="absolute left-1 top-1 w-5 h-5 bg-white rounded-full shadow-sm transform transition-transform duration-200"
                  :class="isDarkMode ? 'translate-x-5' : 'translate-x-0'"
                ></span>
            </button>
        </div>
      </section>

      <!-- Language Section -->
      <section class="bg-white dark:bg-slate-900 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-slate-800">
        <h2 class="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">{{ $t('settings.language') }}</h2>
        <div class="space-y-1">
             <button 
                v-for="locale in availableLocales" 
                :key="locale.code"
                @click="setLocale(locale.code)"
                class="w-full flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
                :class="{ 'bg-gray-50 dark:bg-slate-800': currentLocale === locale.code }"
             >
                <div class="flex items-center gap-3">
                    <span class="text-xl">{{ locale.flag }}</span>
                    <span class="font-medium text-gray-900 dark:text-white" :class="{ 'font-bold text-indigo-600 dark:text-indigo-400': currentLocale === locale.code }">
                        {{ locale.name }}
                    </span>
                </div>
                <Icon v-if="currentLocale === locale.code" name="lucide:check" class="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
             </button>
        </div>
      </section>

      <!-- Notifications Section -->
      <section class="bg-white dark:bg-slate-900 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-slate-800">
        <h2 class="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">{{ $t('settings.notifications') }}</h2>
        <div class="space-y-6">
            <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-full bg-green-50 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400">
                        <Icon name="lucide:bell" class="w-5 h-5" />
                    </div>
                    <div>
                        <p class="font-medium text-gray-900 dark:text-white">{{ $t('settings.order_updates') }}</p>
                        <p class="text-xs text-gray-500 dark:text-gray-400">{{ $t('settings.updates_desc') }}</p>
                    </div>
                </div>
                <button 
                  @click="orderUpdates = !orderUpdates"
                  class="w-12 h-7 rounded-full relative transition-colors duration-200 flex-shrink-0"
                  :class="orderUpdates ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-gray-700'"
                >
                    <span 
                      class="absolute left-1 top-1 w-5 h-5 bg-white rounded-full shadow-sm transform transition-transform duration-200"
                      :class="orderUpdates ? 'translate-x-5' : 'translate-x-0'"
                    ></span>
                </button>
            </div>
             <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-full bg-orange-50 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400">
                        <Icon name="lucide:tag" class="w-5 h-5" />
                    </div>
                    <div>
                        <p class="font-medium text-gray-900 dark:text-white">{{ $t('settings.promos') }}</p>
                        <p class="text-xs text-gray-500 dark:text-gray-400">{{ $t('settings.promos_desc') }}</p>
                    </div>
                </div>
                <button 
                  @click="promos = !promos"
                  class="w-12 h-7 rounded-full relative transition-colors duration-200 flex-shrink-0"
                  :class="promos ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-gray-700'"
                >
                    <span 
                      class="absolute left-1 top-1 w-5 h-5 bg-white rounded-full shadow-sm transform transition-transform duration-200"
                      :class="promos ? 'translate-x-5' : 'translate-x-0'"
                    ></span>
                </button>
            </div>
        </div>
      </section>

      <!-- About Section -->
      <div class="text-center pt-8 pb-4">
        <p class="text-xs font-medium text-gray-400">{{ $t('settings.app_version', { version: appVersion }) }}</p>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

const router = useRouter()
const { locale, setLocale, t } = useI18n()
const localePath = useLocalePath()
const colorMode = useColorMode()

const appVersion = '1.0.0'

const orderUpdates = ref(true)
const promos = ref(false)

const isDarkMode = computed({
    get: () => colorMode.value === 'dark',
    set: (val: boolean) => {
        colorMode.preference = val ? 'dark' : 'light'
    }
})

const currentLocale = computed(() => locale.value)

const toggleTheme = () => {
    isDarkMode.value = !isDarkMode.value
}

const availableLocales = computed((): { code: 'en' | 'es' | 'zh', name: string, flag: string }[] => [
    { code: 'en', name: t('settings.languages.en'), flag: '🇺🇸' },
    { code: 'es', name: t('settings.languages.es'), flag: '🇪🇸' },
    { code: 'zh', name: t('settings.languages.zh'), flag: '🇨🇳' }
])
</script>
