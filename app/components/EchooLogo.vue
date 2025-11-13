<template>
  <div class="echoo-logo" :class="{ 'large': size === 'large', 'small': size === 'small' }">
    <NuxtImg 
      src="/logo.png" 
      :alt="ariaLabel"
      class="logo-image"
  :width="size === 'large' ? 160 : size === 'small' ? 24 : 32"
  :height="size === 'large' ? 96 : size === 'small' ? 24 : 32"
      quality="80"
      format="webp"
      loading="lazy"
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
.echoo-logo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s ease;
}

.logo-image {
  width: auto;
  height: auto;
  object-fit: contain;
  display: block;
}

.echoo-logo.small .logo-image {
  width: 24px;
  height: 24px;
}

.echoo-logo.medium .logo-image {
  width: 32px;
  height: 32px;
}

.echoo-logo.large .logo-image {
  /* Hacemos el logo horizontalmente más ancho que alto */
  width: 160px;
  height: 96px;
}

.echoo-logo:hover {
  transform: scale(1.05);
}

.echoo-logo:active {
  transform: scale(0.95);
}
</style>
