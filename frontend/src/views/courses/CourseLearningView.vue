<script setup lang="ts">
import Card from '@/components/ui/Card.vue'
</script>

<template>
  <div class="min-h-screen bg-gray-900">
    <div class="flex h-screen">
      <!-- Video Area -->
      <div class="flex-1 flex flex-col">
        <div class="aspect-video bg-black flex items-center justify-center">
          <p class="text-white">Video Player</p>
        </div>
        <div class="flex-1 p-6 overflow-y-auto bg-gray-50 dark:bg-gray-950">
          <Card padding="lg">
            <h1 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Lesson Title
            </h1>
            <p class="text-gray-600 dark:text-gray-400">
              Lesson content and description will be displayed here.
            </p>
          </Card>
        </div>
      </div>

      <!-- Sidebar -->
      <div class="w-80 bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800 overflow-y-auto">
        <div class="p-4 border-b border-gray-200 dark:border-gray-800">
          <h2 class="font-semibold text-gray-900 dark:text-white">
            Course Content
          </h2>
        </div>
        <div class="p-4">
          <p class="text-gray-600 dark:text-gray-400 text-sm">
            Chapters and lessons will be listed here.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
