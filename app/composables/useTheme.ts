import { ref, computed, watch, readonly, onMounted } from 'vue'

export type Theme = 'light' | 'dark'

const theme = ref<Theme>('light')

// Initialize theme from localStorage
export function useAppTheme() {
  
  const loadTheme = () => {
    if (import.meta.client) {
      const saved = localStorage.getItem('theme') as Theme
      if (saved && ['light', 'dark'].includes(saved)) {
        theme.value = saved
      } else {
        // Default to light mode
        theme.value = 'light'
      }
    }
  }

  const isDark = computed(() => {
    return theme.value === 'dark'
  })

  const setTheme = (newTheme: Theme) => {
    theme.value = newTheme
    if (import.meta.client) {
      localStorage.setItem('theme', newTheme)
      // Apply theme to document immediately
      document.documentElement.classList.toggle('dark', newTheme === 'dark')
    }
  }

  const toggleTheme = () => {
    const newTheme = theme.value === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
  }

  // Initialize on mount
  onMounted(() => {
    loadTheme()
    
    // Apply theme immediately
    if (import.meta.client) {
      document.documentElement.classList.toggle('dark', isDark.value)
    }
    
    // Watch for theme changes
    watch(isDark, (dark) => {
      if (import.meta.client) {
        document.documentElement.classList.toggle('dark', dark)
      }
    })
  })

  return {
    theme: readonly(theme),
    isDark: readonly(isDark),
    setTheme,
    toggleTheme
  }
}
