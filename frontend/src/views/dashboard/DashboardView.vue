<script setup lang="ts">
import { BookOpen, Clock, Trophy, TrendingUp } from 'lucide-vue-next'
import Card from '@/components/ui/Card.vue'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()
</script>

<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-950">
    <!-- Header -->
    <header class="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
      <div class="container mx-auto px-4 py-6">
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">
          Welcome back, {{ userStore.fullName || 'Student' }}!
        </h1>
        <p class="text-gray-600 dark:text-gray-400">
          Continue your learning journey
        </p>
      </div>
    </header>

    <!-- Main Content -->
    <main class="container mx-auto px-4 py-8">
      <!-- Stats Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card padding="lg">
          <div class="flex items-center gap-4">
            <div class="p-3 bg-primary-100 dark:bg-primary-900 rounded-lg">
              <BookOpen class="w-6 h-6 text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <p class="text-sm text-gray-600 dark:text-gray-400">Courses Enrolled</p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">0</p>
            </div>
          </div>
        </Card>

        <Card padding="lg">
          <div class="flex items-center gap-4">
            <div class="p-3 bg-secondary-100 dark:bg-secondary-900 rounded-lg">
              <Clock class="w-6 h-6 text-secondary-600 dark:text-secondary-400" />
            </div>
            <div>
              <p class="text-sm text-gray-600 dark:text-gray-400">Learning Time</p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">0h</p>
            </div>
          </div>
        </Card>

        <Card padding="lg">
          <div class="flex items-center gap-4">
            <div class="p-3 bg-success-100 dark:bg-success-900 rounded-lg">
              <Trophy class="w-6 h-6 text-success-600 dark:text-success-400" />
            </div>
            <div>
              <p class="text-sm text-gray-600 dark:text-gray-400">Completed</p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">0</p>
            </div>
          </div>
        </Card>

        <Card padding="lg">
          <div class="flex items-center gap-4">
            <div class="p-3 bg-accent-100 dark:bg-accent-900 rounded-lg">
              <TrendingUp class="w-6 h-6 text-accent-600 dark:text-accent-400" />
            </div>
            <div>
              <p class="text-sm text-gray-600 dark:text-gray-400">Streak</p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">0 days</p>
            </div>
          </div>
        </Card>
      </div>

      <!-- Continue Learning Section -->
      <section class="mb-8">
        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Continue Learning
        </h2>
        <Card padding="lg" class="text-center py-12">
          <BookOpen class="w-12 h-12 mx-auto text-gray-400 mb-4" />
          <p class="text-gray-600 dark:text-gray-400">
            You haven't enrolled in any courses yet.
          </p>
          <RouterLink
            to="/courses"
            class="inline-block mt-4 text-primary-600 hover:text-primary-700 font-medium"
          >
            Browse Courses
          </RouterLink>
        </Card>
      </section>
    </main>
  </div>
</template>
