<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { Home, ArrowLeft } from 'lucide-vue-next'
import Button from '@/components/ui/Button.vue'
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 px-4">
    <div class="text-center">
      <h1 class="text-9xl font-bold text-primary-500 mb-4">404</h1>
      <h2 class="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
        Page Not Found
      </h2>
      <p class="text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
        Sorry, we couldn't find the page you're looking for. It might have been moved or deleted.
      </p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <Button variant="secondary" :left-icon="ArrowLeft" @click="$router.back()">
          Go Back
        </Button>
        <RouterLink to="/">
          <Button :left-icon="Home">
            Back to Home
          </Button>
        </RouterLink>
      </div>
    </div>
  </div>
</template>
