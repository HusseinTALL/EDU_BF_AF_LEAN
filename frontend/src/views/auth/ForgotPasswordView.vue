<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { Mail, ArrowLeft } from 'lucide-vue-next'
import { useAuthStore } from '@/stores/auth'
import { useUIStore } from '@/stores/ui'
import Button from '@/components/ui/Button.vue'
import Input from '@/components/ui/Input.vue'
import Card from '@/components/ui/Card.vue'

const authStore = useAuthStore()
const uiStore = useUIStore()

const email = ref('')
const submitted = ref(false)

const handleSubmit = async () => {
  const success = await authStore.forgotPassword(email.value)
  if (success) {
    submitted.value = true
  } else {
    uiStore.error('Error', authStore.error || 'Failed to send reset email.')
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 px-4 py-12">
    <Card class="w-full max-w-md" padding="lg">
      <template v-if="!submitted">
        <div class="text-center mb-8">
          <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Forgot Password?
          </h1>
          <p class="text-gray-600 dark:text-gray-400">
            Enter your email and we'll send you a reset link.
          </p>
        </div>

        <form @submit.prevent="handleSubmit" class="space-y-6">
          <Input
            v-model="email"
            type="email"
            label="Email"
            placeholder="Enter your email"
            :left-icon="Mail"
            required
          />

          <Button type="submit" block size="lg" :loading="authStore.isLoading">
            Send Reset Link
          </Button>
        </form>
      </template>

      <template v-else>
        <div class="text-center">
          <div class="w-16 h-16 mx-auto mb-4 bg-success-100 dark:bg-success-900 rounded-full flex items-center justify-center">
            <Mail class="w-8 h-8 text-success-600 dark:text-success-400" />
          </div>
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Check your email
          </h2>
          <p class="text-gray-600 dark:text-gray-400 mb-6">
            We've sent a password reset link to <strong>{{ email }}</strong>
          </p>
        </div>
      </template>

      <div class="mt-6 text-center">
        <RouterLink
          to="/login"
          class="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 dark:text-primary-400"
        >
          <ArrowLeft class="w-4 h-4" />
          Back to sign in
        </RouterLink>
      </div>
    </Card>
  </div>
</template>
