<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { Mail, Lock, User } from 'lucide-vue-next'
import { useAuthStore } from '@/stores/auth'
import { useUIStore } from '@/stores/ui'
import Button from '@/components/ui/Button.vue'
import Input from '@/components/ui/Input.vue'
import Card from '@/components/ui/Card.vue'

const router = useRouter()
const authStore = useAuthStore()
const uiStore = useUIStore()

const firstName = ref('')
const lastName = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const acceptTerms = ref(false)
const passwordError = ref('')

const validatePassword = () => {
  if (password.value !== confirmPassword.value) {
    passwordError.value = 'Passwords do not match'
    return false
  }
  if (password.value.length < 8) {
    passwordError.value = 'Password must be at least 8 characters'
    return false
  }
  passwordError.value = ''
  return true
}

const handleSubmit = async () => {
  if (!validatePassword()) return

  if (!acceptTerms.value) {
    uiStore.error('Terms required', 'Please accept the terms and conditions.')
    return
  }

  const success = await authStore.register({
    firstName: firstName.value,
    lastName: lastName.value,
    email: email.value,
    password: password.value,
  })

  if (success) {
    uiStore.success('Account created!', 'Please check your email to verify your account.')
    router.push('/login')
  } else {
    uiStore.error('Registration failed', authStore.error || 'Please try again.')
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 px-4 py-12">
    <Card class="w-full max-w-md" padding="lg">
      <div class="text-center mb-8">
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Create Account
        </h1>
        <p class="text-gray-600 dark:text-gray-400">
          Start your learning journey today
        </p>
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-5">
        <div class="grid grid-cols-2 gap-4">
          <Input
            v-model="firstName"
            label="First Name"
            placeholder="First name"
            :left-icon="User"
            required
          />
          <Input
            v-model="lastName"
            label="Last Name"
            placeholder="Last name"
            required
          />
        </div>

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
          placeholder="Create a password"
          :left-icon="Lock"
          show-password-toggle
          hint="At least 8 characters"
          required
        />

        <Input
          v-model="confirmPassword"
          type="password"
          label="Confirm Password"
          placeholder="Confirm your password"
          :left-icon="Lock"
          show-password-toggle
          :error="passwordError"
          required
        />

        <label class="flex items-start gap-2 cursor-pointer">
          <input
            v-model="acceptTerms"
            type="checkbox"
            class="w-4 h-4 mt-0.5 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
          />
          <span class="text-sm text-gray-600 dark:text-gray-400">
            I agree to the
            <a href="#" class="text-primary-600 hover:underline">Terms of Service</a>
            and
            <a href="#" class="text-primary-600 hover:underline">Privacy Policy</a>
          </span>
        </label>

        <Button
          type="submit"
          block
          size="lg"
          :loading="authStore.isLoading"
        >
          Create Account
        </Button>
      </form>

      <div class="mt-6 text-center">
        <p class="text-gray-600 dark:text-gray-400">
          Already have an account?
          <RouterLink
            to="/login"
            class="text-primary-600 hover:text-primary-700 dark:text-primary-400 font-medium"
          >
            Sign in
          </RouterLink>
        </p>
      </div>
    </Card>
  </div>
</template>
