<template>
  <v-app>
    <GlobalHeader :show-search="route.path === '/home'" />
    <v-main>
      <slot />
    </v-main>
    <v-bottom-navigation>
      <v-btn to="/home">
        <v-icon>mdi-home</v-icon>
        <span>Home</span>
      </v-btn>
      <v-btn to="/cart">
        <v-icon>mdi-cart</v-icon>
        <span>Cart</span>
      </v-btn>
      <v-btn to="/collection">
        <v-icon>mdi-heart</v-icon>
        <span>Collection</span>
      </v-btn>
      <v-btn to="/setting">
        <v-icon>mdi-cog</v-icon>
        <span>Settings</span>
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
