export type UserRole =
  | 'student'
  | 'parent'
  | 'instructor'
  | 'school_admin'
  | 'content_manager'
  | 'admin'
  | 'super_admin'

export type SubscriptionTier = 'free' | 'basic' | 'premium' | 'school'

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: UserRole
  avatarUrl?: string
  phone?: string
  dateOfBirth?: string
  grade?: string
  school?: string
  parentEmail?: string
  subscriptionTier: SubscriptionTier
  isEmailVerified: boolean
  isActive: boolean
  lastLoginAt?: string
  createdAt: string
  updatedAt: string
}

export interface UserProfile {
  user: User
  stats?: {
    coursesEnrolled: number
    coursesCompleted: number
    totalLearningTime: number
    streakDays: number
    badges: number
  }
}

export interface LoginCredentials {
  email: string
  password: string
  rememberMe?: boolean
}

export interface RegisterData {
  email: string
  password: string
  firstName: string
  lastName: string
  role?: UserRole
  phone?: string
  dateOfBirth?: string
  grade?: string
  school?: string
  parentEmail?: string
}

export interface AuthResponse {
  accessToken: string
  refreshToken: string
  user: User
}

export interface UpdateProfileData {
  firstName?: string
  lastName?: string
  phone?: string
  dateOfBirth?: string
  grade?: string
  school?: string
}

export interface PasswordChangeData {
  currentPassword: string
  newPassword: string
}
