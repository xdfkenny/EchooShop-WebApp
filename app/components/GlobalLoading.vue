<template>
  <Transition name="loading-fade">
    <div v-if="isLoading" class="global-loading" :class="{ 'full-screen': fullScreen }">
      <div class="loading-content">
        <div class="loading-spinner">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
            <circle 
              cx="12" 
              cy="12" 
              r="10" 
              stroke="currentColor" 
              stroke-width="2" 
              stroke-linecap="round"
              stroke-dasharray="60"
              stroke-dashoffset="60"
              class="spinner-path"
            />
          </svg>
        </div>
        <p v-if="message" class="loading-message">{{ message }}</p>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
interface Props {
  isLoading: boolean
  message?: string
  fullScreen?: boolean
}

withDefaults(defineProps<Props>(), {
  fullScreen: true
})
</script>

<style scoped>
.global-loading {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  backdrop-filter: blur(2px);
}

.global-loading.full-screen {
  position: fixed;
}

.loading-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.loading-spinner {
  color: #000;
}

.spinner-path {
  animation: spin 1s linear infinite;
}

.loading-message {
  font-size: 16px;
  color: #666;
  margin: 0;
  font-weight: 500;
}

/* Transitions */
.loading-fade-enter-active,
.loading-fade-leave-active {
  transition: opacity 0.3s ease;
}

.loading-fade-enter-from,
.loading-fade-leave-to {
  opacity: 0;
}

/* Animation */
@keyframes spin {
  to {
    stroke-dashoffset: 0;
  }
}

/* Dark mode */
@media (prefers-color-scheme: dark) {
  .dark .global-loading {
    background: rgba(0, 0, 0, 0.8);
  }
  
  .dark .loading-spinner {
    color: #fff;
  }
  
  .dark .loading-message {
    color: #ccc;
  }
}
</style>
