import { defineNuxtConfig } from 'nuxt/config'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: process.env.NODE_ENV === 'development' },

  srcDir: 'app',
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/icon',
    '@vueuse/nuxt',
    '@nuxt/image',
    '@element-plus/nuxt',
    '@nuxtjs/i18n',
    '@pinia/nuxt',
    '@nuxtjs/color-mode',
    '@vite-pwa/nuxt'
  ],

  pwa: {
    manifest: false, // Disable dynamic manifest generation
    workbox: {
      navigateFallback: null,
      globPatterns: ['**/*.{js,css,html,png,svg,ico}'],
      runtimeCaching: [
        {
          urlPattern: '/api/orders',
          handler: 'NetworkFirst',
          options: {
            cacheName: 'api-orders-cache',
            expiration: {
              maxEntries: 10,
              maxAgeSeconds: 60 * 60 * 24 * 30 // 30 Days
            },
            cacheableResponse: {
              statuses: [0, 200]
            }
          }
        },
        {
          urlPattern: '/orders',
          handler: 'NetworkFirst',
          options: {
            cacheName: 'orders-page-cache',
          }
        },
        {
          urlPattern: '/success',
          handler: 'NetworkFirst',
          options: {
            cacheName: 'success-page-cache',
          }
        },
        {
          urlPattern: '/offline',
          handler: 'NetworkFirst',
          options: {
            cacheName: 'offline-page-cache',
          }
        }
      ]
    },
    devOptions: {
      enabled: process.env.NODE_ENV === 'development',
      type: 'module',
      suppressWarnings: true
    }
  },

  experimental: {
    payloadExtraction: true
  },

  colorMode: {
    classSuffix: '',
    preference: 'light'
  },

  i18n: {
    locales: [
      { code: 'es', name: 'Español', file: 'es.json' },
      { code: 'en', name: 'English', file: 'en.json' },
      { code: 'zh', name: '中文', file: 'zh.json' }
    ],
    defaultLocale: 'es',
    langDir: 'locales',
    lazy: true,
    strategy: 'no_prefix',
    detectBrowserLanguage: false, // Disabled to prevent PWA startup redirects on iOS
    debug: false,
  },

  css: [
    'element-plus/theme-chalk/dark/css-vars.css',
    '~/assets/css/main.css'
  ],

  app: {
    head: {
      title: 'Echoo | Premium Digital Platform',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'description', content: 'Modern, high-performance digital platform for the next generation of businesses.' },
        { name: 'apple-mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' },
        { name: 'apple-mobile-web-app-title', content: 'Echoo' },
        { name: 'mobile-web-app-capable', content: 'yes' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'shortcut icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/manifest.json' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&display=swap' }
      ]
    }
  },

  image: {
    domains: ['images.unsplash.com']
  },

  nitro: {
    storage: {
      data: {
        driver: process.env.NODE_ENV === 'development' ? 'fs' : 'vercel-kv',
        base: './.data/db'
      }
    }
  },

  runtimeConfig: {
    public: {
      appName: 'Echoo'
    }
  }
})
