<template>
  <Transition
    enter-active-class="transition duration-700 ease-out"
    enter-from-class="opacity-0 scale-95"
    enter-to-class="opacity-100 scale-100"
    leave-active-class="transition duration-700 ease-in"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0 scale-110"
  >
    <div v-if="show" class="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-white dark:bg-slate-950 overflow-hidden font-sans selection:bg-indigo-500 selection:text-white">
      
      <!-- Background Decorative Blurs -->
      <div class="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-200/30 rounded-full blur-[100px] pointer-events-none"></div>
      <div class="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-200/30 rounded-full blur-[100px] pointer-events-none"></div>

      <!-- Main Content -->
      <div class="relative z-10 flex-1 flex flex-col items-center justify-center w-full max-w-md px-6">
        
        <!-- Typography -->
        <h1 class="text-6xl font-black tracking-tighter text-slate-900 dark:text-white mb-2 animate-fade-in-down">
          {{ $t('welcome.title') }}
        </h1>
        <p class="text-slate-500 dark:text-slate-400 font-medium tracking-wide mb-12 animate-fade-in-up">
          {{ $t('welcome.subtitle') }}
        </p>

        <!-- Center Visual -->
        <div class="relative w-full aspect-square max-w-[300px] mb-12">
            <!-- Mountain Wave Gradient SVG -->
            <div class="w-full h-full animate-float relative flex items-center justify-center">
                <!-- Cloud/Blob Backgrounds -->
                 <!-- Back Cloud 1 -->
                 <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" class="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] opacity-60 animate-float-delayed transform rotate-45">
                    <defs>
                        <linearGradient id="cloud2Gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" style="stop-color:#3b82f6;stop-opacity:1" /> <!-- Blue-500 -->
                            <stop offset="100%" style="stop-color:#6366f1;stop-opacity:1" /> <!-- Indigo-500 -->
                        </linearGradient>
                    </defs>
                    <path fill="url(#cloud2Gradient)" d="M42.7,-72.2C54.6,-66.1,63.1,-52.2,69.5,-38.2C75.9,-24.1,80.2,-10,77.9,3.1C75.6,16.2,66.6,28.3,57.4,38.6C48.2,48.9,38.8,57.4,28.2,63.4C17.6,69.4,5.8,72.9,-6.2,74.2C-18.2,75.5,-30.4,74.5,-41.2,67.8C-52,61.1,-61.4,48.7,-68.2,35.3C-75,21.9,-79.1,7.5,-77.2,-5.8C-75.3,-19.1,-67.3,-31.3,-57.4,-41.8C-47.5,-52.3,-35.6,-61.1,-23.4,-67.5C-11.2,-73.9,1.3,-77.9,13.8,-78.2L26.3,-78.5Z" transform="translate(100 100)" />
                </svg>

                <!-- Back Cloud 2 -->
                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" class="absolute bottom-[-5%] right-[-5%] w-[110%] h-[110%] opacity-60 animate-float-reverse transform -rotate-12">
                    <defs>
                        <linearGradient id="cloud3Gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" style="stop-color:#a855f7;stop-opacity:1" /> <!-- Purple-500 -->
                            <stop offset="100%" style="stop-color:#ec4899;stop-opacity:1" /> <!-- Pink-500 -->
                        </linearGradient>
                    </defs>
                    <path fill="url(#cloud3Gradient)" d="M36.4,-64.1C47.3,-56.9,56.5,-47.5,63.4,-36.4C70.3,-25.3,74.9,-12.4,72.8,-0.6C70.7,11.2,61.9,21.9,53.2,30.9C44.5,39.9,35.9,47.2,26.2,52.6C16.5,58,5.7,61.5,-4.8,60.5C-15.3,59.5,-25.4,54,-34.5,47.3C-43.6,40.6,-51.7,32.7,-58.3,22.9C-64.9,13.1,-70,1.4,-68.1,-9.3C-66.2,-20,-57.3,-29.7,-48.7,-38.8C-40.1,-47.9,-31.8,-56.4,-22,-61.2C-12.2,-66,-0.9,-67.1,10.1,-66.5L21.1,-65.9Z" transform="translate(100 100)" />
                </svg>

                <!-- Main Cloud/Blob -->
                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" class="absolute inset-0 w-full h-full drop-shadow-2xl">
                    <defs>
                        <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" style="stop-color:#6366f1;stop-opacity:1" /> <!-- Indigo-500 -->
                            <stop offset="100%" style="stop-color:#8b5cf6;stop-opacity:1" /> <!-- Violet-500 -->
                        </linearGradient>
                    </defs>
                    <path fill="url(#waveGradient)" d="M45.7,-76.3C58.9,-69.3,69.1,-55.5,76.3,-41.2C83.5,-26.9,87.7,-12.1,85.6,1.2C83.5,14.5,75.1,26.3,65.8,36.4C56.5,46.5,46.3,54.9,35.1,61.9C23.9,68.9,11.7,74.5,-1.2,76.6C-14.1,78.7,-28.5,77.3,-40.8,70.5C-53.1,63.7,-63.3,51.5,-70.6,38.1C-77.9,24.7,-82.3,10.1,-80.6,-3.6C-78.9,-17.3,-71.1,-30.1,-61.2,-41.2C-51.3,-52.3,-39.3,-61.7,-26.5,-68.9C-13.7,-76.1,-0.1,-81.1,14.2,-80.5L28.3,-79.9Z" transform="translate(100 100)" />
                </svg>
                
                <!-- Logo Image -->
                <img 
                    src="/logonogb.png" 
                    :alt="$t('common.app_logo_alt')" 
                    class="relative z-10 w-2/3 h-2/3 object-contain drop-shadow-lg"
                />
            </div>

            <!-- Floating Badges -->
            <div class="absolute top-0 right-0 transform translate-x-4 -translate-y-4 bg-white dark:bg-slate-800 shadow-xl rounded-full px-4 py-2 flex items-center gap-1 animate-bounce-slow border border-slate-100 dark:border-slate-700">
                <Icon name="lucide:check-circle" class="w-4 h-4 text-green-500" />
                <span class="text-xs font-bold text-slate-800 dark:text-white">{{ $t('welcome.quality') }}</span>
            </div>
             <div class="absolute bottom-10 left-[-20px] bg-white dark:bg-slate-800 shadow-xl rounded-full px-4 py-2 flex items-center gap-1 animate-bounce-slower border border-slate-100 dark:border-slate-700">
                <Icon name="lucide:tag" class="w-4 h-4 text-indigo-500" />
                <span class="text-xs font-bold text-slate-800 dark:text-white">{{ $t('welcome.prices') }}</span>
            </div>
        </div>

        <!-- Action -->
        <button 
            @click="enterStore"
            class="group relative w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full py-4 text-lg font-bold shadow-2xl hover:bg-slate-800 dark:hover:bg-slate-100 transition-all active:scale-95 flex items-center justify-center gap-3"
        >
            <span>{{ $t('welcome.enter') }}</span>
            <div class="bg-white/20 dark:bg-slate-900/10 rounded-full w-8 h-8 flex items-center justify-center">
                <Icon name="lucide:arrow-right" class="w-5 h-5" />
            </div>
        </button>

      </div>

      <!-- Footer -->
       <div class="relative z-10 pb-8 text-xs text-slate-400 font-medium">
            {{ $t('common.copyright', { year: currentYear }) }}
       </div>

    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const show = ref(false)
