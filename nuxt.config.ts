// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@nuxt/icon',
    '@pinia/nuxt',
    'pinia-plugin-persistedstate/nuxt',
    'vuetify-nuxt-module',
    '@vueuse/nuxt',
    '@nuxtjs/device',
    '@nuxt/image',
    '@nuxtjs/i18n'
  ],
  css: [],
  i18n: {
    defaultLocale: 'es',
    locales: [
      {
        code: 'en',
        name: 'English',
        file: 'en.ts'
      },
      {
        code: 'es',
        name: 'Español',
        file: 'es.ts'
      },
      {
        code: 'zh',
        name: '中文',
        file: 'zh.ts'
      }
    ],
  }
})