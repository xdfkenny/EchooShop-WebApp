<script setup lang="ts">
import { Analytics } from '@vercel/analytics/nuxt'
import { SpeedInsights } from '@vercel/speed-insights/nuxt'
import { useOnline } from '@vueuse/core'
import { watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const online = useOnline()
const router = useRouter()
const route = useRoute()
const localePath = useLocalePath()

watch(online, (isOnline) => {
  if (!isOnline) {
    // If offline and NOT on allowed pages (offline, orders, success), go to offline
    if (route.path !== localePath('/offline') && !route.path.includes('/orders') && !route.path.includes('/success')) {
      router.push(localePath('/offline'))
    }
  } else {
    // If back online and currently on offline page, go back (or home)
    if (route.path === localePath('/offline')) {
      router.back()
    }
  }
})

// Also watch route changes to prevent leaving allowed pages while offline
watch(() => route.path, (newPath) => {
  if (!online.value) {
    if (newPath !== localePath('/offline') && !newPath.includes('/orders') && !newPath.includes('/success')) {
      router.push(localePath('/offline'))
    }
  }
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <Analytics />
  <SpeedInsights />
</template>
