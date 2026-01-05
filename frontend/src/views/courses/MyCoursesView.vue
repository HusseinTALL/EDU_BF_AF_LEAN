<script setup lang="ts">
import { BookOpen } from 'lucide-vue-next'
import Card from '@/components/ui/Card.vue'
</script>

<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-950">
    <header class="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
      <div class="container mx-auto px-4 py-6">
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">
          My Courses
        </h1>
      </div>
    </header>

    <main class="container mx-auto px-4 py-8">
      <Card padding="lg" class="text-center py-12">
        <BookOpen class="w-12 h-12 mx-auto text-gray-400 mb-4" />
        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          No enrolled courses yet
        </h2>
        <p class="text-gray-600 dark:text-gray-400 mb-4">
          Start your learning journey by enrolling in a course.
        </p>
        <RouterLink
          to="/courses"
          class="text-primary-600 hover:text-primary-700 font-medium"
        >
          Browse Courses
        </RouterLink>
      </Card>
    </main>
  </div>
</template>
