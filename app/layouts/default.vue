<template>
  <div class="min-h-screen bg-gray-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
    <!-- Navigation -->



    <WelcomeScreen />
    <main>
      <slot />
    </main>



  </div>
</template>

<script setup>
import ThemeToggle from '~/components/ThemeToggle.vue'
</script>
