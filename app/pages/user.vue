<template>
  <div class="min-h-screen bg-gray-50 dark:bg-slate-950 pb-24">
    <TheHeader :show-search="false" :hide-logo="true" :hide-user-icon="true" />
    
    <div class="w-full max-w-lg mx-auto px-4 flex flex-col items-center mt-6">
      <UserProfile />
    </div>

    <TheDock :items="dockItems" />
  </div>
</template>

<script setup lang="ts">
import { h, resolveComponent, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

const router = useRouter()
const Icon = resolveComponent('Icon')

const { t } = useI18n()
const localePath = useLocalePath()
const { cartCount } = useCart()

const dockItems = useDockItems()
</script>
