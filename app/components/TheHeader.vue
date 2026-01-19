<template>
  <header class="flex items-center justify-between p-4 bg-white sticky top-0 z-50 shadow-sm">
    <div class="flex items-center" v-if="!hideLogo">
      <img src="/icon.png" alt="EchooShop" class="h-8 w-8 object-contain mr-3" />
    </div>

    <div class="flex-1 mx-2" v-if="showSearch">
      <el-autocomplete
        v-model="state"
        :fetch-suggestions="querySearch"
        :placeholder="$t('search')"
        class="w-full"
        @select="handleSelect"
      >
        <template #prefix>
          <Icon name="lucide:search" class="w-4 h-4 text-gray-400" />
        </template>
      </el-autocomplete>
    </div>
    <div class="flex-1" v-else></div>

    <div class="flex items-center gap-2">
         <!-- Language Switcher -->
         <el-dropdown trigger="click" @command="handleCommand">
            <span class="el-dropdown-link flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 cursor-pointer">
                 <Icon name="lucide:globe" class="w-5 h-5 text-gray-600" />
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="es">🇪🇸 Español</el-dropdown-item>
                <el-dropdown-item command="en">🇺🇸 English</el-dropdown-item>
                <el-dropdown-item command="zh">🇨🇳 中文</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>

        <div class="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100" v-if="!hideUserIcon">
            <Icon name="material-symbols:person" class="w-6 h-6 text-black" />
        </div>
    </div>
  </header>
  <div class="h-[1px] bg-gray-100 w-full mb-4"></div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useNuxtApp } from '#app'
import { useRouter } from 'vue-router'


const { locale } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const router = useRouter()

const handleCommand = (command: string) => {
    // router.push(switchLocalePath(command))
    // switchLocalePath might return a promise or string depending on version, usually string in Nuxt 3 i18n
    const path = switchLocalePath(command as any)
    if (path) {
      router.push(path)
    }
}

const props = defineProps({
  showSearch: {
    type: Boolean,
    default: true
  }
  ,
  hideLogo: {
    type: Boolean,
    default: false
  },
  hideUserIcon: {
    type: Boolean,
    default: false
  }
})

// Fix type to be compatible with Element Plus autocomplete
type AutocompleteData = { link: string; value: string }[]
type FetchSuggestions = (queryString: string, cb: (data: AutocompleteData) => void) => void | Promise<AutocompleteData | void>

const state = ref('')

// Use global $fetch instead of destructuring from useNuxtApp
const querySearch = (queryString: string, cb: any) => {
  if (!queryString || queryString.trim().length === 0) {
    cb([])
    return
  }
  $fetch('/api/products', { params: { q: queryString } })
    .then((res: any) => {
      const mapped = (res || []).map((p: any) => ({ value: p.name, link: `/product/${p.id}` }))
      cb(mapped)
    })
    .catch(() => {
      cb([])
    })
}

const handleSelect = (item: any) => {
  // navegacion futura: router.push(item.link)
  console.log('selected', item)
}
</script>

<style scoped>
:deep(.el-input__wrapper) {
    border-radius: 9999px; /* Pill shape */
    background-color: #f3f4f6; /* Gray-100 */
    box-shadow: none !important;
}
:deep(.el-input__wrapper:hover), :deep(.el-input__wrapper.is-focus) {
    box-shadow: 0 0 0 1px #d1d5db !important;
}
</style>
