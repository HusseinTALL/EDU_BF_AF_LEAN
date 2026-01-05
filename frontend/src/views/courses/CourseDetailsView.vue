<script setup lang="ts">
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { Clock, Users, BookOpen, Star } from 'lucide-vue-next'
import { useCourseStore } from '@/stores/course'
import Card from '@/components/ui/Card.vue'
import Button from '@/components/ui/Button.vue'

const route = useRoute()
const courseStore = useCourseStore()

const courseId = route.params.courseId as string

onMounted(() => {
  courseStore.fetchCourseById(courseId)
})
</script>

<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-950">
    <div v-if="courseStore.currentCourse" class="container mx-auto px-4 py-8">
      <div class="grid lg:grid-cols-3 gap-8">
        <!-- Main Content -->
        <div class="lg:col-span-2">
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            {{ courseStore.currentCourse.title }}
          </h1>
          <p class="text-gray-600 dark:text-gray-400 mb-6">
            {{ courseStore.currentCourse.description }}
          </p>

          <!-- Course Info -->
          <div class="flex flex-wrap gap-6 mb-8">
            <div class="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <Clock class="w-5 h-5" />
              <span>{{ Math.round(courseStore.currentCourse.duration / 60) }}h</span>
            </div>
            <div class="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <BookOpen class="w-5 h-5" />
              <span>{{ courseStore.currentCourse.totalLessons }} lessons</span>
            </div>
            <div class="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <Users class="w-5 h-5" />
              <span>{{ courseStore.currentCourse.enrollmentCount }} students</span>
            </div>
            <div class="flex items-center gap-2 text-yellow-500">
              <Star class="w-5 h-5 fill-current" />
              <span>{{ courseStore.currentCourse.rating.toFixed(1) }}</span>
            </div>
          </div>

          <!-- Course Content -->
          <Card padding="lg">
            <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Course Content
            </h2>
            <p class="text-gray-600 dark:text-gray-400">
              Course chapters and lessons will be displayed here.
            </p>
          </Card>
        </div>

        <!-- Sidebar -->
        <div>
          <Card padding="lg" class="sticky top-4">
            <div class="aspect-video bg-gray-200 dark:bg-gray-800 rounded-lg mb-4">
              <img
                v-if="courseStore.currentCourse.thumbnailUrl"
                :src="courseStore.currentCourse.thumbnailUrl"
                :alt="courseStore.currentCourse.title"
                class="w-full h-full object-cover rounded-lg"
              />
            </div>

            <div class="mb-4">
              <span class="text-3xl font-bold text-gray-900 dark:text-white">
                {{ courseStore.currentCourse.isFree ? 'Free' : `$${courseStore.currentCourse.price}` }}
              </span>
            </div>

            <Button block size="lg" class="mb-3">
              {{ courseStore.isEnrolled(courseId) ? 'Continue Learning' : 'Enroll Now' }}
            </Button>
          </Card>
        </div>
      </div>
    </div>

    <!-- Loading State -->
    <div v-else class="container mx-auto px-4 py-8">
      <div class="animate-pulse space-y-4">
        <div class="h-8 bg-gray-200 dark:bg-gray-800 rounded w-1/2" />
        <div class="h-4 bg-gray-200 dark:bg-gray-800 rounded w-3/4" />
      </div>
    </div>
  </div>
</template>
