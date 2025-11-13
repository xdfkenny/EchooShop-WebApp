import en from './i18n/locales/en'
import es from './i18n/locales/es'
import zh from './i18n/locales/zh'

export default defineI18nConfig(() => ({
  legacy: false,
  locale: 'es',
  messages: {
    en,
    es,
    zh
  }
}))
