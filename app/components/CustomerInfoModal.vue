<template>
  <div v-if="isOpen" class="fixed inset-0 z-50 flex items-center justify-center px-4">
    <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" @click="!preventClose && close()"></div>
    
    <div class="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
      <div class="px-6 py-4 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between">
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">{{ isEditing ? $t('checkout.edit_info') : $t('checkout.add_info') }}</h3>
        <button v-if="!preventClose" @click="close" class="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-full transition-colors">
          <Icon name="lucide:x" class="w-5 h-5 text-gray-500" />
        </button>
      </div>

      <div class="p-6 space-y-4">
        <div>
          <label class="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">{{ $t('checkout.name') }}</label>
          <input v-model="form.name" type="text" class="w-full rounded-xl border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:border-indigo-500 focus:ring-indigo-500 text-sm" :placeholder="$t('checkout.name_placeholder')" />
        </div>
        <div>
          <label class="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">{{ $t('checkout.email') }}</label>
          <input v-model="form.email" type="email" class="w-full rounded-xl border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:border-indigo-500 focus:ring-indigo-500 text-sm" :placeholder="$t('checkout.email_placeholder')" />
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">{{ $t('checkout.cedula') }}</label>
            <input v-model="form.cedula" type="text" class="w-full rounded-xl border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:border-indigo-500 focus:ring-indigo-500 text-sm" :placeholder="$t('checkout.cedula_placeholder')" />
          </div>
          <div>
            <label class="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">{{ $t('checkout.whatsapp') }}</label>
            <input v-model="form.whatsapp" type="tel" class="w-full rounded-xl border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:border-indigo-500 focus:ring-indigo-500 text-sm" :placeholder="$t('checkout.whatsapp_placeholder')" />
          </div>
        </div>
        <div>
          <label class="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">{{ $t('checkout.address') }}</label>
          <textarea v-model="form.address" rows="3" class="w-full rounded-xl border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:border-indigo-500 focus:ring-indigo-500 text-sm resize-none" :placeholder="$t('checkout.address_placeholder')"></textarea>
        </div>
      </div>

      <div class="px-6 py-4 bg-gray-50 dark:bg-slate-800/50 flex gap-3">
        <button v-if="!preventClose" @click="close" class="flex-1 py-3 px-4 bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-slate-700 rounded-xl font-bold text-sm hover:bg-gray-50 transition-colors">
          {{ $t('common.cancel') }}
        </button>
        <button @click="save" :disabled="!isValid" class="flex-1 py-3 px-4 bg-indigo-600 text-white rounded-xl font-bold text-sm hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
          {{ $t('common.save') }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'

const props = defineProps<{
  isOpen: boolean
  initialData?: any
  preventClose?: boolean
}>()

const emit = defineEmits(['close', 'save'])

const form = ref({
  id: '',
  name: '',
  email: '',
  cedula: '',
  whatsapp: '',
  address: ''
})

const isEditing = computed(() => !!props.initialData)

watch(() => props.isOpen, (newVal) => {
  if (newVal) {
    if (props.initialData) {
      form.value = { ...props.initialData }
    } else {
      form.value = {
        id: Date.now().toString(),
        name: '',
        email: '',
        cedula: '',
        whatsapp: '',
        address: ''
      }
    }
  }
})

const isValid = computed(() => {
  return form.value.name && form.value.email && form.value.cedula && form.value.whatsapp && form.value.address
})

const close = () => {
  emit('close')
}

const save = () => {
  if (isValid.value) {
    emit('save', { ...form.value })
    close()
  }
}
</script>
