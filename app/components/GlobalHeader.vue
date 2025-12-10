<template>
  <header class="global-header">
    <div class="header-left">
      <NuxtLink to="/home" class="logo-link" aria-label="Inicio">
        <div class="logo-box" aria-hidden>
          <!-- Show the icon on all pages including home -->
          <IconLogo size="medium" />
        </div>
      </NuxtLink>
    </div>
    
    <div class="header-center">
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
      <CurrencySelector />
      <NuxtLink to="/cart" class="cart-link" aria-label="Carrito de compras">
        <div class="cart-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <span v-if="cartItemCount > 0" class="cart-badge">{{ cartItemCount }}</span>
        </div>
      </NuxtLink>
      <NuxtLink v-if="user" to="/account" class="user-link" aria-label="Mi cuenta">
        <div class="user-avatar">
          <img v-if="user?.avatar" :src="user.avatar" :alt="userFullName" />
          <div v-else class="avatar-placeholder">{{ userInitials }}</div>
        </div>
      </NuxtLink>
      <NuxtLink v-else to="/login" class="login-link" aria-label="Iniciar sesión">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </NuxtLink>
      <ThemeToggle />
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { navigateTo } from '#app'
import { useRoute } from 'vue-router'
import { useCart } from '~/composables/useCart'
import { useUser } from '~/composables/useUser'
import CurrencySelector from '~/components/CurrencySelector.vue'
import ThemeToggle from '~/components/ThemeToggle.vue'

interface Props {
  showSearch?: boolean
}

withDefaults(defineProps<Props>(), {
  showSearch: false
})

const route = useRoute()
const { cartItems } = useCart()
const { user, userFullName, userInitials } = useUser()
const searchQuery = ref('')

const cartItemCount = computed(() => {
  return cartItems.value?.length || 0
})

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

.cart-link {
  position: relative;
  text-decoration: none;
  color: inherit;
  padding: 8px;
  border-radius: 8px;
  transition: background-color 0.3s ease;
}

.cart-link:hover {
  background-color: var(--bg-secondary);
}

.cart-icon {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cart-badge {
  position: absolute;
  top: -4px;
  right: -4px;
  background: var(--accent-primary);
  color: white;
  font-size: 10px;
  font-weight: 600;
  padding: 2px 5px;
  border-radius: 10px;
  min-width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
}

.user-link {
  text-decoration: none;
  color: inherit;
  padding: 4px;
  border-radius: 8px;
  transition: background-color 0.3s ease;
}

.user-link:hover {
  background-color: var(--bg-secondary);
}

.user-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-secondary);
}

.user-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-placeholder {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
}

.login-link {
  text-decoration: none;
  color: inherit;
  padding: 8px;
  border-radius: 8px;
  transition: background-color 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.login-link:hover {
  background-color: var(--bg-secondary);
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
