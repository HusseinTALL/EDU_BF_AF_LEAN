export type CourseLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert'
export type CourseStatus = 'draft' | 'published' | 'archived'
export type EnrollmentStatus = 'enrolled' | 'in_progress' | 'completed' | 'dropped'
export type LessonType = 'video' | 'text' | 'quiz' | 'assignment' | 'interactive'

export interface Subject {
  id: string
  name: string
  slug: string
  description?: string
  iconName?: string
  color?: string
  parentId?: string
  order: number
  isActive: boolean
}

export interface Course {
  id: string
  title: string
  slug: string
  description: string
  shortDescription?: string
  thumbnailUrl?: string
  previewVideoUrl?: string
  subjectId: string
  subject?: Subject
  instructorId: string
  instructor?: {
    id: string
    firstName: string
    lastName: string
    avatarUrl?: string
  }
  level: CourseLevel
  status: CourseStatus
  price: number
  discountPrice?: number
  currency: string
  duration: number // in minutes
  totalLessons: number
  totalChapters: number
  enrollmentCount: number
  rating: number
  reviewCount: number
  requirements?: string[]
  objectives?: string[]
  targetAudience?: string[]
  tags?: string[]
  isFeatured: boolean
  isFree: boolean
  publishedAt?: string
  createdAt: string
  updatedAt: string
}

export interface Chapter {
  id: string
  courseId: string
  title: string
  description?: string
  order: number
  duration: number
  lessons?: Lesson[]
}

export interface Lesson {
  id: string
  chapterId: string
  title: string
  description?: string
  type: LessonType
  content?: string
  videoUrl?: string
  videoDuration?: number
  order: number
  duration: number
  isFreePreview: boolean
  attachments?: Attachment[]
}

export interface Attachment {
  id: string
  lessonId: string
  name: string
  url: string
  type: string
  size: number
}

export interface Enrollment {
  id: string
  userId: string
  courseId: string
  course?: Course
  status: EnrollmentStatus
  progress: number
  completedLessons: string[]
  lastAccessedAt?: string
  completedAt?: string
  enrolledAt: string
}

export interface CourseProgress {
  lessonId: string
  completed: boolean
  watchTime?: number
  quizScore?: number
  completedAt?: string
}

export interface CourseFilters {
  subjectId?: string
  level?: CourseLevel
  search?: string
  isFree?: boolean
  minRating?: number
  sortBy?: 'popular' | 'newest' | 'rating' | 'price'
  page?: number
  limit?: number
}

export interface CourseReview {
  id: string
  userId: string
  user?: {
    id: string
    firstName: string
    lastName: string
    avatarUrl?: string
  }
  courseId: string
  rating: number
  comment?: string
  createdAt: string
  updatedAt: string
}
