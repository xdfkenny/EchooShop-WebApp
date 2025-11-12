import { useAppLanguage } from '~/composables/useLanguage'

export default defineNuxtPlugin({
  name: 'language-init',
  setup() {
    const { language } = useAppLanguage()
    
    // Initialize language on client side
    if (import.meta.client) {
      // Set the locale in i18n based on stored preference
      const { $i18n } = useNuxtApp()
      if ($i18n) {
        $i18n.locale.value = language.value
      }
    }
  }
})
