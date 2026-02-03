<template>
  <button 
    @click="toggleTheme" 
    class="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
    :aria-label="isDark ? $t('settings.switch_to_light') : $t('settings.switch_to_dark')"
  >
    <Icon 
      v-if="isDark" 
      name="lucide:sun" 
      class="text-amber-400"
      size="20" 
    />
    <Icon 
      v-else 
      name="lucide:moon" 
      class="text-indigo-600"
      size="20" 
    />
  </button>
</template>

<script setup lang="ts">
const colorMode = useColorMode()

const isDark = computed(() => colorMode.value === 'dark')

const toggleTheme = () => {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
</script>
