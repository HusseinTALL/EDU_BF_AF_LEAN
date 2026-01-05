<script setup lang="ts">
import { useUserStore } from '@/stores/user'
import Card from '@/components/ui/Card.vue'
</script>

<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-950">
    <header class="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
      <div class="container mx-auto px-4 py-6">
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">
          Profile
        </h1>
      </div>
    </header>

    <main class="container mx-auto px-4 py-8">
      <Card padding="lg">
        <p class="text-gray-600 dark:text-gray-400">
          Profile page content will be displayed here.
        </p>
      </Card>
    </main>
  </div>
</template>
