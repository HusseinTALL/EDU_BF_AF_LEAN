<script setup lang="ts">
import { useUIStore } from '@/stores/ui'
import { Loader2 } from 'lucide-vue-next'

const uiStore = useUIStore()
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="uiStore.globalLoading"
        class="fixed inset-0 z-[200] flex items-center justify-center bg-white/80 dark:bg-gray-950/80 backdrop-blur-sm"
      >
        <div class="flex flex-col items-center gap-4">
          <Loader2 class="w-12 h-12 text-primary-500 animate-spin" />
          <p
            v-if="uiStore.loadingMessage"
            class="text-sm font-medium text-gray-600 dark:text-gray-400"
          >
            {{ uiStore.loadingMessage }}
          </p>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
