<template>
  <div class="icon-logo" :class="{ 'large': size === 'large', 'small': size === 'small' }">
    <!-- Usamos un contenedor con background-image para evitar que NuxtImg genere una etiqueta <img> con icon.png -->
    <div
      class="icon-image"
      role="img"
      :aria-label="ariaLabel"
    />
  </div>
</template>

<script setup lang="ts">
interface Props {
  size?: 'small' | 'medium' | 'large'
  ariaLabel?: string
}

withDefaults(defineProps<Props>(), {
  size: 'medium',
  ariaLabel: 'Echoo'
})
</script>

<style scoped>
.icon-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s ease;
  width: 100%;
  height: 100%;
}

.icon-image {
  /* Usar la imagen como fondo para evitar producir <img src="/icon.png"> en el DOM */
  background-image: url('/icon.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  width: 100%;
  height: 100%;
  display: block;
}

.icon-logo.small {
  width: 20px;
  height: 20px;
}

.icon-logo.medium {
  width: 32px;
  height: 32px;
}

.icon-logo.large {
  width: 48px;
  height: 48px;
}

.icon-logo:hover {
  transform: scale(1.05);
}

.icon-logo:active {
  transform: scale(0.95);
}
</style>
