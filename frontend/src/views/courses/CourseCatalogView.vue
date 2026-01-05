<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Search, Filter } from 'lucide-vue-next'
import { useCourseStore } from '@/stores/course'
import Card from '@/components/ui/Card.vue'
import Input from '@/components/ui/Input.vue'
import Button from '@/components/ui/Button.vue'

const courseStore = useCourseStore()
const searchQuery = ref('')

onMounted(() => {
  courseStore.fetchCourses()
})

const handleSearch = () => {
  courseStore.fetchCourses({ search: searchQuery.value })
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-950">
    <!-- Header -->
    <header class="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
      <div class="container mx-auto px-4 py-8">
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Course Catalog
        </h1>
        <div class="flex flex-col sm:flex-row gap-4">
          <div class="flex-1">
            <Input
              v-model="searchQuery"
              type="search"
              placeholder="Search courses..."
              :left-icon="Search"
              @keyup.enter="handleSearch"
            />
          </div>
          <Button variant="secondary" :left-icon="Filter">
            Filters
          </Button>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="container mx-auto px-4 py-8">
      <!-- Loading State -->
      <div v-if="courseStore.isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card v-for="n in 6" :key="n" padding="none" class="animate-pulse">
          <div class="aspect-video bg-gray-200 dark:bg-gray-800" />
          <div class="p-4 space-y-3">
            <div class="h-4 bg-gray-200 dark:bg-gray-800 rounded w-3/4" />
            <div class="h-3 bg-gray-200 dark:bg-gray-800 rounded w-1/2" />
          </div>
        </Card>
      </div>

      <!-- Empty State -->
      <Card v-else-if="courseStore.courses.length === 0" padding="lg" class="text-center py-12">
        <Search class="w-12 h-12 mx-auto text-gray-400 mb-4" />
        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          No courses found
        </h2>
        <p class="text-gray-600 dark:text-gray-400">
          Try adjusting your search or filters to find what you're looking for.
        </p>
      </Card>

      <!-- Course Grid -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card
          v-for="course in courseStore.courses"
          :key="course.id"
          padding="none"
          interactive
          @click="$router.push(`/courses/${course.id}`)"
        >
          <div class="aspect-video bg-gray-200 dark:bg-gray-800 relative">
            <img
              v-if="course.thumbnailUrl"
              :src="course.thumbnailUrl"
              :alt="course.title"
              class="w-full h-full object-cover"
            />
          </div>
          <div class="p-4">
            <h3 class="font-semibold text-gray-900 dark:text-white line-clamp-2 mb-1">
              {{ course.title }}
            </h3>
            <p class="text-sm text-gray-600 dark:text-gray-400">
              {{ course.instructor?.firstName }} {{ course.instructor?.lastName }}
            </p>
          </div>
        </Card>
      </div>
    </main>
  </div>
</template>
