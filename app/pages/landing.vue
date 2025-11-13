<template>
  <div class="min-h-screen bg-white dark:bg-primary-900 flex flex-col items-center justify-center px-4 py-8 relative">
    <!-- Theme Toggle -->
    <div class="fixed top-6 right-6 z-50">
      <ThemeToggle />
    </div>

    <!-- Main Content Container -->
    <div class="max-w-4xl w-full flex flex-col items-center space-y-12">
      
      <!-- Top Section: WELCOME Text and Logo -->
      <header class="text-center space-y-4 animate-float">
        <h1 class="text-6xl md:text-8xl font-bold text-primary-900 dark:text-white tracking-wider">
          WELCOME
        </h1>
        <div class="text-2xl md:text-3xl text-primary-700 dark:text-primary-300 font-light">
          to
        </div>
        <div class="mt-6 flex justify-center items-center">
          <EchooLogo size="large" />
        </div>
      </header>

      <!-- Mountain Curve Section -->
      <section class="relative w-full h-48 md:h-64 flex items-center justify-center">
        <!-- SVG Mountain Curve -->
        <svg 
          class="absolute inset-0 w-full h-full" 
          viewBox="0 0 800 200" 
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="mountainGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" class="text-primary-200 dark:text-primary-700" stop-color="currentColor" />
              <stop offset="50%" class="text-primary-300 dark:text-primary-600" stop-color="currentColor" />
              <stop offset="100%" class="text-primary-100 dark:text-primary-800" stop-color="currentColor" />
            </linearGradient>
          </defs>
          <path 
            d="M0 120 Q200 40 400 120 T800 120 L800 200 L0 200 Z" 
            fill="url(#mountainGradient)"
            class="transition-all duration-500"
          />
        </svg>
        
        <!-- Text Labels on Curve -->
        <div class="absolute top-8 left-8 md:left-16 text-primary-800 dark:text-primary-200 font-semibold text-sm md:text-base bg-white/80 dark:bg-primary-900/80 px-3 py-1 rounded-full backdrop-blur-sm">
          Good Quality
        </div>
        <div class="absolute bottom-8 right-8 md:right-16 text-primary-800 dark:text-primary-200 font-semibold text-sm md:text-base bg-white/80 dark:bg-primary-900/80 px-3 py-1 rounded-full backdrop-blur-sm">
          Best Prices
        </div>
      </section>

      <!-- Bottom Section: Tagline and Button -->
      <footer class="text-center space-y-6">
        <p class="text-primary-500 dark:text-primary-400 text-lg md:text-xl font-light animate-pulse-slow">
          Start your shopping experience
        </p>
        
        <!-- Enter Store Button -->
        <NuxtLink 
          to="/home" 
          class="group relative inline-flex items-center justify-center px-8 py-4 bg-primary-900 dark:bg-white text-white dark:text-primary-900 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform transition-all duration-300 hover:scale-105 hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-primary-300 dark:focus:ring-primary-600"
          aria-label="Enter the Echoo store"
        >
          <!-- Store Icon -->
          <svg 
            class="w-6 h-6 mr-3 transition-transform duration-300 group-hover:scale-110" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24" 
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path 
              stroke-linecap="round" 
              stroke-linejoin="round" 
              stroke-width="2" 
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          
          <span class="transition-colors duration-300">Enter Store</span>
          
          <!-- Hover Effect Overlay -->
          <div class="absolute inset-0 rounded-full bg-white/20 dark:bg-primary-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </NuxtLink>
      </footer>
    </div>

    <!-- Background Decorative Elements -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="absolute top-20 left-20 w-32 h-32 bg-primary-100 dark:bg-primary-800 rounded-full opacity-20 blur-3xl"></div>
      <div class="absolute bottom-20 right-20 w-48 h-48 bg-accent-100 dark:bg-accent-900 rounded-full opacity-20 blur-3xl"></div>
      <div class="absolute top-1/2 left-1/3 w-24 h-24 bg-primary-200 dark:bg-primary-700 rounded-full opacity-10 blur-2xl"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'main',
  title: 'Welcome to Echoo'
})

// Use the existing theme composable
const { isDark } = useAppTheme()
</script>

<style scoped>
/* Custom animations and transitions */
@keyframes float {
  0%, 100% { 
    transform: translateY(0px); 
  }
  50% { 
    transform: translateY(-10px); 
  }
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}

/* Smooth transitions for theme changes */
* {
  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
}

/* Enhanced hover states */
.group:hover .group-hover\:scale-110 {
  transform: scale(1.1);
}

/* Backdrop blur for better readability */
.backdrop-blur-sm {
  backdrop-filter: blur(4px);
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .animate-float {
    animation-duration: 4s; /* Slower animation on mobile for better performance */
  }
}

/* Focus states for accessibility */
.focus\:ring-4:focus {
  outline: none;
  box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.3);
}

.dark .focus\:ring-4:focus {
  box-shadow: 0 0 0 4px rgba(147, 197, 253, 0.3);
}
</style>
