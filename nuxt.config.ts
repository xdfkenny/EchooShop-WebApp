// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@nuxt/icon',
    '@pinia/nuxt',
    'pinia-plugin-persistedstate/nuxt',
    'vuetify-nuxt-module',
    '@nuxtjs/i18n',
    '@vueuse/nuxt',
    '@nuxtjs/device',
    '@nuxt/image'
  ],
  css: [],
  i18n: {
    vueI18n: './i18n.config.ts'
  }
})
