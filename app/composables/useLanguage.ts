import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

export type Language = 'en' | 'es' | 'zh'

export function useAppLanguage() {
  const { locale, locales } = useI18n()
  
  const setLanguage = (newLanguage: Language) => {
    locale.value = newLanguage
    if (import.meta.client) {
      localStorage.setItem('language', newLanguage)
    }
  }

  const toggleLanguage = () => {
    // Cycle through es -> en -> zh -> es
    const languageOrder: Language[] = ['es', 'en', 'zh']
    const currentIndex = languageOrder.indexOf(locale.value as Language)
    const nextIndex = (currentIndex + 1) % languageOrder.length
    const newLanguage = languageOrder[nextIndex]
    setLanguage(newLanguage)
  }

  const currentLanguage = computed(() => locale.value as Language)

  return {
    language: currentLanguage,
    setLanguage,
    toggleLanguage
  }
}
