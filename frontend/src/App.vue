<script setup lang="ts">
import { RouterView } from 'vue-router'
import { useUIStore } from '@/stores/ui'
import ToastContainer from '@/components/ui/ToastContainer.vue'
import GlobalLoader from '@/components/ui/GlobalLoader.vue'

const uiStore = useUIStore()
</script>

<template>
  <div
    :class="{ dark: uiStore.isDarkMode }"
    class="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-50 transition-colors duration-200"
  >
    <RouterView />

    <!-- Global UI Components -->
    <ToastContainer />
    <GlobalLoader />
  </div>
</template>
