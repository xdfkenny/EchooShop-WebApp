<template>
  <div class="echoo-logo" :class="{ 'large': size === 'large', 'small': size === 'small' }">
    <NuxtImg 
      src="/icon.png" 
      :alt="ariaLabel"
      class="logo-image"
      width="64"
      height="64"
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
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s ease;
  width: 100%;
  height: 100%;
}

.logo-image {
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  display: block;
}

.echoo-logo.small {
  width: 24px;
  height: 24px;
}

.echoo-logo.medium {
  width: 32px;
  height: 32px;
}

.echoo-logo.large {
  width: 64px;
  height: 64px;
}

.echoo-logo:hover {
  transform: scale(1.05);
}

.echoo-logo:active {
  transform: scale(0.95);
}
</style>
