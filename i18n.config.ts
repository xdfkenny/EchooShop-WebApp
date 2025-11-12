import { defineI18nConfig } from '#i18n'

export default defineI18nConfig(() => ({
  legacy: false,
  locale: 'es',
  messages: {
    en: {
      welcome: 'Welcome'
    },
    es: {
      welcome: 'Bienvenido'
    },
    zh: {
      welcome: '欢迎'
    }
  }
}))
