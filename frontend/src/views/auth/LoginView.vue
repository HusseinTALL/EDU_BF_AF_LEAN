<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute, RouterLink } from 'vue-router'
import { Mail, Lock } from 'lucide-vue-next'
import { useAuthStore } from '@/stores/auth'
import { useUIStore } from '@/stores/ui'
import Button from '@/components/ui/Button.vue'
import Input from '@/components/ui/Input.vue'
import Card from '@/components/ui/Card.vue'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const uiStore = useUIStore()

const email = ref('')
const password = ref('')
const rememberMe = ref(false)

const handleSubmit = async () => {
  const success = await authStore.login({
    email: email.value,
    password: password.value,
    rememberMe: rememberMe.value,
  })

  if (success) {
    uiStore.success('Welcome back!', 'You have been logged in successfully.')
    const redirect = route.query.redirect as string
    router.push(redirect || '/dashboard')
  } else {
    uiStore.error('Login failed', authStore.error || 'Please check your credentials.')
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 px-4 py-12">
    <Card class="w-full max-w-md" padding="lg">
      <div class="text-center mb-8">
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Welcome Back
        </h1>
        <p class="text-gray-600 dark:text-gray-400">
          Sign in to continue your learning journey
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

        <Input
          v-model="password"
          type="password"
          label="Password"
          placeholder="Enter your password"
          :left-icon="Lock"
          show-password-toggle
          required
        />

        <div class="flex items-center justify-between">
          <label class="flex items-center gap-2 cursor-pointer">
            <input
              v-model="rememberMe"
              type="checkbox"
              class="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            />
            <span class="text-sm text-gray-600 dark:text-gray-400">Remember me</span>
          </label>
          <RouterLink
            to="/forgot-password"
            class="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400"
          >
            Forgot password?
          </RouterLink>
        </div>

        <Button
          type="submit"
          block
          size="lg"
          :loading="authStore.isLoading"
        >
          Sign In
        </Button>
      </form>

      <div class="mt-6 text-center">
        <p class="text-gray-600 dark:text-gray-400">
          Don't have an account?
          <RouterLink
            to="/register"
            class="text-primary-600 hover:text-primary-700 dark:text-primary-400 font-medium"
          >
            Sign up
          </RouterLink>
        </p>
      </div>
    </Card>
  </div>
</template>
