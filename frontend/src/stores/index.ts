import { createPinia } from 'pinia'

export const pinia = createPinia()

// Re-export stores for convenience
export { useAuthStore } from './auth'
export { useUserStore } from './user'
export { useCourseStore } from './course'
export { useUIStore } from './ui'
