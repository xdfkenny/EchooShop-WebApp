<template>
  <div v-if="isOpen" class="fixed inset-0 z-50 flex items-center justify-center px-4">
    <!-- Backdrop -->
    <div class="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" @click="$emit('close')"></div>
    
    <!-- Modal Content -->
    <div class="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
      
      <!-- Decorative Header -->
      <div class="relative h-32 bg-indigo-600 overflow-hidden flex items-center justify-center">
        <div class="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600"></div>
        <div class="absolute inset-0 opacity-20" style="background-image: url('data:image/svg+xml,%3Csvg width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\' fill-rule=\'evenodd\'%3E%3Ccircle cx=\'3\' cy=\'3\' r=\'3\'/%3E%3Ccircle cx=\'13\' cy=\'13\' r=\'3\'/%3E%3C/g%3E%3C/svg%3E');"></div>
        
        <div class="relative z-10 text-center p-6">
          <div class="w-12 h-12 mx-auto bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-3 text-white">
             <Icon name="lucide:user-plus" class="w-6 h-6" />
          </div>
          <h2 class="text-2xl font-bold text-white">{{ $t('checkout.welcome_title') }}</h2>
        </div>
      </div>

      <div class="p-6">
        <p class="text-center text-gray-600 dark:text-gray-300 mb-6">
          {{ $t('checkout.welcome_subtitle') }}
        </p>

        <div class="space-y-4">
          <!-- Quick Register Form -->
          <div>
            <label class="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1.5">{{ $t('checkout.name') }}</label>
            <input 
              v-model="form.name" 
              type="text" 
              class="w-full px-4 py-3 rounded-xl border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white focus:border-indigo-500 focus:ring-indigo-500 transition-all font-medium" 
              :placeholder="$t('checkout.name_placeholder')" 
            />
          </div>

          <button 
            @click="save" 
            :disabled="!form.name"
            class="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold text-lg shadow-lg shadow-indigo-200 dark:shadow-indigo-900/20 hover:bg-indigo-700 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>{{ $t('checkout.save_and_continue') }}</span>
            <Icon name="lucide:arrow-right" class="w-5 h-5" />
          </button>

          <button 
            @click="$emit('close')" 
            class="w-full py-3 text-gray-500 dark:text-gray-400 font-medium text-sm hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
          >
            {{ $t('checkout.continue_guest') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits(['close', 'save'])

const form = ref({
  name: ''
})

const save = () => {
  if (form.value.name) {
    emit('save', { name: form.value.name })
  }
}
</script>
