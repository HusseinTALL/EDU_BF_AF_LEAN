import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Course, CourseFilters, CourseProgress, Enrollment } from '@/types/course'
import { useAuthStore } from './auth'

export const useCourseStore = defineStore('course', () => {
  // State
  const courses = ref<Course[]>([])
  const currentCourse = ref<Course | null>(null)
  const enrollments = ref<Enrollment[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)
  const totalCourses = ref(0)
  const currentPage = ref(1)
  const pageSize = ref(12)

  // Getters
  const enrolledCourseIds = computed(() =>
    enrollments.value.map(e => e.courseId)
  )

  const inProgressCourses = computed(() =>
    enrollments.value.filter(e => e.status === 'in_progress')
  )

  const completedCourses = computed(() =>
    enrollments.value.filter(e => e.status === 'completed')
  )

  // Actions
  async function fetchCourses(filters?: CourseFilters): Promise<void> {
    isLoading.value = true
    error.value = null

    try {
      const params = new URLSearchParams()
      if (filters?.subjectId) params.append('subjectId', filters.subjectId)
      if (filters?.level) params.append('level', filters.level)
      if (filters?.search) params.append('search', filters.search)
      if (filters?.page) params.append('page', String(filters.page))
      if (filters?.limit) params.append('limit', String(filters.limit))

      const response = await fetch(`/api/courses?${params.toString()}`)

      if (!response.ok) {
        throw new Error('Failed to fetch courses')
      }

      const data = await response.json()
      courses.value = data.courses
      totalCourses.value = data.total
      currentPage.value = data.page
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to fetch courses'
    } finally {
      isLoading.value = false
    }
  }

  async function fetchCourseById(courseId: string): Promise<Course | null> {
    isLoading.value = true
    error.value = null

    try {
      const response = await fetch(`/api/courses/${courseId}`)

      if (!response.ok) {
        throw new Error('Failed to fetch course')
      }

      const data = await response.json()
      currentCourse.value = data
      return data
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to fetch course'
      return null
    } finally {
      isLoading.value = false
    }
  }

  async function fetchEnrollments(): Promise<void> {
    const authStore = useAuthStore()
    if (!authStore.isAuthenticated) return

    isLoading.value = true
    error.value = null

    try {
      const response = await fetch('/api/enrollments', {
        headers: authStore.getAuthHeader(),
      })

      if (!response.ok) {
        throw new Error('Failed to fetch enrollments')
      }

      const data = await response.json()
      enrollments.value = data.enrollments
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to fetch enrollments'
    } finally {
      isLoading.value = false
    }
  }

  async function enrollInCourse(courseId: string): Promise<boolean> {
    const authStore = useAuthStore()
    if (!authStore.isAuthenticated) return false

    isLoading.value = true
    error.value = null

    try {
      const response = await fetch(`/api/courses/${courseId}/enroll`, {
        method: 'POST',
        headers: authStore.getAuthHeader(),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.message || 'Failed to enroll')
      }

      const data = await response.json()
      enrollments.value.push(data.enrollment)
      return true
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to enroll'
      return false
    } finally {
      isLoading.value = false
    }
  }

  async function updateProgress(
    courseId: string,
    lessonId: string,
    progress: Partial<CourseProgress>
  ): Promise<boolean> {
    const authStore = useAuthStore()
    if (!authStore.isAuthenticated) return false

    try {
      const response = await fetch(`/api/courses/${courseId}/progress`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...authStore.getAuthHeader(),
        },
        body: JSON.stringify({ lessonId, ...progress }),
      })

      if (!response.ok) {
        throw new Error('Failed to update progress')
      }

      // Update local enrollment progress
      const enrollment = enrollments.value.find(e => e.courseId === courseId)
      if (enrollment) {
        const data = await response.json()
        enrollment.progress = data.progress
        enrollment.completedLessons = data.completedLessons
      }

      return true
    } catch {
      return false
    }
  }

  function isEnrolled(courseId: string): boolean {
    return enrolledCourseIds.value.includes(courseId)
  }

  function getEnrollment(courseId: string): Enrollment | undefined {
    return enrollments.value.find(e => e.courseId === courseId)
  }

  function clearCurrentCourse(): void {
    currentCourse.value = null
  }

  return {
    // State
    courses,
    currentCourse,
    enrollments,
    isLoading,
    error,
    totalCourses,
    currentPage,
    pageSize,
    // Getters
    enrolledCourseIds,
    inProgressCourses,
    completedCourses,
    // Actions
    fetchCourses,
    fetchCourseById,
    fetchEnrollments,
    enrollInCourse,
    updateProgress,
    isEnrolled,
    getEnrollment,
    clearCurrentCourse,
  }
})
