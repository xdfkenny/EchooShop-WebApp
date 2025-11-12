import { ref, computed, watch, readonly, onMounted } from 'vue'

export type Language = 'en' | 'es' | 'zh'

const language = ref<Language>('es')

// Initialize language from localStorage
export function useAppLanguage() {
  
  const loadLanguage = () => {
    if (import.meta.client) {
      const saved = localStorage.getItem('language') as Language
      if (saved && ['en', 'es', 'zh'].includes(saved)) {
        language.value = saved
      } else {
        // Default to Spanish as configured in nuxt.config.ts
        language.value = 'es'
      }
    }
  }

  const setLanguage = (newLanguage: Language) => {
    language.value = newLanguage
    if (import.meta.client) {
      localStorage.setItem('language', newLanguage)
      // Update i18n locale
      const { $i18n } = useNuxtApp()
      if ($i18n) {
        $i18n.locale.value = newLanguage
      }
    }
  }

  const toggleLanguage = () => {
    // Toggle between English and Spanish as requested
    const newLanguage = language.value === 'en' ? 'es' : 'en'
    setLanguage(newLanguage)
  }

  const currentLanguage = computed(() => language.value)

  // Initialize on mount
  onMounted(() => {
    loadLanguage()
  })

  return {
    language: readonly(currentLanguage),
    setLanguage,
    toggleLanguage
  }
}
