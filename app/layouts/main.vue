<template>
  <v-app>
    <GlobalHeader :show-search="route.path === '/home'" />
    <v-main>
      <slot />
    </v-main>
    <v-bottom-navigation>
      <v-btn to="/home">
        <v-icon>mdi-home</v-icon>
        <span>{{ $t('navigation.home') }}</span>
      </v-btn>
      <v-btn to="/cart">
        <v-icon>mdi-cart</v-icon>
        <span>{{ $t('navigation.cart') }}</span>
      </v-btn>
      <v-btn to="/collection">
        <v-icon>mdi-heart</v-icon>
        <span>{{ $t('navigation.collection') }}</span>
      </v-btn>
      <v-btn to="/setting">
        <v-icon>mdi-cog</v-icon>
        <span>{{ $t('navigation.settings') }}</span>
      </v-btn>
    </v-bottom-navigation>
  </v-app>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useUser } from '~/composables/useUser'

const { checkAuthStatus } = useUser()
const route = useRoute()

// Check authentication status when app loads
onMounted(() => {
  checkAuthStatus()
})
</script>
