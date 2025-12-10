<template>
  <BaseButton variant="ghost" @click="goBack" class="back-button">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    </svg>
    Back
  </BaseButton>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

function goBack() {
  // Try to go back in history, but if there's no history, go to home
  if (window.history.length > 1) {
    router.go(-1)
  } else {
    router.push('/home')
  }
}
</script>

<style scoped>
.back-button {
  display: flex;
  align-items: center;
  gap: 8px;
}
</style>
