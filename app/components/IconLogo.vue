<template>
  <div class="icon-logo" :class="{ 'large': size === 'large', 'small': size === 'small' }">
    <NuxtImg 
      src="/icon.png" 
      :alt="ariaLabel"
      class="icon-image"
      width="32"
      height="32"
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
.icon-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s ease;
  width: 100%;
  height: 100%;
}

.icon-image {
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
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