const echooVisited = useCookie('echoo_visited', { maxAge: 60 * 60 * 24 * 365 }) // 1 year cookie
const currentYear = new Date().getFullYear()

onMounted(() => {
    if (!echooVisited.value) {
        show.value = true
    }
})

const enterStore = () => {
    show.value = false
    echooVisited.value = 'true'
}
</script>

<style scoped>
@keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
}
.animate-float {
    animation: float 6s ease-in-out infinite;
}

@keyframes bounce-slow {
    0%, 100% { transform: translateY(0px) translateX(1rem); }
    50% { transform: translateY(-5px) translateX(1rem); }
}
.animate-bounce-slow {
    animation: bounce-slow 4s ease-in-out infinite;
}

@keyframes bounce-slower {
    0%, 100% { transform: translateY(0px) translateX(0); }
    50% { transform: translateY(5px) translateX(0); }
}
.animate-bounce-slower {
    animation: bounce-slower 5s ease-in-out infinite;
}

.animate-fade-in-down {
    animation: fadeInDown 1s ease-out forwards;
    opacity: 0;
}

.animate-fade-in-up {
    animation: fadeInUp 1s ease-out 0.3s forwards;
    opacity: 0;
}

@keyframes fadeInDown {
    from { opacity: 0; transform: translateY(-20px); }
    to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
}
@keyframes float-delayed {
    0%, 100% { transform: translateY(0px) rotate(45deg); }
    50% { transform: translateY(-15px) rotate(45deg); }
}
.animate-float-delayed {
    animation: float-delayed 8s ease-in-out infinite;
    animation-delay: 1s;
}

@keyframes float-reverse {
    0%, 100% { transform: translateY(0px) rotate(-12deg); }
    50% { transform: translateY(10px) rotate(-12deg); }
}
.animate-float-reverse {
    animation: float-reverse 7s ease-in-out infinite;
}
</style>
