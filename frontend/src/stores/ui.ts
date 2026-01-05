import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { usePreferredDark, useStorage } from '@vueuse/core'

export type ToastType = 'success' | 'error' | 'warning' | 'info'

export interface Toast {
  id: string
  type: ToastType
  title: string
  message?: string
  duration?: number
}

export const useUIStore = defineStore('ui', () => {
  // Theme
  const prefersDark = usePreferredDark()
  const storedTheme = useStorage<'light' | 'dark' | 'system'>('theme', 'system')

  const isDarkMode = computed(() => {
    if (storedTheme.value === 'system') {
      return prefersDark.value
    }
    return storedTheme.value === 'dark'
  })

  // Sidebar
  const isSidebarOpen = ref(true)
  const isSidebarCollapsed = useStorage('sidebar-collapsed', false)
  const isMobileSidebarOpen = ref(false)

  // Modals
  const activeModal = ref<string | null>(null)
  const modalData = ref<Record<string, unknown>>({})

  // Toasts
  const toasts = ref<Toast[]>([])

  // Loading states
  const globalLoading = ref(false)
  const loadingMessage = ref('')

  // Watch for theme changes and apply to document
  watch(isDarkMode, (dark) => {
    if (dark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, { immediate: true })

  // Theme actions
  function setTheme(theme: 'light' | 'dark' | 'system'): void {
    storedTheme.value = theme
  }

  function toggleTheme(): void {
    if (storedTheme.value === 'system') {
      storedTheme.value = isDarkMode.value ? 'light' : 'dark'
    } else {
      storedTheme.value = storedTheme.value === 'dark' ? 'light' : 'dark'
    }
  }

  // Sidebar actions
  function toggleSidebar(): void {
    isSidebarCollapsed.value = !isSidebarCollapsed.value
  }

  function openMobileSidebar(): void {
    isMobileSidebarOpen.value = true
  }

  function closeMobileSidebar(): void {
    isMobileSidebarOpen.value = false
  }

  // Modal actions
  function openModal(name: string, data?: Record<string, unknown>): void {
    activeModal.value = name
    modalData.value = data || {}
  }

  function closeModal(): void {
    activeModal.value = null
    modalData.value = {}
  }

  function isModalOpen(name: string): boolean {
    return activeModal.value === name
  }

  // Toast actions
  function showToast(toast: Omit<Toast, 'id'>): void {
    const id = crypto.randomUUID()
    const newToast: Toast = {
      id,
      duration: 5000,
      ...toast,
    }

    toasts.value.push(newToast)

    if (newToast.duration && newToast.duration > 0) {
      setTimeout(() => {
        removeToast(id)
      }, newToast.duration)
    }
  }

  function removeToast(id: string): void {
    const index = toasts.value.findIndex(t => t.id === id)
    if (index > -1) {
      toasts.value.splice(index, 1)
    }
  }

  function clearToasts(): void {
    toasts.value = []
  }

  // Convenience toast methods
  function success(title: string, message?: string): void {
    showToast({ type: 'success', title, message })
  }

  function error(title: string, message?: string): void {
    showToast({ type: 'error', title, message })
  }

  function warning(title: string, message?: string): void {
    showToast({ type: 'warning', title, message })
  }

  function info(title: string, message?: string): void {
    showToast({ type: 'info', title, message })
  }

  // Loading actions
  function setGlobalLoading(loading: boolean, message = ''): void {
    globalLoading.value = loading
    loadingMessage.value = message
  }

  return {
    // Theme
    isDarkMode,
    storedTheme,
    setTheme,
    toggleTheme,
    // Sidebar
    isSidebarOpen,
    isSidebarCollapsed,
    isMobileSidebarOpen,
    toggleSidebar,
    openMobileSidebar,
    closeMobileSidebar,
    // Modals
    activeModal,
    modalData,
    openModal,
    closeModal,
    isModalOpen,
    // Toasts
    toasts,
    showToast,
    removeToast,
    clearToasts,
    success,
    error,
    warning,
    info,
    // Loading
    globalLoading,
    loadingMessage,
    setGlobalLoading,
  }
})
