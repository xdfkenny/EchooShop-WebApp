import { defineNuxtConfig } from 'nuxt/config'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  
  // Add middleware directory
  srcDir: 'app',
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/icon',
    '@pinia/nuxt',
    'pinia-plugin-persistedstate/nuxt',
    'vuetify-nuxt-module',
    '@vueuse/nuxt',
    '@nuxtjs/device',
    '@nuxt/image',
    '@sidebase/nuxt-auth'
  ],
  auth: {
    origin: process.env.NUXT_AUTH_ORIGIN || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000'),
    isEnabled: true,
    disableServerSideAuth: false,
    originEnvKey: 'NUXT_AUTH_ORIGIN',
    baseURL: process.env.AUTH_ORIGIN || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}/api/auth` : 'http://localhost:3000/api/auth'),
    provider: {
      type: 'authjs'
    }
  },
  css: [],
  runtimeConfig: {
    // Private keys (only available on server-side)
    authSecret: process.env.AUTH_SECRET || 'dev-secret-key',
    googleClientId: process.env.GOOGLE_CLIENT_ID || '',
    googleClientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
    githubClientId: process.env.GITHUB_CLIENT_ID || '',
    githubClientSecret: process.env.GITHUB_CLIENT_SECRET || '',
    facebookClientId: process.env.FACEBOOK_CLIENT_ID || '',
    facebookClientSecret: process.env.FACEBOOK_CLIENT_SECRET || '',

    public: {
      // Public keys (exposed to client-side)
      authUrl: process.env.AUTH_URL || 'http://localhost:3000/api/auth',
      authOrigin: process.env.AUTH_ORIGIN || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000'),
      googleClientId: process.env.GOOGLE_CLIENT_ID || '',
      githubClientId: process.env.GITHUB_CLIENT_ID || '',
      facebookClientId: process.env.FACEBOOK_CLIENT_ID || ''
    }
  }
})
