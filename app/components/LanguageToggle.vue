<template>
  <button 
    @click="toggleLanguage" 
    class="language-toggle"
    :aria-label="`Current language: ${language}. Click to change language`"
  >
    <svg class="icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path fill="currentColor" d="m12.87 15.07l-2.54-2.51l.03-.03A17.5 17.5 0 0 0 14.07 6H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35C8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5l3.11 3.11zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2zm-2.62 7l1.62-4.33L19.12 17z"/>
    </svg>
    <span class="language-code">{{ language.toUpperCase() }}</span>
  </button>
</template>

<script setup lang="ts">
import { useAppLanguage } from '~/composables/useLanguage'

const { language, toggleLanguage } = useAppLanguage()
</script>

<style scoped>
.language-toggle {
  background: transparent;
  border: 1px solid currentColor;
  border-radius: 8px;
  padding: 8px 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition: all 0.2s ease;
  color: inherit;
}

.language-toggle:hover {
  background: rgba(0, 0, 0, 0.1);
}

.dark .language-toggle:hover {
  background: rgba(255, 255, 255, 0.1);
}

.icon {
  width: 20px;
  height: 20px;
}

.language-code {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.5px;
}
</style>
