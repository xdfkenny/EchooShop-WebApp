<template>
  <component
    :is="tag"
    :to="to"
    :href="href"
    :type="type"
    :disabled="disabled"
    :class="buttonClasses"
    class="base-button"
    @click="handleClick"
  >
    <svg v-if="loading" class="loading-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-dasharray="31.416" stroke-dashoffset="31.416">
        <animate attributeName="stroke-dasharray" dur="2s" values="0 31.416;15.708 15.708;0 31.416" repeatCount="indefinite"/>
        <animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="2s" repeatCount="indefinite"/>
      </circle>
    </svg>
    
    <component v-else-if="icon && iconPosition === 'left'" :is="icon" class="button-icon icon-left" />
    
    <span v-if="$slots.default" class="button-text">
      <slot />
    </span>
    
    <component v-else-if="icon && iconPosition === 'right'" :is="icon" class="button-icon icon-right" />
  </component>
</template>

<script setup lang="ts">
import { computed, useSlots } from 'vue'

interface Props {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  tag?: 'button' | 'a' | 'NuxtLink'
  type?: 'button' | 'submit' | 'reset'
  to?: string
  href?: string
  disabled?: boolean
  loading?: boolean
  icon?: any
  iconPosition?: 'left' | 'right'
  fullWidth?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  tag: 'button',
  type: 'button',
  disabled: false,
  loading: false,
  iconPosition: 'left',
  fullWidth: false
})

const emit = defineEmits<{
  click: [event: Event]
}>()

const slots = useSlots()

const buttonClasses = computed(() => [
  `base-button--${props.variant}`,
  `base-button--${props.size}`,
  {
    'base-button--disabled': props.disabled || props.loading,
    'base-button--loading': props.loading,
    'base-button--full-width': props.fullWidth,
    'base-button--icon-only': !slots.default && props.icon
  }
])

const handleClick = (event: Event) => {
  if (!props.disabled && !props.loading) {
    emit('click', event)
  }
}
</script>

<style scoped>
.base-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border: none;
  border-radius: 999px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  text-decoration: none;
  transition: all 0.2s ease;
  position: relative;
  overflow: hidden;
  white-space: nowrap;
}

/* Primary variant - based on landing page button */
.base-button--primary {
  background: #000;
  color: #fff;
  padding: 10px 18px;
}

.base-button--primary:hover:not(.base-button--disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.base-button--primary:active:not(.base-button--disabled) {
  transform: translateY(-1px);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}

/* Secondary variant */
.base-button--secondary {
  background: #f5f5f5;
  color: #000;
  padding: 10px 18px;
  border: 1px solid #e0e0e0;
}

.base-button--secondary:hover:not(.base-button--disabled) {
  background: #e8e8e8;
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

/* Outline variant */
.base-button--outline {
  background: transparent;
  color: #000;
  padding: 10px 18px;
  border: 2px solid #000;
}

.base-button--outline:hover:not(.base-button--disabled) {
  background: #000;
  color: #fff;
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

/* Ghost variant */
.base-button--ghost {
  background: transparent;
  color: #666;
  padding: 8px 16px;
}

.base-button--ghost:hover:not(.base-button--disabled) {
  background: rgba(0, 0, 0, 0.05);
  color: #000;
}

/* Sizes */
.base-button--sm {
  font-size: 14px;
  padding: 6px 12px;
}

.base-button--lg {
  font-size: 18px;
  padding: 14px 24px;
}

/* States */
.base-button--disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none !important;
  box-shadow: none !important;
}

.base-button--loading {
  cursor: wait;
}

.base-button--full-width {
  width: 100%;
}

.base-button--icon-only {
  padding: 10px;
  gap: 0;
}

/* Icon styles */
.button-icon {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.icon-left {
  margin-right: -2px;
}

.icon-right {
  margin-left: -2px;
}

/* Loading spinner */
.loading-icon {
  width: 20px;
  height: 20px;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  .dark .base-button--secondary {
    background: #333;
    color: #fff;
    border-color: #444;
  }
  
  .dark .base-button--secondary:hover:not(.base-button--disabled) {
    background: #444;
  }
  
  .dark .base-button--outline {
    border-color: #fff;
    color: #fff;
  }
  
  .dark .base-button--outline:hover:not(.base-button--disabled) {
    background: #fff;
    color: #000;
  }
  
  .dark .base-button--ghost {
    color: #ccc;
  }
  
  .dark .base-button--ghost:hover:not(.base-button--disabled) {
    background: rgba(255, 255, 255, 0.1);
    color: #fff;
  }
}

/* Responsive */
@media (max-width: 640px) {
  .base-button {
    font-size: 14px;
    padding: 8px 14px;
  }
  
  .base-button--sm {
    font-size: 12px;
    padding: 6px 10px;
  }
  
  .base-button--lg {
    font-size: 16px;
    padding: 12px 20px;
  }
}
</style>
