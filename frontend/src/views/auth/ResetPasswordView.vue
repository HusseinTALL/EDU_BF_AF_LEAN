<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Lock } from 'lucide-vue-next'
import { useAuthStore } from '@/stores/auth'
import { useUIStore } from '@/stores/ui'
import Button from '@/components/ui/Button.vue'
import Input from '@/components/ui/Input.vue'
import Card from '@/components/ui/Card.vue'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const uiStore = useUIStore()

const password = ref('')
const confirmPassword = ref('')
const passwordError = ref('')

const token = route.query.token as string

const handleSubmit = async () => {
  if (password.value !== confirmPassword.value) {
    passwordError.value = 'Passwords do not match'
    return
  }

  const success = await authStore.resetPassword(token, password.value)
  if (success) {
    uiStore.success('Password reset!', 'You can now sign in with your new password.')
    router.push('/login')
  } else {
    uiStore.error('Error', authStore.error || 'Failed to reset password.')
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 px-4 py-12">
    <Card class="w-full max-w-md" padding="lg">
      <div class="text-center mb-8">
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Reset Password
        </h1>
        <p class="text-gray-600 dark:text-gray-400">
          Enter your new password below.
        </p>
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-6">
        <Input
          v-model="password"
          type="password"
          label="New Password"
          placeholder="Enter new password"
          :left-icon="Lock"
          show-password-toggle
          hint="At least 8 characters"
          required
        />

        <Input
          v-model="confirmPassword"
          type="password"
          label="Confirm Password"
          placeholder="Confirm new password"
          :left-icon="Lock"
          show-password-toggle
          :error="passwordError"
          required
        />

        <Button type="submit" block size="lg" :loading="authStore.isLoading">
          Reset Password
        </Button>
      </form>
    </Card>
  </div>
</template>
