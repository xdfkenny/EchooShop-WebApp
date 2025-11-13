<template>
  <header class="global-header">
    <div class="header-left">
      <NuxtLink to="/home" class="logo-link" aria-label="Inicio">
        <div class="logo-box" aria-hidden>
          <!-- No mostrar el icono cuando estamos en la ruta /home (evita que aparezca <img> en esa página) -->
          <IconLogo v-if="route.path !== '/home'" size="medium" />
        </div>
      </NuxtLink>
    </div>
    
    <div class="header-center" v-if="showSearch">
      <div class="search-wrapper">
        <input
          v-model="searchQuery"
          @keydown.enter.prevent="onSearch"
          class="search-input"
          type="search"
          placeholder="Buscar productos, SKU o categoría"
          aria-label="Buscar productos"
        />
        <button class="search-action" @click="onSearch" aria-label="Buscar">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 21l-4.35-4.35" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="11" cy="11" r="6" stroke="currentColor" stroke-width="1.4" fill="none"/>
          </svg>
        </button>
      </div>
    </div>
    
    <div class="header-right">
      <ThemeToggle />
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { navigateTo } from '#app'
import { useRoute } from 'vue-router'

interface Props {
  showSearch?: boolean
}

withDefaults(defineProps<Props>(), {
  showSearch: false
})

const route = useRoute()
const searchQuery = ref('')

const onSearch = () => {
  if (!searchQuery.value.trim()) return
  navigateTo({ path: '/collection', query: { q: searchQuery.value.trim() } })
}
</script>

<style scoped>
.global-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 20px;
  background: white;
  border-bottom: 1px solid var(--border-primary);
  position: sticky;
  top: 0;
  z-index: 100;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.header-left {
  display: flex;
  align-items: center;
}

.header-center {
  flex: 1;
  display: flex;
  justify-content: center;
  max-width: 720px;
  margin: 0 20px;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-link {
  display: flex;
  align-items: center;
  text-decoration: none;
  padding: 8px;
  border-radius: 8px;
  transition: background-color 0.3s ease;
  color: inherit;
}

/* Contenedor fijo para el icono del header para evitar que se escale desproporcionadamente */
.logo-box {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.logo-link:hover {
  background-color: var(--bg-secondary);
}

.search-wrapper {
  width: 100%;
  position: relative;
  display: flex;
  align-items: center;
}

  .search-input {
  width: 100%;
  /* Eliminado el icono a la izquierda: reducimos padding-left */
  padding: 10px 44px 10px 12px;
  border-radius: 999px;
  border: 1px solid var(--border-primary);
  background: var(--bg-secondary);
  color: var(--text-primary-dark);
  font-size: 14px;
  transition: all 0.3s ease;
  box-shadow: 0 2px 6px var(--shadow-light);
}

.search-input::placeholder {
  color: var(--text-tertiary);
}

.search-input:focus {
  outline: none;
  border-color: var(--accent-primary);
  box-shadow: 0 0 0 2px var(--shadow-light);
}

.search-logo {
  position: absolute;
  left: 12px;
  display: flex;
  align-items: center;
  color: var(--text-tertiary);
}

.search-action {
  position: absolute;
  right: 8px;
  background: transparent;
  border: none;
  padding: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--text-secondary-dark);
  transition: color 0.3s ease;
}

.search-action:hover {
  color: var(--accent-primary);
}

/* Responsive adjustments */
@media (max-width: 640px) {
  .global-header {
    padding: 8px 16px;
  }
  
  .header-center {
    margin: 0 12px;
  }
  
  .search-input {
    /* móvil/tablet: ajustar padding-left ahora que no hay icono */
    padding: 8px 36px 8px 12px;
    font-size: 14px;
  }
  
  .search-action {
    right: 6px;
  }
  
  .search-logo {
    left: 10px;
  }
}

@media (max-width: 480px) {
  .global-header {
    padding: 6px 12px;
  }
  
  .header-center {
    margin: 0 8px;
  }
  
  .search-input {
    padding: 6px 32px 6px 10px;
    font-size: 13px;
  }
}
</style>
