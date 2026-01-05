import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User, UserProfile, UpdateProfileData } from '@/types/auth'
import { useAuthStore } from './auth'

export const useUserStore = defineStore('user', () => {
  // State
  const user = ref<User | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  // Getters
  const fullName = computed(() => {
    if (!user.value) return ''
    return `${user.value.firstName} ${user.value.lastName}`.trim()
  })

  const initials = computed(() => {
    if (!user.value) return ''
    const first = user.value.firstName?.[0] || ''
    const last = user.value.lastName?.[0] || ''
    return `${first}${last}`.toUpperCase()
  })

  const avatarUrl = computed(() => user.value?.avatarUrl || null)

  // Actions
  async function fetchProfile(): Promise<void> {
    const authStore = useAuthStore()
    if (!authStore.isAuthenticated) return

    isLoading.value = true
    error.value = null

    try {
      const response = await fetch('/api/users/profile', {
        headers: authStore.getAuthHeader(),
      })

      if (!response.ok) {
        throw new Error('Failed to fetch profile')
      }

      const data: UserProfile = await response.json()
      user.value = data.user
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to fetch profile'
    } finally {
      isLoading.value = false
    }
  }

  async function updateProfile(profileData: UpdateProfileData): Promise<boolean> {
    const authStore = useAuthStore()
    if (!authStore.isAuthenticated) return false

    isLoading.value = true
    error.value = null

    try {
      const response = await fetch('/api/users/profile', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...authStore.getAuthHeader(),
        },
        body: JSON.stringify(profileData),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.message || 'Failed to update profile')
      }

      const data: UserProfile = await response.json()
      user.value = data.user
      return true
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to update profile'
      return false
    } finally {
      isLoading.value = false
    }
  }

  async function uploadAvatar(file: File): Promise<boolean> {
    const authStore = useAuthStore()
    if (!authStore.isAuthenticated) return false

    isLoading.value = true
    error.value = null

    try {
      const formData = new FormData()
      formData.append('avatar', file)

      const response = await fetch('/api/users/avatar', {
        method: 'POST',
        headers: authStore.getAuthHeader(),
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Failed to upload avatar')
      }

      const data = await response.json()
      if (user.value) {
        user.value.avatarUrl = data.avatarUrl
      }
      return true
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to upload avatar'
      return false
    } finally {
      isLoading.value = false
    }
  }

  function clearUser(): void {
    user.value = null
    error.value = null
  }

  return {
    // State
    user,
    isLoading,
    error,
    // Getters
    fullName,
    initials,
    avatarUrl,
    // Actions
    fetchProfile,
    updateProfile,
    uploadAvatar,
    clearUser,
  }
})
