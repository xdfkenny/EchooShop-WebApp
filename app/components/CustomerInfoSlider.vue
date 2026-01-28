<template>
  <div class="relative">
    <div class="flex gap-4 overflow-x-auto py-4 scrollbar-hide px-1">
      <!-- Add New Button -->
      <button 
        @click="$emit('add')"
        class="flex-shrink-0 w-40 h-32 border-2 border-dashed border-gray-200 dark:border-slate-800 rounded-2xl flex flex-col items-center justify-center gap-2 hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 transition-all group"
      >
        <div class="w-10 h-10 rounded-full bg-gray-50 dark:bg-slate-800 flex items-center justify-center group-hover:bg-indigo-100 dark:group-hover:bg-indigo-900 transition-colors">
          <Icon name="lucide:plus" class="w-5 h-5 text-gray-400 group-hover:text-indigo-600" />
        </div>
        <span class="text-xs font-bold text-gray-500 group-hover:text-indigo-600">{{ $t('checkout.add_new') }}</span>
      </button>

      <!-- Saved Profiles -->
      <div 
        v-for="profile in profiles" 
        :key="profile.id"
        @click="$emit('select', profile)"
        class="flex-shrink-0 w-48 h-32 bg-white dark:bg-slate-800 rounded-2xl p-4 border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between"
        :class="selectedId === profile.id ? 'border-indigo-500 ring-2 ring-indigo-500/20 shadow-md transform scale-[1.02]' : 'border-gray-100 dark:border-slate-700 hover:border-gray-200 dark:hover:border-slate-600'"
      >
        <div class="flex items-center justify-between">
          <div class="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
            <Icon name="lucide:user" class="w-4 h-4" />
          </div>
          <button 
            @click.stop="$emit('edit', profile)"
            class="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            <Icon name="lucide:pencil" class="w-3.5 h-3.5 text-gray-400" />
          </button>
        </div>

        <div>
          <p class="text-sm font-bold text-gray-900 dark:text-white line-clamp-1">{{ profile.name }}</p>
          <p class="text-xs text-gray-500 dark:text-gray-400 line-clamp-1">{{ profile.whatsapp }}</p>
        </div>

        <!-- Selected Indicator -->
        <div v-if="selectedId === profile.id" class="absolute top-2 right-2">
          <div class="w-5 h-5 bg-indigo-600 rounded-full flex items-center justify-center">
            <Icon name="lucide:check" class="w-3 h-3 text-white" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  profiles: any[]
  selectedId?: string
}>()

defineEmits(['add', 'select', 'edit'])
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
