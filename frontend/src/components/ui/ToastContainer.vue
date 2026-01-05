<script setup lang="ts">
import { computed } from 'vue'
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from 'lucide-vue-next'
import { useUIStore, type Toast } from '@/stores/ui'

const uiStore = useUIStore()

const getIcon = (type: Toast['type']) => {
  const icons = {
    success: CheckCircle,
    error: AlertCircle,
    warning: AlertTriangle,
    info: Info,
  }
  return icons[type]
}

const getIconClass = (type: Toast['type']) => {
  const classes = {
    success: 'text-success-500',
    error: 'text-error-500',
    warning: 'text-warning-500',
    info: 'text-info-500',
  }
  return classes[type]
}

const getBgClass = (type: Toast['type']) => {
  const classes = {
    success: 'bg-success-50 dark:bg-success-950 border-success-200 dark:border-success-800',
    error: 'bg-error-50 dark:bg-error-950 border-error-200 dark:border-error-800',
    warning: 'bg-warning-50 dark:bg-warning-950 border-warning-200 dark:border-warning-800',
    info: 'bg-info-50 dark:bg-info-950 border-info-200 dark:border-info-800',
  }
  return classes[type]
}
</script>

<template>
  <Teleport to="body">
    <div
      class="fixed top-4 right-4 z-[100] flex flex-col gap-3 max-w-md w-full pointer-events-none"
    >
      <TransitionGroup
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="transform translate-x-full opacity-0"
        enter-to-class="transform translate-x-0 opacity-100"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="transform translate-x-0 opacity-100"
        leave-to-class="transform translate-x-full opacity-0"
        move-class="transition duration-300 ease-out"
      >
        <div
          v-for="toast in uiStore.toasts"
          :key="toast.id"
          :class="[
            'pointer-events-auto flex items-start gap-3 p-4 rounded-lg border shadow-lg',
            getBgClass(toast.type),
          ]"
        >
          <!-- Icon -->
          <component
            :is="getIcon(toast.type)"
            :class="['w-5 h-5 flex-shrink-0 mt-0.5', getIconClass(toast.type)]"
          />

          <!-- Content -->
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-gray-900 dark:text-gray-100">
              {{ toast.title }}
            </p>
            <p
              v-if="toast.message"
              class="mt-1 text-sm text-gray-600 dark:text-gray-400"
            >
              {{ toast.message }}
            </p>
          </div>

          <!-- Close button -->
          <button
            class="flex-shrink-0 p-1 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400"
            @click="uiStore.removeToast(toast.id)"
          >
            <X class="w-4 h-4" />
          </button>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>
