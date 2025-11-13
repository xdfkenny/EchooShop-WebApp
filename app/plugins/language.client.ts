export default defineNuxtPlugin({
  name: 'language-init',
  setup() {
    // Initialize language on client side from localStorage
    if (import.meta.client) {
      const { $i18n } = useNuxtApp()
      if ($i18n) {
        const saved = localStorage.getItem('language') as string | null
        if (saved && ['en', 'es', 'zh'].includes(saved)) {
          $i18n.locale.value = saved as 'en' | 'es' | 'zh'
        }
      }
    }
  }
})
