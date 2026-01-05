import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User, LoginCredentials, RegisterData, AuthResponse } from '@/types/auth'
import { useUserStore } from './user'

export const useAuthStore = defineStore('auth', () => {
  // State
  const token = ref<string | null>(localStorage.getItem('token'))
  const refreshToken = ref<string | null>(localStorage.getItem('refreshToken'))
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  // Getters
  const isAuthenticated = computed(() => !!token.value)

  const isAdmin = computed(() => {
    const userStore = useUserStore()
    return userStore.user?.role === 'admin' || userStore.user?.role === 'super_admin'
  })

  const isInstructor = computed(() => {
    const userStore = useUserStore()
    return (
      userStore.user?.role === 'instructor' ||
      userStore.user?.role === 'admin' ||
      userStore.user?.role === 'super_admin'
    )
  })

  // Actions
  async function login(credentials: LoginCredentials): Promise<boolean> {
    isLoading.value = true
    error.value = null

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.message || 'Login failed')
      }

      const data: AuthResponse = await response.json()
      setTokens(data.accessToken, data.refreshToken)

      // Fetch user profile
      const userStore = useUserStore()
      await userStore.fetchProfile()

      return true
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Login failed'
      return false
    } finally {
      isLoading.value = false
    }
  }

  async function register(userData: RegisterData): Promise<boolean> {
    isLoading.value = true
    error.value = null

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.message || 'Registration failed')
      }

      return true
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Registration failed'
      return false
    } finally {
      isLoading.value = false
    }
  }

  async function logout(): Promise<void> {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token.value}`,
        },
      })
    } catch {
      // Ignore logout errors
    } finally {
      clearTokens()
      const userStore = useUserStore()
      userStore.clearUser()
    }
  }

  async function refreshAccessToken(): Promise<boolean> {
    if (!refreshToken.value) {
      return false
    }

    try {
      const response = await fetch('/api/auth/refresh', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken: refreshToken.value }),
      })

      if (!response.ok) {
        throw new Error('Token refresh failed')
      }

      const data: AuthResponse = await response.json()
      setTokens(data.accessToken, data.refreshToken)
      return true
    } catch {
      clearTokens()
      return false
    }
  }

  async function forgotPassword(email: string): Promise<boolean> {
    isLoading.value = true
    error.value = null

    try {
      const response = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.message || 'Failed to send reset email')
      }

      return true
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to send reset email'
      return false
    } finally {
      isLoading.value = false
    }
  }

  async function resetPassword(token: string, password: string): Promise<boolean> {
    isLoading.value = true
    error.value = null

    try {
      const response = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.message || 'Failed to reset password')
      }

      return true
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to reset password'
      return false
    } finally {
      isLoading.value = false
    }
  }

  function setTokens(access: string, refresh: string): void {
    token.value = access
    refreshToken.value = refresh
    localStorage.setItem('token', access)
    localStorage.setItem('refreshToken', refresh)
  }

  function clearTokens(): void {
    token.value = null
    refreshToken.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('refreshToken')
  }

  function getAuthHeader(): Record<string, string> {
    return token.value ? { Authorization: `Bearer ${token.value}` } : {}
  }

  return {
    // State
    token,
    isLoading,
    error,
    // Getters
    isAuthenticated,
    isAdmin,
    isInstructor,
    // Actions
    login,
    register,
    logout,
    refreshAccessToken,
    forgotPassword,
    resetPassword,
    getAuthHeader,
  }
})
