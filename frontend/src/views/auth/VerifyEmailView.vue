<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { CheckCircle, XCircle, Loader2 } from 'lucide-vue-next'
import Button from '@/components/ui/Button.vue'
import Card from '@/components/ui/Card.vue'

const route = useRoute()

const isVerifying = ref(true)
const isSuccess = ref(false)
const errorMessage = ref('')

onMounted(async () => {
  const token = route.query.token as string

  if (!token) {
    isVerifying.value = false
    errorMessage.value = 'Invalid verification link.'
    return
  }

  try {
    const response = await fetch(`/api/auth/verify-email?token=${token}`)
    if (response.ok) {
      isSuccess.value = true
    } else {
      const data = await response.json()
      errorMessage.value = data.message || 'Verification failed.'
    }
  } catch {
    errorMessage.value = 'An error occurred during verification.'
  } finally {
    isVerifying.value = false
  }
})
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 px-4 py-12">
    <Card class="w-full max-w-md text-center" padding="lg">
      <!-- Loading -->
      <template v-if="isVerifying">
        <Loader2 class="w-16 h-16 mx-auto text-primary-500 animate-spin mb-4" />
        <h2 class="text-xl font-semibold text-gray-900 dark:text-white">
          Verifying your email...
        </h2>
      </template>

      <!-- Success -->
      <template v-else-if="isSuccess">
        <div class="w-16 h-16 mx-auto mb-4 bg-success-100 dark:bg-success-900 rounded-full flex items-center justify-center">
          <CheckCircle class="w-8 h-8 text-success-600 dark:text-success-400" />
        </div>
        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          Email Verified!
        </h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          Your email has been verified. You can now sign in to your account.
        </p>
        <RouterLink to="/login">
          <Button size="lg">Sign In</Button>
        </RouterLink>
      </template>

      <!-- Error -->
      <template v-else>
        <div class="w-16 h-16 mx-auto mb-4 bg-error-100 dark:bg-error-900 rounded-full flex items-center justify-center">
          <XCircle class="w-8 h-8 text-error-600 dark:text-error-400" />
        </div>
        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          Verification Failed
        </h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          {{ errorMessage }}
        </p>
        <RouterLink to="/login">
          <Button variant="secondary">Back to Sign In</Button>
        </RouterLink>
      </template>
    </Card>
  </div>
</template>
