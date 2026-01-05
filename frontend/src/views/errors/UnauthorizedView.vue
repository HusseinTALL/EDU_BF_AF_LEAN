<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ShieldX, Home, LogIn } from 'lucide-vue-next'
import Button from '@/components/ui/Button.vue'
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 px-4">
    <div class="text-center">
      <div class="w-24 h-24 mx-auto mb-6 bg-error-100 dark:bg-error-900 rounded-full flex items-center justify-center">
        <ShieldX class="w-12 h-12 text-error-500" />
      </div>
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">
        Access Denied
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
        You don't have permission to access this page. Please contact an administrator if you believe this is an error.
      </p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <RouterLink to="/login">
          <Button variant="secondary" :left-icon="LogIn">
            Sign In
          </Button>
        </RouterLink>
        <RouterLink to="/">
          <Button :left-icon="Home">
            Back to Home
          </Button>
        </RouterLink>
      </div>
    </div>
  </div>
</template>
