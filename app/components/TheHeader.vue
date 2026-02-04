<template>
  <header class="flex items-center justify-between px-4 pb-4 pt-[calc(1rem+env(safe-area-inset-top,0px))] bg-white dark:bg-slate-900 sticky top-0 z-50 shadow-sm">
    <div class="flex items-center" v-if="!hideLogo">
      <img src="/icon.png" :alt="$t('common.app_logo_alt')" class="h-8 w-8 object-contain mr-3" />
    </div>

    <div class="flex-1 mx-2" v-if="showSearch">
      <el-autocomplete
        v-model="state"
        :fetch-suggestions="querySearch"
        :placeholder="$t('search')"
        class="w-full header-search-input"
        @select="handleSelect"
      >
        <template #prefix>
          <Icon name="lucide:search" class="w-4 h-4 text-gray-400 dark:text-slate-500" />
        </template>
      </el-autocomplete>
    </div>
    <div class="flex-1" v-else></div>

    <div class="flex items-center gap-2">

        <div class="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 dark:bg-slate-800" v-if="!hideUserIcon">
            <Icon name="lucide:user" class="w-6 h-6 text-black dark:text-white" />
        </div>
    </div>
  </header>
  <div class="h-[1px] bg-gray-100 dark:bg-slate-800 w-full mb-4"></div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useDebounceFn } from '@vueuse/core'

const router = useRouter()
const localePath = useLocalePath()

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
let lastQuery = ''

const runSearch = useDebounceFn((queryString: string, cb: (data: AutocompleteData) => void) => {
  $fetch('/api/products', { params: { q: queryString } })
    .then((res: any) => {
      if (queryString !== lastQuery) return
      const mapped = (res || []).map((p: any) => ({ value: p.name, link: localePath(`/product/${p.id}`) }))
      cb(mapped)
    })
    .catch(() => {
      cb([])
    })
}, 200)

// Use global $fetch instead of destructuring from useNuxtApp
const querySearch: FetchSuggestions = (queryString, cb) => {
  const trimmed = queryString.trim()
  if (!trimmed || trimmed.length < 2) {
    cb([])
    return
  }
  lastQuery = trimmed
  runSearch(trimmed, cb)
}

const handleSelect = (item: any) => {
  if (item?.link) {
    router.push(item.link)
    state.value = ''
  }
}
</script>

<style>
.header-search-input .el-input__wrapper {
    border-radius: 9999px; /* Pill shape */
    background-color: #f3f4f6 !important; /* Gray-100 */
    box-shadow: none !important;
    transition: all 0.2s;
}

html.dark .header-search-input .el-input__wrapper {
    background-color: #1e293b !important; /* Slate-800 */
}

.header-search-input .el-input__inner {
    color: #111827; /* Gray-900 */
}

html.dark .header-search-input .el-input__inner {
    color: #f8fafc !important; /* Slate-50 */
}

.header-search-input .el-input__inner::placeholder {
    color: #9ca3af; /* Gray-400 */
}

html.dark .header-search-input .el-input__inner::placeholder {
    color: #64748b !important; /* Slate-500 */
}

.header-search-input .el-input__wrapper:hover,
.header-search-input .el-input__wrapper.is-focus {
    box-shadow: 0 0 0 1px #d1d5db !important;
}

html.dark .header-search-input .el-input__wrapper:hover,
html.dark .header-search-input .el-input__wrapper.is-focus {
    box-shadow: 0 0 0 1px #334155 !important;
}

.header-search-input .el-input__prefix {
    display: flex;
    align-items: center;
}

.header-search-input .el-input__prefix-inner .iconify {
    color: #9ca3af !important;
}

html.dark .header-search-input .el-input__prefix-inner .iconify {
    color: #64748b !important;
}
</style>
