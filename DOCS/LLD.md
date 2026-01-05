# EduBF - Low-Level Design Document

**Version:** 1.0
**Date:** January 5, 2026
**Status:** Draft
**Reference:** HLD.md v1.0, PRD_LEAN.md v1.0

---

## Table of Contents
1. [Frontend Implementation](#1-frontend-implementation)
2. [Backend Implementation](#2-backend-implementation)
3. [Database Implementation](#3-database-implementation)
4. [API Contracts](#4-api-contracts)
5. [Offline Implementation](#5-offline-implementation)
6. [Payment Implementation](#6-payment-implementation)
7. [Sequence Diagrams](#7-sequence-diagrams)
8. [Error Handling](#8-error-handling)
9. [Configuration](#9-configuration)
10. [Testing Strategy](#10-testing-strategy)

---

## 1. Frontend Implementation

### 1.1 TypeScript Interfaces

#### User Types (`src/types/user.types.ts`)
```typescript
export type UserRole = 'student' | 'teacher' | 'admin' | 'super_admin';

export interface User {
  id: string;
  email: string | null;
  phone: string | null;
  firstName: string;
  lastName: string;
  role: UserRole;
  xpPoints: number;
  level: number;
  streakDays: number;
  isActive: boolean;
  createdBy: string | null;
  createdAt: string;
  updatedAt: string;
}

// Role hierarchy for permission checks
export const ROLE_HIERARCHY: Record<UserRole, number> = {
  student: 1,
  teacher: 2,
  admin: 3,
  super_admin: 4
};

export function hasPermission(userRole: UserRole, requiredRole: UserRole): boolean {
  return ROLE_HIERARCHY[userRole] >= ROLE_HIERARCHY[requiredRole];
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginRequest {
  identifier: string; // email or phone
  password: string;
}

export interface RegisterRequest {
  email?: string;
  phone?: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface AuthResponse {
  user: User;
  tokens: AuthTokens;
}
```

#### Content Types (`src/types/content.types.ts`)
```typescript
export interface Subject {
  id: string;
  name: string;
  nameFr: string;
  description: string;
  iconUrl: string;
  examType: 'BEPC' | 'BAC' | 'BOTH';
  orderIndex: number;
  courseCount: number;
}

export type CourseStatus = 'draft' | 'pending' | 'approved' | 'rejected' | 'archived';

export interface Course {
  id: string;
  subjectId: string;
  teacherId: string;
  teacherName: string;
  title: string;
  titleFr: string;
  description: string;
  thumbnailUrl: string;
  examType: 'BEPC' | 'BAC' | 'BOTH';
  status: CourseStatus;
  approvedBy: string | null;
  approvedAt: string | null;
  rejectionReason: string | null;
  isFeatured: boolean;
  chapterCount: number;
  lessonCount: number;
  totalDuration: number; // total video duration in seconds
  enrollmentCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Enrollment {
  id: string;
  userId: string;
  courseId: string;
  course: Course;
  enrolledAt: string;
  completedAt: string | null;
  progressPercentage: number;
  lastAccessedAt: string | null;
}

export interface Chapter {
  id: string;
  courseId: string;
  name: string;
  nameFr: string;
  description: string;
  orderIndex: number;
  lessonCount: number;
  progress?: number; // 0-100
}

export interface Lesson {
  id: string;
  chapterId: string;
  title: string;
  titleFr: string;
  videoUrl: string | null;
  videoDuration: number; // seconds
  thumbnailUrl: string;
  contentText: string;
  orderIndex: number;
  isPremium: boolean;
  isCompleted?: boolean;
  videoPosition?: number;
}

export interface LessonDownload {
  lessonId: string;
  videoBlob: Blob | null;
  contentText: string;
  downloadedAt: number;
  expiresAt: number; // 7 days from download
}
```

#### Quiz Types (`src/types/quiz.types.ts`)
```typescript
export interface Quiz {
  id: string;
  lessonId: string | null;
  subjectId: string;
  title: string;
  isMockExam: boolean;
  examType: 'BEPC' | 'BAC' | null;
  timeLimit: number | null; // minutes
  passScore: number; // percentage
  questionCount: number;
}

export interface Question {
  id: string;
  quizId: string;
  text: string;
  orderIndex: number;
  answers: Answer[];
}

export interface Answer {
  id: string;
  questionId: string;
  text: string;
  orderIndex: number;
  isCorrect?: boolean; // only in results
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  userId: string;
  score: number;
  totalQuestions: number;
  passed: boolean;
  answers: Record<string, string>; // questionId -> answerId
  startedAt: string;
  completedAt: string | null;
}

export interface QuizResult {
  attemptId: string;
  score: number;
  totalQuestions: number;
  passed: boolean;
  percentage: number;
  results: QuestionResult[];
}

export interface QuestionResult {
  questionId: string;
  selectedAnswerId: string;
  correctAnswerId: string;
  isCorrect: boolean;
  explanation: string;
}
```

#### Progress Types (`src/types/progress.types.ts`)
```typescript
export interface UserProgress {
  userId: string;
  subjects: SubjectProgress[];
  overallPercentage: number;
  totalXp: number;
  level: number;
  streak: number;
}

export interface SubjectProgress {
  subjectId: string;
  subjectName: string;
  percentage: number;
  chaptersCompleted: number;
  totalChapters: number;
  lessonsCompleted: number;
  totalLessons: number;
  averageQuizScore: number;
}

export interface ExamReadiness {
  overallScore: number; // 0-100
  examType: 'BEPC' | 'BAC';
  daysUntilExam: number;
  subjectScores: SubjectScore[];
  weakAreas: WeakArea[];
  recommendations: string[];
}

export interface WeakArea {
  chapterId: string;
  chapterName: string;
  subjectName: string;
  averageScore: number;
  attemptCount: number;
}

export interface SubjectScore {
  subjectId: string;
  subjectName: string;
  score: number;
  trend: 'up' | 'down' | 'stable';
}
```

### 1.2 Pinia Store Implementations

#### Auth Store (`src/stores/auth.ts`)
```typescript
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { User, AuthTokens, LoginRequest, RegisterRequest } from '@/types/user.types';
import { authService } from '@/services/auth.service';
import { storage } from '@/utils/storage';

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref<User | null>(null);
  const tokens = ref<AuthTokens | null>(null);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  // Getters
  const isAuthenticated = computed(() => !!tokens.value?.accessToken);
  const isSuperAdmin = computed(() => user.value?.role === 'super_admin');
  const isAdmin = computed(() => ['admin', 'super_admin'].includes(user.value?.role || ''));
  const isTeacher = computed(() => ['teacher', 'admin', 'super_admin'].includes(user.value?.role || ''));
  const isStudent = computed(() => user.value?.role === 'student');
  const isPremium = computed(() => {
    // Teachers, Admins, and Super Admins have premium access
    if (isTeacher.value) return true;
    // Check subscription status from subscription store
    return true; // Placeholder
  });

  // Permission check helper
  const canAccess = (requiredRole: UserRole) => {
    if (!user.value) return false;
    return hasPermission(user.value.role, requiredRole);
  };

  // Actions
  async function login(credentials: LoginRequest): Promise<boolean> {
    isLoading.value = true;
    error.value = null;
    try {
      const response = await authService.login(credentials);
      user.value = response.user;
      tokens.value = response.tokens;
      storage.setTokens(response.tokens);
      return true;
    } catch (e: any) {
      error.value = e.message || 'Login failed';
      return false;
    } finally {
      isLoading.value = false;
    }
  }

  async function register(data: RegisterRequest): Promise<boolean> {
    isLoading.value = true;
    error.value = null;
    try {
      const response = await authService.register(data);
      user.value = response.user;
      tokens.value = response.tokens;
      storage.setTokens(response.tokens);
      return true;
    } catch (e: any) {
      error.value = e.message || 'Registration failed';
      return false;
    } finally {
      isLoading.value = false;
    }
  }

  async function logout(): Promise<void> {
    try {
      await authService.logout();
    } finally {
      user.value = null;
      tokens.value = null;
      storage.clearTokens();
    }
  }

  async function refreshToken(): Promise<boolean> {
    if (!tokens.value?.refreshToken) return false;
    try {
      const newTokens = await authService.refresh(tokens.value.refreshToken);
      tokens.value = newTokens;
      storage.setTokens(newTokens);
      return true;
    } catch {
      await logout();
      return false;
    }
  }

  function initialize(): void {
    const savedTokens = storage.getTokens();
    if (savedTokens) {
      tokens.value = savedTokens;
      // Fetch user profile
      authService.getProfile().then(u => user.value = u).catch(() => logout());
    }
  }

  return {
    user, tokens, isLoading, error,
    isAuthenticated, isSuperAdmin, isAdmin, isTeacher, isStudent, isPremium,
    canAccess, login, register, logout, refreshToken, initialize
  };
});
```

#### Content Store (`src/stores/content.ts`)
```typescript
import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { Subject, Chapter, Lesson } from '@/types/content.types';
import { contentService } from '@/services/content.service';
import { db } from '@/utils/indexeddb';

export const useContentStore = defineStore('content', () => {
  // State
  const subjects = ref<Subject[]>([]);
  const chapters = ref<Chapter[]>([]);
  const lessons = ref<Lesson[]>([]);
  const currentSubject = ref<Subject | null>(null);
  const currentChapter = ref<Chapter | null>(null);
  const currentLesson = ref<Lesson | null>(null);
  const isLoading = ref(false);

  // Actions
  async function fetchSubjects(): Promise<void> {
    isLoading.value = true;
    try {
      // Try network first
      const data = await contentService.getSubjects();
      subjects.value = data;
      // Cache in IndexedDB
      await db.subjects.bulkPut(data);
    } catch {
      // Fallback to cache
      subjects.value = await db.subjects.toArray();
    } finally {
      isLoading.value = false;
    }
  }

  async function fetchChapters(subjectId: string): Promise<void> {
    isLoading.value = true;
    currentSubject.value = subjects.value.find(s => s.id === subjectId) || null;
    try {
      const data = await contentService.getChapters(subjectId);
      chapters.value = data;
      await db.chapters.bulkPut(data);
    } catch {
      chapters.value = await db.chapters.where('subjectId').equals(subjectId).toArray();
    } finally {
      isLoading.value = false;
    }
  }

  async function fetchLessons(chapterId: string): Promise<void> {
    isLoading.value = true;
    currentChapter.value = chapters.value.find(c => c.id === chapterId) || null;
    try {
      const data = await contentService.getLessons(chapterId);
      lessons.value = data;
      await db.lessons.bulkPut(data);
    } catch {
      lessons.value = await db.lessons.where('chapterId').equals(chapterId).toArray();
    } finally {
      isLoading.value = false;
    }
  }

  async function fetchLesson(lessonId: string): Promise<void> {
    isLoading.value = true;
    try {
      const data = await contentService.getLesson(lessonId);
      currentLesson.value = data;
      await db.lessons.put(data);
    } catch {
      currentLesson.value = await db.lessons.get(lessonId) || null;
    } finally {
      isLoading.value = false;
    }
  }

  async function updateVideoProgress(lessonId: string, position: number): Promise<void> {
    // Update local state immediately
    if (currentLesson.value?.id === lessonId) {
      currentLesson.value.videoPosition = position;
    }
    // Sync to server (debounced in service)
    await contentService.updateProgress(lessonId, { videoPosition: position });
  }

  return {
    subjects, chapters, lessons, currentSubject, currentChapter, currentLesson, isLoading,
    fetchSubjects, fetchChapters, fetchLessons, fetchLesson, updateVideoProgress
  };
});
```

#### Quiz Store (`src/stores/quiz.ts`)
```typescript
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Quiz, Question, QuizAttempt, QuizResult } from '@/types/quiz.types';
import { quizService } from '@/services/quiz.service';
import { useOfflineStore } from './offline';

export const useQuizStore = defineStore('quiz', () => {
  // State
  const quizzes = ref<Quiz[]>([]);
  const currentQuiz = ref<Quiz | null>(null);
  const questions = ref<Question[]>([]);
  const currentQuestionIndex = ref(0);
  const answers = ref<Record<string, string>>({});
  const attemptId = ref<string | null>(null);
  const startTime = ref<number | null>(null);
  const result = ref<QuizResult | null>(null);
  const isLoading = ref(false);
  const isSubmitting = ref(false);

  // Getters
  const currentQuestion = computed(() => questions.value[currentQuestionIndex.value] || null);
  const progress = computed(() => ({
    current: currentQuestionIndex.value + 1,
    total: questions.value.length,
    percentage: Math.round(((currentQuestionIndex.value + 1) / questions.value.length) * 100)
  }));
  const answeredCount = computed(() => Object.keys(answers.value).length);
  const remainingTime = computed(() => {
    if (!currentQuiz.value?.timeLimit || !startTime.value) return null;
    const elapsed = (Date.now() - startTime.value) / 1000 / 60;
    return Math.max(0, currentQuiz.value.timeLimit - elapsed);
  });

  // Actions
  async function fetchQuizzes(filters?: { lessonId?: string; isExam?: boolean }): Promise<void> {
    isLoading.value = true;
    try {
      quizzes.value = await quizService.getQuizzes(filters);
    } finally {
      isLoading.value = false;
    }
  }

  async function startQuiz(quizId: string): Promise<boolean> {
    isLoading.value = true;
    try {
      const data = await quizService.startQuiz(quizId);
      currentQuiz.value = quizzes.value.find(q => q.id === quizId) || null;
      questions.value = data.questions;
      attemptId.value = data.attemptId;
      startTime.value = Date.now();
      currentQuestionIndex.value = 0;
      answers.value = {};
      result.value = null;
      return true;
    } catch {
      return false;
    } finally {
      isLoading.value = false;
    }
  }

  function answerQuestion(questionId: string, answerId: string): void {
    answers.value[questionId] = answerId;
  }

  function nextQuestion(): void {
    if (currentQuestionIndex.value < questions.value.length - 1) {
      currentQuestionIndex.value++;
    }
  }

  function previousQuestion(): void {
    if (currentQuestionIndex.value > 0) {
      currentQuestionIndex.value--;
    }
  }

  function goToQuestion(index: number): void {
    if (index >= 0 && index < questions.value.length) {
      currentQuestionIndex.value = index;
    }
  }

  async function submitQuiz(): Promise<QuizResult | null> {
    if (!attemptId.value || !currentQuiz.value) return null;

    isSubmitting.value = true;
    const offlineStore = useOfflineStore();

    try {
      const submitData = {
        attemptId: attemptId.value,
        answers: answers.value
      };

      if (offlineStore.isOnline) {
        result.value = await quizService.submitQuiz(currentQuiz.value.id, submitData);
      } else {
        // Queue for sync
        await offlineStore.queueAction({
          type: 'SUBMIT_QUIZ',
          endpoint: `/api/v1/quizzes/${currentQuiz.value.id}/submit`,
          method: 'POST',
          payload: submitData
        });
        // Calculate local result (without explanations)
        result.value = calculateLocalResult();
      }
      return result.value;
    } finally {
      isSubmitting.value = false;
    }
  }

  function calculateLocalResult(): QuizResult {
    // Simplified local scoring when offline
    return {
      attemptId: attemptId.value!,
      score: 0, // Will be updated when synced
      totalQuestions: questions.value.length,
      passed: false,
      percentage: 0,
      results: []
    };
  }

  function resetQuiz(): void {
    currentQuiz.value = null;
    questions.value = [];
    currentQuestionIndex.value = 0;
    answers.value = {};
    attemptId.value = null;
    startTime.value = null;
    result.value = null;
  }

  return {
    quizzes, currentQuiz, questions, currentQuestionIndex, answers, result, isLoading, isSubmitting,
    currentQuestion, progress, answeredCount, remainingTime,
    fetchQuizzes, startQuiz, answerQuestion, nextQuestion, previousQuestion, goToQuestion, submitQuiz, resetQuiz
  };
});
```

#### Offline Store (`src/stores/offline.ts`)
```typescript
import { defineStore } from 'pinia';
import { ref, onMounted, onUnmounted } from 'vue';
import { db } from '@/utils/indexeddb';
import { syncService } from '@/services/sync.service';

export interface SyncAction {
  id?: number;
  type: 'UPDATE_PROGRESS' | 'SUBMIT_QUIZ' | 'POST_QUESTION';
  endpoint: string;
  method: 'POST' | 'PUT' | 'PATCH';
  payload: any;
  retryCount: number;
  createdAt: number;
  status: 'pending' | 'processing' | 'failed';
}

export interface DownloadJob {
  lessonId: string;
  status: 'queued' | 'downloading' | 'completed' | 'failed';
  progress: number;
  totalSize: number;
  downloadedSize: number;
}

export const useOfflineStore = defineStore('offline', () => {
  // State
  const isOnline = ref(navigator.onLine);
  const syncQueue = ref<SyncAction[]>([]);
  const downloadedLessons = ref<string[]>([]);
  const downloadJobs = ref<Map<string, DownloadJob>>(new Map());
  const lastSyncTimestamp = ref(0);
  const isSyncing = ref(false);

  // Online/offline listeners
  function handleOnline() {
    isOnline.value = true;
    processQueue();
  }

  function handleOffline() {
    isOnline.value = false;
  }

  onMounted(() => {
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    loadQueueFromDb();
    loadDownloadedLessons();
  });

  onUnmounted(() => {
    window.removeEventListener('online', handleOnline);
    window.removeEventListener('offline', handleOffline);
  });

  // Actions
  async function loadQueueFromDb(): Promise<void> {
    syncQueue.value = await db.syncQueue.where('status').notEqual('completed').toArray();
  }

  async function loadDownloadedLessons(): Promise<void> {
    const lessons = await db.lessonContent.toArray();
    downloadedLessons.value = lessons.map(l => l.lessonId);
  }

  async function queueAction(action: Omit<SyncAction, 'id' | 'retryCount' | 'createdAt' | 'status'>): Promise<void> {
    const newAction: SyncAction = {
      ...action,
      retryCount: 0,
      createdAt: Date.now(),
      status: 'pending'
    };
    const id = await db.syncQueue.add(newAction);
    syncQueue.value.push({ ...newAction, id });

    if (isOnline.value) {
      processQueue();
    }
  }

  async function processQueue(): Promise<void> {
    if (isSyncing.value || !isOnline.value) return;

    isSyncing.value = true;
    const pendingActions = syncQueue.value.filter(a => a.status === 'pending');

    for (const action of pendingActions) {
      try {
        action.status = 'processing';
        await db.syncQueue.update(action.id!, { status: 'processing' });

        await syncService.executeAction(action);

        // Remove from queue on success
        await db.syncQueue.delete(action.id!);
        syncQueue.value = syncQueue.value.filter(a => a.id !== action.id);
      } catch (error) {
        action.retryCount++;
        if (action.retryCount >= 3) {
          action.status = 'failed';
        } else {
          action.status = 'pending';
        }
        await db.syncQueue.update(action.id!, {
          status: action.status,
          retryCount: action.retryCount
        });
      }
    }

    lastSyncTimestamp.value = Date.now();
    isSyncing.value = false;
  }

  async function downloadLesson(lessonId: string): Promise<void> {
    if (downloadedLessons.value.includes(lessonId)) return;

    const job: DownloadJob = {
      lessonId,
      status: 'queued',
      progress: 0,
      totalSize: 0,
      downloadedSize: 0
    };
    downloadJobs.value.set(lessonId, job);

    try {
      job.status = 'downloading';

      // Get download URL
      const { videoUrl, contentText, totalSize } = await syncService.getLessonDownload(lessonId);
      job.totalSize = totalSize;

      // Download video with progress tracking
      const videoBlob = await syncService.downloadWithProgress(
        videoUrl,
        (progress) => {
          job.progress = progress;
          job.downloadedSize = Math.round((progress / 100) * totalSize);
        }
      );

      // Store in IndexedDB
      await db.lessonContent.put({
        lessonId,
        videoBlob,
        contentText,
        downloadedAt: Date.now(),
        expiresAt: Date.now() + (7 * 24 * 60 * 60 * 1000) // 7 days
      });

      job.status = 'completed';
      job.progress = 100;
      downloadedLessons.value.push(lessonId);
    } catch {
      job.status = 'failed';
    }
  }

  async function removeDownload(lessonId: string): Promise<void> {
    await db.lessonContent.delete(lessonId);
    downloadedLessons.value = downloadedLessons.value.filter(id => id !== lessonId);
    downloadJobs.value.delete(lessonId);
  }

  async function clearExpiredDownloads(): Promise<void> {
    const now = Date.now();
    const expired = await db.lessonContent.where('expiresAt').below(now).toArray();
    for (const item of expired) {
      await removeDownload(item.lessonId);
    }
  }

  function isLessonDownloaded(lessonId: string): boolean {
    return downloadedLessons.value.includes(lessonId);
  }

  function getDownloadProgress(lessonId: string): number {
    return downloadJobs.value.get(lessonId)?.progress || 0;
  }

  return {
    isOnline, syncQueue, downloadedLessons, lastSyncTimestamp, isSyncing,
    queueAction, processQueue, downloadLesson, removeDownload, clearExpiredDownloads,
    isLessonDownloaded, getDownloadProgress
  };
});
```

### 1.3 Vue Components

#### VideoPlayer Component (`src/components/lesson/VideoPlayer.vue`)
```vue
<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue';
import { useOfflineStore } from '@/stores/offline';
import { db } from '@/utils/indexeddb';

interface Props {
  lessonId: string;
  videoUrl: string;
  initialPosition?: number;
  autoPlay?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  initialPosition: 0,
  autoPlay: false
});

const emit = defineEmits<{
  (e: 'progress', position: number): void;
  (e: 'complete'): void;
  (e: 'error', error: Error): void;
}>();

const videoRef = ref<HTMLVideoElement | null>(null);
const isLoading = ref(true);
const isPlaying = ref(false);
const currentTime = ref(0);
const duration = ref(0);
const buffered = ref(0);
const error = ref<string | null>(null);
const videoSrc = ref<string>('');

const offlineStore = useOfflineStore();

// Progress update interval
let progressInterval: number | null = null;

onMounted(async () => {
  await loadVideo();
  setupProgressTracking();
});

onUnmounted(() => {
  if (progressInterval) clearInterval(progressInterval);
  // Revoke blob URL if used
  if (videoSrc.value.startsWith('blob:')) {
    URL.revokeObjectURL(videoSrc.value);
  }
});

async function loadVideo() {
  isLoading.value = true;
  error.value = null;

  try {
    // Check for offline version first
    if (offlineStore.isLessonDownloaded(props.lessonId)) {
      const cached = await db.lessonContent.get(props.lessonId);
      if (cached?.videoBlob) {
        videoSrc.value = URL.createObjectURL(cached.videoBlob);
        return;
      }
    }
    // Use online URL
    videoSrc.value = props.videoUrl;
  } catch (e) {
    error.value = 'Failed to load video';
    emit('error', e as Error);
  } finally {
    isLoading.value = false;
  }
}

function setupProgressTracking() {
  // Save progress every 5 seconds while playing
  progressInterval = window.setInterval(() => {
    if (isPlaying.value && videoRef.value) {
      emit('progress', Math.floor(videoRef.value.currentTime));
    }
  }, 5000);
}

function onLoadedMetadata() {
  if (!videoRef.value) return;
  duration.value = videoRef.value.duration;

  // Seek to saved position
  if (props.initialPosition > 0) {
    videoRef.value.currentTime = props.initialPosition;
  }

  isLoading.value = false;
}

function onTimeUpdate() {
  if (!videoRef.value) return;
  currentTime.value = videoRef.value.currentTime;
}

function onProgress() {
  if (!videoRef.value || !videoRef.value.buffered.length) return;
  buffered.value = videoRef.value.buffered.end(videoRef.value.buffered.length - 1);
}

function onPlay() {
  isPlaying.value = true;
}

function onPause() {
  isPlaying.value = false;
  emit('progress', Math.floor(currentTime.value));
}

function onEnded() {
  isPlaying.value = false;
  emit('complete');
}

function onError() {
  error.value = 'Video playback error';
  emit('error', new Error('Video playback error'));
}

function togglePlay() {
  if (!videoRef.value) return;
  if (isPlaying.value) {
    videoRef.value.pause();
  } else {
    videoRef.value.play();
  }
}

function seek(time: number) {
  if (!videoRef.value) return;
  videoRef.value.currentTime = time;
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

defineExpose({ seek, togglePlay });
</script>

<template>
  <div class="video-player relative bg-black rounded-lg overflow-hidden">
    <!-- Loading State -->
    <div v-if="isLoading" class="absolute inset-0 flex items-center justify-center">
      <div class="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full" />
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="absolute inset-0 flex flex-col items-center justify-center text-white">
      <span class="text-red-400 mb-2">{{ error }}</span>
      <button @click="loadVideo" class="px-4 py-2 bg-blue-600 rounded-lg">
        Retry
      </button>
    </div>

    <!-- Video Element -->
    <video
      ref="videoRef"
      :src="videoSrc"
      class="w-full h-full"
      :autoplay="autoPlay"
      playsinline
      @loadedmetadata="onLoadedMetadata"
      @timeupdate="onTimeUpdate"
      @progress="onProgress"
      @play="onPlay"
      @pause="onPause"
      @ended="onEnded"
      @error="onError"
    />

    <!-- Controls Overlay -->
    <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
      <!-- Progress Bar -->
      <div class="relative h-1 bg-gray-600 rounded-full mb-3 cursor-pointer"
           @click="(e) => seek((e.offsetX / (e.target as HTMLElement).offsetWidth) * duration)">
        <div class="absolute h-full bg-gray-400 rounded-full" :style="{ width: `${(buffered / duration) * 100}%` }" />
        <div class="absolute h-full bg-blue-500 rounded-full" :style="{ width: `${(currentTime / duration) * 100}%` }" />
      </div>

      <!-- Control Buttons -->
      <div class="flex items-center justify-between text-white">
        <div class="flex items-center gap-4">
          <button @click="togglePlay" class="p-2">
            <svg v-if="isPlaying" class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
            </svg>
            <svg v-else class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </button>
          <span class="text-sm">{{ formatTime(currentTime) }} / {{ formatTime(duration) }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
```

#### QuestionCard Component (`src/components/quiz/QuestionCard.vue`)
```vue
<script setup lang="ts">
import { computed } from 'vue';
import type { Question } from '@/types/quiz.types';

interface Props {
  question: Question;
  selectedAnswerId: string | null;
  showResult?: boolean;
  correctAnswerId?: string;
}

const props = withDefaults(defineProps<Props>(), {
  showResult: false
});

const emit = defineEmits<{
  (e: 'select', answerId: string): void;
}>();

function getAnswerClass(answerId: string): string {
  const base = 'p-4 rounded-lg border-2 transition-all cursor-pointer';

  if (props.showResult) {
    if (answerId === props.correctAnswerId) {
      return `${base} border-green-500 bg-green-50`;
    }
    if (answerId === props.selectedAnswerId && answerId !== props.correctAnswerId) {
      return `${base} border-red-500 bg-red-50`;
    }
    return `${base} border-gray-200 bg-white opacity-50`;
  }

  if (answerId === props.selectedAnswerId) {
    return `${base} border-blue-500 bg-blue-50`;
  }

  return `${base} border-gray-200 bg-white hover:border-blue-300`;
}
</script>

<template>
  <div class="question-card">
    <p class="text-lg font-medium mb-6">{{ question.text }}</p>

    <div class="space-y-3">
      <button
        v-for="answer in question.answers"
        :key="answer.id"
        :class="getAnswerClass(answer.id)"
        :disabled="showResult"
        @click="emit('select', answer.id)"
      >
        <div class="flex items-center gap-3">
          <span class="w-8 h-8 rounded-full border-2 flex items-center justify-center font-medium"
                :class="selectedAnswerId === answer.id ? 'border-blue-500 bg-blue-500 text-white' : 'border-gray-300'">
            {{ ['A', 'B', 'C', 'D'][answer.orderIndex] }}
          </span>
          <span class="flex-1 text-left">{{ answer.text }}</span>

          <!-- Result icons -->
          <svg v-if="showResult && answer.id === correctAnswerId"
               class="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
          </svg>
          <svg v-if="showResult && answer.id === selectedAnswerId && answer.id !== correctAnswerId"
               class="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"/>
          </svg>
        </div>
      </button>
    </div>
  </div>
</template>
```

---

## 2. Backend Implementation

### 2.1 Project Structure (NestJS)

```
backend/
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   ├── common/
│   │   ├── decorators/
│   │   │   ├── current-user.decorator.ts
│   │   │   └── roles.decorator.ts
│   │   ├── filters/
│   │   │   └── http-exception.filter.ts
│   │   ├── guards/
│   │   │   ├── jwt-auth.guard.ts
│   │   │   └── roles.guard.ts
│   │   ├── interceptors/
│   │   │   └── transform.interceptor.ts
│   │   └── pipes/
│   │       └── validation.pipe.ts
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.module.ts
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── strategies/
│   │   │   │   └── jwt.strategy.ts
│   │   │   └── dto/
│   │   │       ├── login.dto.ts
│   │   │       └── register.dto.ts
│   │   ├── users/
│   │   │   ├── users.module.ts
│   │   │   ├── users.controller.ts
│   │   │   ├── users.service.ts
│   │   │   └── entities/
│   │   │       └── user.entity.ts
│   │   ├── content/
│   │   │   ├── content.module.ts
│   │   │   ├── controllers/
│   │   │   │   ├── subjects.controller.ts
│   │   │   │   ├── chapters.controller.ts
│   │   │   │   └── lessons.controller.ts
│   │   │   ├── services/
│   │   │   │   ├── subjects.service.ts
│   │   │   │   ├── chapters.service.ts
│   │   │   │   └── lessons.service.ts
│   │   │   └── entities/
│   │   │       ├── subject.entity.ts
│   │   │       ├── chapter.entity.ts
│   │   │       └── lesson.entity.ts
│   │   ├── quiz/
│   │   │   ├── quiz.module.ts
│   │   │   ├── controllers/
│   │   │   │   ├── quizzes.controller.ts
│   │   │   │   └── exams.controller.ts
│   │   │   ├── services/
│   │   │   │   ├── quizzes.service.ts
│   │   │   │   └── scoring.service.ts
│   │   │   └── entities/
│   │   │       ├── quiz.entity.ts
│   │   │       ├── question.entity.ts
│   │   │       ├── answer.entity.ts
│   │   │       └── quiz-attempt.entity.ts
│   │   ├── progress/
│   │   │   ├── progress.module.ts
│   │   │   ├── progress.controller.ts
│   │   │   ├── progress.service.ts
│   │   │   └── entities/
│   │   │       └── user-progress.entity.ts
│   │   └── payments/
│   │       ├── payments.module.ts
│   │       ├── payments.controller.ts
│   │       ├── services/
│   │       │   ├── subscriptions.service.ts
│   │       │   ├── orange-money.service.ts
│   │       │   └── moov-money.service.ts
│   │       └── entities/
│   │           └── subscription.entity.ts
│   └── config/
│       ├── database.config.ts
│       ├── jwt.config.ts
│       └── redis.config.ts
├── test/
├── prisma/
│   └── schema.prisma
├── Dockerfile
├── docker-compose.yml
├── package.json
└── tsconfig.json
```

### 2.2 Entity Definitions (TypeORM)

#### User Entity (`modules/users/entities/user.entity.ts`)
```typescript
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { UserProgress } from '../../progress/entities/user-progress.entity';
import { Subscription } from '../../payments/entities/subscription.entity';
import { QuizAttempt } from '../../quiz/entities/quiz-attempt.entity';

export enum UserRole {
  STUDENT = 'student',
  TEACHER = 'teacher',
  ADMIN = 'admin',
  SUPER_ADMIN = 'super_admin'
}

// Role hierarchy for permission checks
export const ROLE_HIERARCHY: Record<UserRole, number> = {
  [UserRole.STUDENT]: 1,
  [UserRole.TEACHER]: 2,
  [UserRole.ADMIN]: 3,
  [UserRole.SUPER_ADMIN]: 4
};

export function hasRole(userRole: UserRole, requiredRole: UserRole): boolean {
  return ROLE_HIERARCHY[userRole] >= ROLE_HIERARCHY[requiredRole];
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true, nullable: true })
  email: string;

  @Column({ unique: true, nullable: true })
  phone: string;

  @Column()
  passwordHash: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ type: 'enum', enum: UserRole, default: UserRole.STUDENT })
  role: UserRole;

  @Column({ default: 0 })
  xpPoints: number;

  @Column({ default: 1 })
  level: number;

  @Column({ default: 0 })
  streakDays: number;

  @Column({ type: 'date', nullable: true })
  lastActivityDate: Date;

  @Column({ nullable: true })
  fcmToken: string;

  @Column({ default: true })
  isActive: boolean;

  @Column({ nullable: true })
  createdById: string;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'createdById' })
  createdBy: User;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => UserProgress, progress => progress.user)
  progress: UserProgress[];

  @OneToMany(() => Subscription, sub => sub.user)
  subscriptions: Subscription[];

  @OneToMany(() => QuizAttempt, attempt => attempt.user)
  quizAttempts: QuizAttempt[];
}
```

#### Quiz Entity (`modules/quiz/entities/quiz.entity.ts`)
```typescript
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { Subject } from '../../content/entities/subject.entity';
import { Lesson } from '../../content/entities/lesson.entity';
import { Question } from './question.entity';
import { QuizAttempt } from './quiz-attempt.entity';

export enum ExamType {
  BEPC = 'BEPC',
  BAC = 'BAC'
}

@Entity('quizzes')
export class Quiz {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ nullable: true })
  lessonId: string;

  @ManyToOne(() => Lesson, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'lessonId' })
  lesson: Lesson;

  @Column()
  subjectId: string;

  @ManyToOne(() => Subject, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'subjectId' })
  subject: Subject;

  @Column()
  title: string;

  @Column({ default: false })
  isMockExam: boolean;

  @Column({ type: 'enum', enum: ExamType, nullable: true })
  examType: ExamType;

  @Column({ nullable: true })
  timeLimit: number; // minutes

  @Column({ default: 60 })
  passScore: number;

  @Column()
  questionCount: number;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @OneToMany(() => Question, question => question.quiz)
  questions: Question[];

  @OneToMany(() => QuizAttempt, attempt => attempt.quiz)
  attempts: QuizAttempt[];
}
```

### 2.3 Service Implementations

#### Auth Service (`modules/auth/auth.service.ts`)
```typescript
import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../users/entities/user.entity';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  async register(dto: RegisterDto) {
    // Check if user exists
    const existing = await this.usersRepository.findOne({
      where: [
        { email: dto.email },
        { phone: dto.phone }
      ]
    });

    if (existing) {
      throw new ConflictException('User with this email or phone already exists');
    }

    // Hash password
    const passwordHash = await bcrypt.hash(dto.password, 12);

    // Create user
    const user = this.usersRepository.create({
      email: dto.email,
      phone: dto.phone,
      passwordHash,
      firstName: dto.firstName,
      lastName: dto.lastName,
    });

    await this.usersRepository.save(user);

    // Generate tokens
    const tokens = this.generateTokens(user);

    return {
      user: this.sanitizeUser(user),
      tokens,
    };
  }

  async login(dto: LoginDto) {
    const user = await this.usersRepository.findOne({
      where: [
        { email: dto.identifier },
        { phone: dto.identifier }
      ]
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(dto.password, user.passwordHash);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Update last activity
    user.lastActivityDate = new Date();
    await this.usersRepository.save(user);

    const tokens = this.generateTokens(user);

    return {
      user: this.sanitizeUser(user),
      tokens,
    };
  }

  async refresh(refreshToken: string) {
    try {
      const payload = this.jwtService.verify(refreshToken, {
        secret: this.configService.get('JWT_REFRESH_SECRET'),
      });

      if (payload.type !== 'refresh') {
        throw new UnauthorizedException('Invalid token type');
      }

      const user = await this.usersRepository.findOne({ where: { id: payload.sub } });

      if (!user) {
        throw new UnauthorizedException('User not found');
      }

      return this.generateTokens(user);
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  private generateTokens(user: User) {
    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    const accessToken = this.jwtService.sign(payload, {
      secret: this.configService.get('JWT_ACCESS_SECRET'),
      expiresIn: '15m',
    });

    const refreshToken = this.jwtService.sign(
      { ...payload, type: 'refresh' },
      {
        secret: this.configService.get('JWT_REFRESH_SECRET'),
        expiresIn: '7d',
      },
    );

    return { accessToken, refreshToken };
  }

  private sanitizeUser(user: User) {
    const { passwordHash, ...result } = user;
    return result;
  }
}
```

#### Quiz Service (`modules/quiz/services/quizzes.service.ts`)
```typescript
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Quiz } from '../entities/quiz.entity';
import { Question } from '../entities/question.entity';
import { QuizAttempt } from '../entities/quiz-attempt.entity';
import { ScoringService } from './scoring.service';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class QuizzesService {
  constructor(
    @InjectRepository(Quiz)
    private quizRepository: Repository<Quiz>,
    @InjectRepository(Question)
    private questionRepository: Repository<Question>,
    @InjectRepository(QuizAttempt)
    private attemptRepository: Repository<QuizAttempt>,
    private scoringService: ScoringService,
  ) {}

  async findAll(filters?: { lessonId?: string; isExam?: boolean }) {
    const query = this.quizRepository
      .createQueryBuilder('quiz')
      .where('quiz.isActive = :isActive', { isActive: true });

    if (filters?.lessonId) {
      query.andWhere('quiz.lessonId = :lessonId', { lessonId: filters.lessonId });
    }

    if (filters?.isExam !== undefined) {
      query.andWhere('quiz.isMockExam = :isExam', { isExam: filters.isExam });
    }

    return query.orderBy('quiz.createdAt', 'DESC').getMany();
  }

  async findOne(id: string) {
    const quiz = await this.quizRepository.findOne({
      where: { id, isActive: true },
      relations: ['questions', 'questions.answers'],
    });

    if (!quiz) {
      throw new NotFoundException('Quiz not found');
    }

    return quiz;
  }

  async startQuiz(quizId: string, userId: string) {
    const quiz = await this.findOne(quizId);

    // Check for existing incomplete attempt
    const existingAttempt = await this.attemptRepository.findOne({
      where: {
        quizId,
        userId,
        completedAt: null,
      },
    });

    if (existingAttempt) {
      // Return existing attempt
      return {
        attemptId: existingAttempt.id,
        questions: this.sanitizeQuestions(quiz.questions),
        startedAt: existingAttempt.startedAt,
      };
    }

    // Create new attempt
    const attempt = this.attemptRepository.create({
      id: uuidv4(),
      quizId,
      userId,
      score: 0,
      totalQuestions: quiz.questionCount,
      passed: false,
      startedAt: new Date(),
    });

    await this.attemptRepository.save(attempt);

    return {
      attemptId: attempt.id,
      questions: this.sanitizeQuestions(quiz.questions),
      startedAt: attempt.startedAt,
    };
  }

  async submitQuiz(
    quizId: string,
    userId: string,
    data: { attemptId: string; answers: Record<string, string> },
  ) {
    const attempt = await this.attemptRepository.findOne({
      where: { id: data.attemptId, quizId, userId },
    });

    if (!attempt) {
      throw new NotFoundException('Quiz attempt not found');
    }

    if (attempt.completedAt) {
      throw new BadRequestException('Quiz already submitted');
    }

    const quiz = await this.findOne(quizId);

    // Check time limit
    if (quiz.timeLimit) {
      const elapsed = (Date.now() - attempt.startedAt.getTime()) / 1000 / 60;
      if (elapsed > quiz.timeLimit + 1) { // 1 minute grace period
        throw new BadRequestException('Time limit exceeded');
      }
    }

    // Calculate score
    const result = this.scoringService.calculateScore(quiz.questions, data.answers);

    // Update attempt
    attempt.score = result.score;
    attempt.passed = result.percentage >= quiz.passScore;
    attempt.answersJson = data.answers;
    attempt.completedAt = new Date();

    await this.attemptRepository.save(attempt);

    return {
      attemptId: attempt.id,
      score: result.score,
      totalQuestions: result.totalQuestions,
      passed: attempt.passed,
      percentage: result.percentage,
      results: result.questionResults,
    };
  }

  private sanitizeQuestions(questions: Question[]) {
    // Remove correct answer indicators
    return questions.map(q => ({
      id: q.id,
      text: q.text,
      orderIndex: q.orderIndex,
      answers: q.answers.map(a => ({
        id: a.id,
        text: a.text,
        orderIndex: a.orderIndex,
      })),
    }));
  }
}
```

#### Scoring Service (`modules/quiz/services/scoring.service.ts`)
```typescript
import { Injectable } from '@nestjs/common';
import { Question } from '../entities/question.entity';

export interface QuestionResult {
  questionId: string;
  selectedAnswerId: string;
  correctAnswerId: string;
  isCorrect: boolean;
  explanation: string;
}

export interface ScoreResult {
  score: number;
  totalQuestions: number;
  percentage: number;
  questionResults: QuestionResult[];
}

@Injectable()
export class ScoringService {
  calculateScore(questions: Question[], answers: Record<string, string>): ScoreResult {
    const questionResults: QuestionResult[] = [];
    let correctCount = 0;

    for (const question of questions) {
      const selectedAnswerId = answers[question.id];
      const correctAnswer = question.answers.find(a => a.isCorrect);
      const isCorrect = selectedAnswerId === correctAnswer?.id;

      if (isCorrect) {
        correctCount++;
      }

      questionResults.push({
        questionId: question.id,
        selectedAnswerId: selectedAnswerId || '',
        correctAnswerId: correctAnswer?.id || '',
        isCorrect,
        explanation: question.explanation || '',
      });
    }

    const percentage = Math.round((correctCount / questions.length) * 100);

    return {
      score: correctCount,
      totalQuestions: questions.length,
      percentage,
      questionResults,
    };
  }
}
```

---

## 3. Database Implementation

### 3.1 Indexes for Performance

```sql
-- User queries
CREATE INDEX idx_users_email ON users(email) WHERE email IS NOT NULL;
CREATE INDEX idx_users_phone ON users(phone) WHERE phone IS NOT NULL;
CREATE INDEX idx_users_role ON users(role);

-- Content queries
CREATE INDEX idx_chapters_subject_order ON chapters(subject_id, order_index);
CREATE INDEX idx_lessons_chapter_order ON lessons(chapter_id, order_index);
CREATE INDEX idx_lessons_premium ON lessons(is_premium) WHERE is_premium = true;

-- Quiz queries
CREATE INDEX idx_quizzes_lesson ON quizzes(lesson_id) WHERE lesson_id IS NOT NULL;
CREATE INDEX idx_quizzes_mock_exam ON quizzes(is_mock_exam, exam_type) WHERE is_mock_exam = true;
CREATE INDEX idx_questions_quiz_order ON questions(quiz_id, order_index);

-- Progress queries
CREATE INDEX idx_progress_user_lesson ON user_progress(user_id, lesson_id);
CREATE INDEX idx_progress_completed ON user_progress(user_id) WHERE completed = true;
CREATE INDEX idx_attempts_user_quiz ON quiz_attempts(user_id, quiz_id);
CREATE INDEX idx_attempts_user_date ON quiz_attempts(user_id, completed_at DESC);

-- Subscription queries
CREATE INDEX idx_subscriptions_user_status ON subscriptions(user_id, status);
CREATE INDEX idx_subscriptions_expiry ON subscriptions(end_date) WHERE status = 'active';
```

### 3.2 Common Queries

#### Get User Progress Summary
```sql
SELECT
  s.id as subject_id,
  s.name as subject_name,
  COUNT(DISTINCT l.id) as total_lessons,
  COUNT(DISTINCT CASE WHEN up.completed THEN l.id END) as completed_lessons,
  ROUND(
    COUNT(DISTINCT CASE WHEN up.completed THEN l.id END)::numeric /
    NULLIF(COUNT(DISTINCT l.id), 0) * 100,
    0
  ) as percentage
FROM subjects s
LEFT JOIN chapters c ON c.subject_id = s.id
LEFT JOIN lessons l ON l.chapter_id = c.id
LEFT JOIN user_progress up ON up.lesson_id = l.id AND up.user_id = $1
WHERE s.is_active = true
GROUP BY s.id, s.name
ORDER BY s.order_index;
```

#### Get Weak Areas
```sql
SELECT
  c.id as chapter_id,
  c.name as chapter_name,
  s.name as subject_name,
  AVG(qa.score::numeric / qa.total_questions * 100) as average_score,
  COUNT(qa.id) as attempt_count
FROM quiz_attempts qa
JOIN quizzes q ON q.id = qa.quiz_id
JOIN lessons l ON l.id = q.lesson_id
JOIN chapters c ON c.id = l.chapter_id
JOIN subjects s ON s.id = c.subject_id
WHERE qa.user_id = $1
  AND qa.completed_at IS NOT NULL
GROUP BY c.id, c.name, s.name
HAVING AVG(qa.score::numeric / qa.total_questions * 100) < 60
ORDER BY average_score ASC
LIMIT 3;
```

#### Check Subscription Status
```sql
SELECT
  id,
  status,
  end_date,
  CASE
    WHEN status = 'active' AND end_date > NOW() THEN true
    ELSE false
  END as is_valid
FROM subscriptions
WHERE user_id = $1
ORDER BY created_at DESC
LIMIT 1;
```

---

## 4. API Contracts

### 4.1 Request/Response Schemas

#### Login
```typescript
// POST /api/v1/auth/login
// Request
{
  "identifier": "user@example.com", // email or phone
  "password": "securePassword123"
}

// Response 200
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "phone": null,
    "firstName": "Ibrahim",
    "lastName": "Diallo",
    "role": "student",
    "xpPoints": 150,
    "level": 2,
    "streakDays": 5,
    "createdAt": "2026-01-01T00:00:00Z"
  },
  "tokens": {
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
  }
}

// Response 401
{
  "error": "Invalid credentials",
  "code": "AUTH_INVALID_CREDENTIALS"
}
```

#### Get Subjects
```typescript
// GET /api/v1/subjects
// Headers: Authorization: Bearer {token}

// Response 200
{
  "data": [
    {
      "id": "uuid",
      "name": "Mathematics",
      "nameFr": "Mathématiques",
      "description": "Algebra, geometry, and more",
      "iconUrl": "https://cdn.edubf.com/icons/math.svg",
      "examType": "BOTH",
      "orderIndex": 1,
      "chapterCount": 12,
      "lessonCount": 48
    }
  ],
  "total": 8
}
```

#### Submit Quiz
```typescript
// POST /api/v1/quizzes/:id/submit
// Headers: Authorization: Bearer {token}

// Request
{
  "attemptId": "uuid",
  "answers": {
    "question-uuid-1": "answer-uuid-a",
    "question-uuid-2": "answer-uuid-b",
    "question-uuid-3": "answer-uuid-c"
  }
}

// Response 200
{
  "attemptId": "uuid",
  "score": 8,
  "totalQuestions": 10,
  "passed": true,
  "percentage": 80,
  "results": [
    {
      "questionId": "question-uuid-1",
      "selectedAnswerId": "answer-uuid-a",
      "correctAnswerId": "answer-uuid-a",
      "isCorrect": true,
      "explanation": "The correct answer is A because..."
    }
  ]
}
```

#### Initiate Payment
```typescript
// POST /api/v1/subscriptions/initiate
// Headers: Authorization: Bearer {token}

// Request
{
  "planId": "monthly",
  "paymentMethod": "orange_money",
  "phone": "+22670123456"
}

// Response 200
{
  "paymentUrl": "https://pay.orange.bf/...",
  "reference": "EDU-2026-001234",
  "expiresAt": "2026-01-05T12:30:00Z"
}

// Response 400
{
  "error": "Invalid phone number format",
  "code": "VALIDATION_ERROR",
  "details": {
    "field": "phone",
    "message": "Phone must be a valid Burkina Faso number"
  }
}
```

---

## 5. Offline Implementation

### 5.1 IndexedDB Setup (`src/utils/indexeddb.ts`)
```typescript
import Dexie, { Table } from 'dexie';

export interface CachedSubject {
  id: string;
  name: string;
  nameFr: string;
  examType: string;
  orderIndex: number;
}

export interface CachedChapter {
  id: string;
  subjectId: string;
  name: string;
  nameFr: string;
  orderIndex: number;
}

export interface CachedLesson {
  id: string;
  chapterId: string;
  title: string;
  titleFr: string;
  videoUrl: string;
  contentText: string;
  orderIndex: number;
}

export interface CachedLessonContent {
  lessonId: string;
  videoBlob: Blob | null;
  contentText: string;
  downloadedAt: number;
  expiresAt: number;
}

export interface CachedQuiz {
  id: string;
  lessonId: string;
  title: string;
  questionCount: number;
  questions: any[];
}

export interface SyncQueueItem {
  id?: number;
  type: string;
  endpoint: string;
  method: string;
  payload: any;
  retryCount: number;
  createdAt: number;
  status: string;
}

export interface UserState {
  key: string;
  value: any;
}

class EduBFDatabase extends Dexie {
  subjects!: Table<CachedSubject>;
  chapters!: Table<CachedChapter>;
  lessons!: Table<CachedLesson>;
  lessonContent!: Table<CachedLessonContent>;
  quizzes!: Table<CachedQuiz>;
  syncQueue!: Table<SyncQueueItem>;
  userState!: Table<UserState>;

  constructor() {
    super('EduBF');

    this.version(1).stores({
      subjects: 'id, examType, orderIndex',
      chapters: 'id, subjectId, orderIndex',
      lessons: 'id, chapterId, orderIndex',
      lessonContent: 'lessonId, expiresAt',
      quizzes: 'id, lessonId',
      syncQueue: '++id, status, createdAt',
      userState: 'key'
    });
  }
}

export const db = new EduBFDatabase();

// Helper functions
export async function clearAllData(): Promise<void> {
  await db.subjects.clear();
  await db.chapters.clear();
  await db.lessons.clear();
  await db.lessonContent.clear();
  await db.quizzes.clear();
  await db.syncQueue.clear();
  await db.userState.clear();
}

export async function getStorageUsage(): Promise<{ used: number; quota: number }> {
  if ('storage' in navigator && 'estimate' in navigator.storage) {
    const estimate = await navigator.storage.estimate();
    return {
      used: estimate.usage || 0,
      quota: estimate.quota || 0
    };
  }
  return { used: 0, quota: 0 };
}
```

### 5.2 Service Worker (`public/sw.js`)
```javascript
const CACHE_NAME = 'edubf-v1';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/assets/main.css',
  '/assets/main.js',
];

// Install event
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    })
  );
  self.skipWaiting();
});

// Activate event
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    })
  );
  self.clients.claim();
});

// Fetch event
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // API requests - network first
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(networkFirst(request));
    return;
  }

  // Static assets - cache first
  if (request.destination === 'style' ||
      request.destination === 'script' ||
      request.destination === 'image') {
    event.respondWith(cacheFirst(request));
    return;
  }

  // HTML - network first
  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request));
    return;
  }

  // Default - network first
  event.respondWith(networkFirst(request));
});

async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) {
    return cached;
  }

  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    return new Response('Offline', { status: 503 });
  }
}

async function networkFirst(request) {
  try {
    const response = await fetch(request);
    if (response.ok && request.method === 'GET') {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    const cached = await caches.match(request);
    if (cached) {
      return cached;
    }

    // Return offline page for navigation
    if (request.mode === 'navigate') {
      return caches.match('/offline.html');
    }

    return new Response(JSON.stringify({ error: 'Offline' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

// Background sync
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-queue') {
    event.waitUntil(processSyncQueue());
  }
});

async function processSyncQueue() {
  // Open IndexedDB and process pending items
  // This is triggered when connectivity is restored
  const clients = await self.clients.matchAll();
  clients.forEach(client => {
    client.postMessage({ type: 'SYNC_TRIGGERED' });
  });
}
```

---

## 6. Payment Implementation

### 6.1 Orange Money Integration

```typescript
// modules/payments/services/orange-money.service.ts
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import * as crypto from 'crypto';

interface InitPaymentParams {
  amount: number;
  phone: string;
  reference: string;
  description: string;
  callbackUrl: string;
}

interface PaymentResponse {
  paymentUrl: string;
  transactionId: string;
}

@Injectable()
export class OrangeMoneyService {
  private readonly logger = new Logger(OrangeMoneyService.name);
  private readonly apiUrl: string;
  private readonly merchantId: string;
  private readonly apiKey: string;
  private readonly secretKey: string;

  constructor(private configService: ConfigService) {
    this.apiUrl = this.configService.get('ORANGE_MONEY_API_URL');
    this.merchantId = this.configService.get('ORANGE_MONEY_MERCHANT_ID');
    this.apiKey = this.configService.get('ORANGE_MONEY_API_KEY');
    this.secretKey = this.configService.get('ORANGE_MONEY_SECRET_KEY');
  }

  async initiatePayment(params: InitPaymentParams): Promise<PaymentResponse> {
    const payload = {
      merchant_key: this.merchantId,
      currency: 'XOF',
      order_id: params.reference,
      amount: params.amount,
      return_url: params.callbackUrl,
      cancel_url: `${params.callbackUrl}?cancelled=true`,
      notif_url: `${this.configService.get('API_URL')}/api/v1/payments/webhook/orange`,
      lang: 'fr',
      reference: params.description,
    };

    try {
      const response = await axios.post(
        `${this.apiUrl}/webpayment`,
        payload,
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json',
          },
        }
      );

      return {
        paymentUrl: response.data.payment_url,
        transactionId: response.data.pay_token,
      };
    } catch (error) {
      this.logger.error('Orange Money payment initiation failed', error);
      throw new Error('Payment initiation failed');
    }
  }

  verifyWebhookSignature(payload: any, signature: string): boolean {
    const expectedSignature = crypto
      .createHmac('sha256', this.secretKey)
      .update(JSON.stringify(payload))
      .digest('hex');

    return crypto.timingSafeEqual(
      Buffer.from(signature),
      Buffer.from(expectedSignature)
    );
  }

  async checkPaymentStatus(transactionId: string): Promise<{
    status: 'SUCCESS' | 'FAILED' | 'PENDING';
    amount?: number;
  }> {
    try {
      const response = await axios.get(
        `${this.apiUrl}/transactions/${transactionId}`,
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
          },
        }
      );

      return {
        status: response.data.status,
        amount: response.data.amount,
      };
    } catch (error) {
      this.logger.error('Payment status check failed', error);
      throw new Error('Payment status check failed');
    }
  }
}
```

### 6.2 Payment Controller

```typescript
// modules/payments/payments.controller.ts
import { Controller, Post, Body, Get, Param, Headers, HttpCode, UseGuards, Req } from '@nestjs/common';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { SubscriptionsService } from './services/subscriptions.service';
import { OrangeMoneyService } from './services/orange-money.service';
import { MoovMoneyService } from './services/moov-money.service';

@Controller('api/v1')
export class PaymentsController {
  constructor(
    private subscriptionsService: SubscriptionsService,
    private orangeMoneyService: OrangeMoneyService,
    private moovMoneyService: MoovMoneyService,
  ) {}

  @Get('subscriptions/plans')
  getPlans() {
    return {
      plans: [
        {
          id: 'monthly',
          name: 'Abonnement Mensuel',
          price: 5000,
          currency: 'XOF',
          duration: 30,
          features: [
            'Accès à tous les cours',
            'Examens blancs illimités',
            'Questions aux enseignants',
          ],
        },
      ],
    };
  }

  @UseGuards(JwtAuthGuard)
  @Get('subscriptions/current')
  async getCurrentSubscription(@CurrentUser() user) {
    return this.subscriptionsService.getCurrentSubscription(user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Post('subscriptions/initiate')
  async initiateSubscription(
    @CurrentUser() user,
    @Body() body: { planId: string; paymentMethod: string; phone: string },
  ) {
    const reference = await this.subscriptionsService.createPendingSubscription(
      user.id,
      body.planId,
      body.paymentMethod,
    );

    const callbackUrl = `${process.env.FRONTEND_URL}/subscription/callback`;

    if (body.paymentMethod === 'orange_money') {
      const payment = await this.orangeMoneyService.initiatePayment({
        amount: 5000,
        phone: body.phone,
        reference,
        description: 'EduBF - Abonnement Mensuel',
        callbackUrl,
      });

      return {
        paymentUrl: payment.paymentUrl,
        reference,
        expiresAt: new Date(Date.now() + 30 * 60 * 1000), // 30 minutes
      };
    }

    if (body.paymentMethod === 'moov_money') {
      const payment = await this.moovMoneyService.initiatePayment({
        amount: 5000,
        phone: body.phone,
        reference,
        description: 'EduBF - Abonnement Mensuel',
        callbackUrl,
      });

      return {
        paymentUrl: payment.paymentUrl,
        reference,
        expiresAt: new Date(Date.now() + 30 * 60 * 1000),
      };
    }

    throw new Error('Invalid payment method');
  }

  @Post('payments/webhook/orange')
  @HttpCode(200)
  async handleOrangeWebhook(
    @Body() body: any,
    @Headers('x-signature') signature: string,
  ) {
    // Verify signature
    if (!this.orangeMoneyService.verifyWebhookSignature(body, signature)) {
      return { error: 'Invalid signature' };
    }

    // Process payment
    await this.subscriptionsService.processPaymentWebhook({
      reference: body.order_id,
      status: body.status,
      transactionId: body.txnid,
      amount: body.amount,
    });

    return { received: true };
  }

  @Post('payments/webhook/moov')
  @HttpCode(200)
  async handleMoovWebhook(
    @Body() body: any,
    @Headers('x-signature') signature: string,
  ) {
    if (!this.moovMoneyService.verifyWebhookSignature(body, signature)) {
      return { error: 'Invalid signature' };
    }

    await this.subscriptionsService.processPaymentWebhook({
      reference: body.reference,
      status: body.status === 'SUCCESSFUL' ? 'SUCCESS' : 'FAILED',
      transactionId: body.transaction_id,
      amount: body.amount,
    });

    return { received: true };
  }
}
```

---

## 7. Sequence Diagrams

### 7.1 Quiz Flow

```
┌──────┐          ┌──────────┐          ┌──────────┐          ┌────────┐
│Client│          │API Server│          │Quiz Svc  │          │Database│
└──┬───┘          └────┬─────┘          └────┬─────┘          └───┬────┘
   │                   │                     │                    │
   │ GET /quizzes/:id  │                     │                    │
   │──────────────────►│                     │                    │
   │                   │ findOne(id)         │                    │
   │                   │────────────────────►│                    │
   │                   │                     │ SELECT quiz        │
   │                   │                     │───────────────────►│
   │                   │                     │◄───────────────────│
   │                   │◄────────────────────│                    │
   │◄──────────────────│                     │                    │
   │                   │                     │                    │
   │ POST /quizzes/:id/start                 │                    │
   │──────────────────►│                     │                    │
   │                   │ startQuiz(id, user) │                    │
   │                   │────────────────────►│                    │
   │                   │                     │ INSERT attempt     │
   │                   │                     │───────────────────►│
   │                   │                     │◄───────────────────│
   │                   │◄────────────────────│                    │
   │◄──────────────────│ {attemptId, questions}                   │
   │                   │                     │                    │
   │  [User answers questions locally]       │                    │
   │                   │                     │                    │
   │ POST /quizzes/:id/submit                │                    │
   │──────────────────►│                     │                    │
   │                   │ submitQuiz(data)    │                    │
   │                   │────────────────────►│                    │
   │                   │                     │ calculateScore()   │
   │                   │                     │────┐               │
   │                   │                     │◄───┘               │
   │                   │                     │ UPDATE attempt     │
   │                   │                     │───────────────────►│
   │                   │                     │◄───────────────────│
   │                   │◄────────────────────│                    │
   │◄──────────────────│ {score, results}    │                    │
```

### 7.2 Offline Sync Flow

```
┌──────┐          ┌─────────┐          ┌──────────┐          ┌──────────┐
│Client│          │IndexedDB│          │ServiceWkr│          │API Server│
└──┬───┘          └────┬────┘          └────┬─────┘          └────┬─────┘
   │                   │                    │                     │
   │ [OFFLINE: User completes lesson]       │                     │
   │                   │                    │                     │
   │ updateProgress()  │                    │                     │
   │──────────────────►│                    │                     │
   │                   │ PUT progress       │                     │
   │◄──────────────────│                    │                     │
   │                   │                    │                     │
   │ queueSyncAction() │                    │                     │
   │──────────────────►│                    │                     │
   │                   │ INSERT syncQueue   │                     │
   │◄──────────────────│                    │                     │
   │                   │                    │                     │
   │ [Network restored]│                    │                     │
   │                   │                    │                     │
   │                   │ 'sync' event       │                     │
   │                   │───────────────────►│                     │
   │                   │                    │                     │
   │ postMessage()     │                    │                     │
   │◄───────────────────────────────────────│                     │
   │                   │                    │                     │
   │ processQueue()    │                    │                     │
   │──────────────────►│                    │                     │
   │                   │ GET pending items  │                     │
   │◄──────────────────│                    │                     │
   │                   │                    │                     │
   │ For each item:    │                    │                     │
   │                   │                    │ POST /progress      │
   │────────────────────────────────────────────────────────────►│
   │                   │                    │                     │
   │◄────────────────────────────────────────────────────────────│
   │                   │                    │                     │
   │ DELETE from queue │                    │                     │
   │──────────────────►│                    │                     │
   │◄──────────────────│                    │                     │
```

---

## 8. Error Handling

### 8.1 Frontend Error Handler

```typescript
// src/utils/error-handler.ts
import { useUIStore } from '@/stores/ui';
import { useAuthStore } from '@/stores/auth';
import router from '@/router';

export interface ApiError {
  error: string;
  code: string;
  details?: any;
}

export function handleApiError(error: any): void {
  const uiStore = useUIStore();
  const authStore = useAuthStore();

  // Network error
  if (!error.response) {
    uiStore.showToast({
      type: 'error',
      message: 'Connexion impossible. Vérifiez votre connexion internet.',
      action: { label: 'Réessayer', callback: () => window.location.reload() }
    });
    return;
  }

  const status = error.response.status;
  const data: ApiError = error.response.data;

  switch (status) {
    case 401:
      if (data.code === 'AUTH_TOKEN_EXPIRED') {
        // Try to refresh token
        authStore.refreshToken().then(success => {
          if (!success) {
            router.push('/login');
          }
        });
      } else {
        uiStore.showToast({
          type: 'error',
          message: 'Session expirée. Veuillez vous reconnecter.'
        });
        router.push('/login');
      }
      break;

    case 402:
      if (data.code === 'SUBSCRIPTION_REQUIRED') {
        uiStore.showModal({
          title: 'Abonnement requis',
          message: 'Ce contenu est réservé aux abonnés.',
          actions: [
            { label: 'S\'abonner', callback: () => router.push('/subscription') },
            { label: 'Fermer', callback: () => {} }
          ]
        });
      } else {
        uiStore.showToast({
          type: 'error',
          message: data.error || 'Erreur de paiement'
        });
      }
      break;

    case 403:
      uiStore.showToast({
        type: 'error',
        message: 'Vous n\'avez pas la permission d\'effectuer cette action.'
      });
      break;

    case 404:
      uiStore.showToast({
        type: 'error',
        message: 'Ressource non trouvée.'
      });
      break;

    case 429:
      uiStore.showToast({
        type: 'warning',
        message: 'Trop de requêtes. Veuillez patienter.'
      });
      break;

    case 500:
    default:
      uiStore.showToast({
        type: 'error',
        message: 'Une erreur est survenue. Veuillez réessayer.',
        action: { label: 'Signaler', callback: () => reportError(error) }
      });
  }
}

function reportError(error: any): void {
  // Send to error tracking service (e.g., Sentry)
  console.error('Error reported:', error);
}
```

### 8.2 Backend Exception Filter

```typescript
// common/filters/http-exception.filter.ts
import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus, Logger } from '@nestjs/common';
import { Response } from 'express';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';
    let code = 'SERVER_ERROR';
    let details: any = undefined;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse() as any;

      message = exceptionResponse.message || exceptionResponse.error || message;
      code = exceptionResponse.code || this.getCodeFromStatus(status);
      details = exceptionResponse.details;
    }

    // Log error
    this.logger.error({
      path: request.url,
      method: request.method,
      status,
      message,
      stack: exception instanceof Error ? exception.stack : undefined,
    });

    response.status(status).json({
      error: Array.isArray(message) ? message[0] : message,
      code,
      ...(details && { details }),
    });
  }

  private getCodeFromStatus(status: number): string {
    const codeMap: Record<number, string> = {
      400: 'VALIDATION_ERROR',
      401: 'AUTH_UNAUTHORIZED',
      403: 'FORBIDDEN',
      404: 'RESOURCE_NOT_FOUND',
      409: 'CONFLICT',
      429: 'RATE_LIMITED',
      500: 'SERVER_ERROR',
    };
    return codeMap[status] || 'UNKNOWN_ERROR';
  }
}
```

---

## 9. Configuration

### 9.1 Environment Variables

```env
# .env.example

# Application
NODE_ENV=development
PORT=3000
API_URL=http://localhost:3000
FRONTEND_URL=http://localhost:5173

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/edubf

# Redis
REDIS_URL=redis://localhost:6379

# JWT
JWT_ACCESS_SECRET=your-access-secret-key-min-32-chars
JWT_REFRESH_SECRET=your-refresh-secret-key-min-32-chars

# Orange Money
ORANGE_MONEY_API_URL=https://api.orange.com/orange-money-webpay/bf/v1
ORANGE_MONEY_MERCHANT_ID=your-merchant-id
ORANGE_MONEY_API_KEY=your-api-key
ORANGE_MONEY_SECRET_KEY=your-secret-key

# Moov Money
MOOV_MONEY_API_URL=https://api.moov.bf/payment/v1
MOOV_MONEY_MERCHANT_ID=your-merchant-id
MOOV_MONEY_API_KEY=your-api-key
MOOV_MONEY_SECRET_KEY=your-secret-key

# AWS S3 (for video storage)
AWS_REGION=eu-west-3
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
AWS_S3_BUCKET=edubf-videos

# Firebase (for push notifications)
FIREBASE_PROJECT_ID=edubf-app
FIREBASE_PRIVATE_KEY=your-private-key
FIREBASE_CLIENT_EMAIL=your-client-email

# Sentry (error tracking)
SENTRY_DSN=https://your-sentry-dsn
```

### 9.2 Frontend Configuration (`vite.config.ts`)

```typescript
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { VitePWA } from 'vite-plugin-pwa';
import path from 'path';

export default defineConfig({
  plugins: [
    vue(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'robots.txt', 'icons/*.png'],
      manifest: {
        name: 'EduBF - Exam Preparation',
        short_name: 'EduBF',
        description: 'Prepare for BEPC and BAC exams',
        theme_color: '#2563eb',
        background_color: '#ffffff',
        display: 'standalone',
        orientation: 'portrait',
        icons: [
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/api\.edubf\.com\/api\/v1\/(subjects|chapters|lessons)/,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'api-cache',
              expiration: { maxEntries: 100, maxAgeSeconds: 86400 },
            },
          },
          {
            urlPattern: /^https:\/\/cdn\.edubf\.com\/.*/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'cdn-cache',
              expiration: { maxEntries: 200, maxAgeSeconds: 604800 },
            },
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    target: 'es2015',
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['vue', 'vue-router', 'pinia'],
          player: ['hls.js'],
        },
      },
    },
  },
});
```

---

## 10. Testing Strategy

### 10.1 Unit Tests (Vitest)

```typescript
// src/stores/__tests__/quiz.store.test.ts
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { setActivePinia, createPinia } from 'pinia';
import { useQuizStore } from '../quiz';
import { quizService } from '@/services/quiz.service';

vi.mock('@/services/quiz.service');

describe('Quiz Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    vi.clearAllMocks();
  });

  describe('startQuiz', () => {
    it('should initialize quiz state correctly', async () => {
      const mockData = {
        attemptId: 'attempt-123',
        questions: [
          { id: 'q1', text: 'Question 1', answers: [] },
          { id: 'q2', text: 'Question 2', answers: [] },
        ],
        startedAt: new Date().toISOString(),
      };

      vi.mocked(quizService.startQuiz).mockResolvedValue(mockData);

      const store = useQuizStore();
      store.quizzes = [{ id: 'quiz-1', title: 'Test Quiz' } as any];

      const result = await store.startQuiz('quiz-1');

      expect(result).toBe(true);
      expect(store.attemptId).toBe('attempt-123');
      expect(store.questions).toHaveLength(2);
      expect(store.currentQuestionIndex).toBe(0);
      expect(store.answers).toEqual({});
    });

    it('should handle errors gracefully', async () => {
      vi.mocked(quizService.startQuiz).mockRejectedValue(new Error('Network error'));

      const store = useQuizStore();
      const result = await store.startQuiz('quiz-1');

      expect(result).toBe(false);
    });
  });

  describe('answerQuestion', () => {
    it('should store answer for question', () => {
      const store = useQuizStore();

      store.answerQuestion('q1', 'a1');

      expect(store.answers['q1']).toBe('a1');
    });

    it('should update existing answer', () => {
      const store = useQuizStore();

      store.answerQuestion('q1', 'a1');
      store.answerQuestion('q1', 'a2');

      expect(store.answers['q1']).toBe('a2');
    });
  });

  describe('navigation', () => {
    beforeEach(() => {
      const store = useQuizStore();
      store.questions = [
        { id: 'q1' },
        { id: 'q2' },
        { id: 'q3' },
      ] as any;
      store.currentQuestionIndex = 1;
    });

    it('nextQuestion should increment index', () => {
      const store = useQuizStore();
      store.nextQuestion();
      expect(store.currentQuestionIndex).toBe(2);
    });

    it('nextQuestion should not exceed bounds', () => {
      const store = useQuizStore();
      store.currentQuestionIndex = 2;
      store.nextQuestion();
      expect(store.currentQuestionIndex).toBe(2);
    });

    it('previousQuestion should decrement index', () => {
      const store = useQuizStore();
      store.previousQuestion();
      expect(store.currentQuestionIndex).toBe(0);
    });

    it('previousQuestion should not go below 0', () => {
      const store = useQuizStore();
      store.currentQuestionIndex = 0;
      store.previousQuestion();
      expect(store.currentQuestionIndex).toBe(0);
    });
  });
});
```

### 10.2 E2E Tests (Playwright)

```typescript
// e2e/quiz.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Quiz Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Login
    await page.goto('/login');
    await page.fill('[data-testid="email-input"]', 'test@example.com');
    await page.fill('[data-testid="password-input"]', 'password123');
    await page.click('[data-testid="login-button"]');
    await page.waitForURL('/');
  });

  test('should complete a quiz successfully', async ({ page }) => {
    // Navigate to quiz
    await page.goto('/quizzes/test-quiz-id');

    // Start quiz
    await page.click('[data-testid="start-quiz-button"]');
    await expect(page.locator('[data-testid="question-card"]')).toBeVisible();

    // Answer all questions
    for (let i = 0; i < 3; i++) {
      await page.click('[data-testid="answer-option-0"]');

      if (i < 2) {
        await page.click('[data-testid="next-button"]');
      }
    }

    // Submit quiz
    await page.click('[data-testid="submit-button"]');
    await page.click('[data-testid="confirm-submit"]');

    // Check results
    await expect(page.locator('[data-testid="quiz-results"]')).toBeVisible();
    await expect(page.locator('[data-testid="score"]')).toContainText(/\d+\/\d+/);
  });

  test('should handle offline quiz submission', async ({ page, context }) => {
    await page.goto('/quizzes/test-quiz-id');
    await page.click('[data-testid="start-quiz-button"]');

    // Answer first question
    await page.click('[data-testid="answer-option-0"]');

    // Go offline
    await context.setOffline(true);

    // Continue answering
    await page.click('[data-testid="next-button"]');
    await page.click('[data-testid="answer-option-1"]');

    // Submit should queue for sync
    await page.click('[data-testid="submit-button"]');
    await page.click('[data-testid="confirm-submit"]');

    // Should show pending state
    await expect(page.locator('[data-testid="pending-sync"]')).toBeVisible();

    // Go back online
    await context.setOffline(false);

    // Wait for sync
    await expect(page.locator('[data-testid="quiz-results"]')).toBeVisible({ timeout: 10000 });
  });
});
```

### 10.3 API Tests (Jest + Supertest)

```typescript
// test/quiz.e2e-spec.ts
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Quiz API (e2e)', () => {
  let app: INestApplication;
  let authToken: string;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    // Get auth token
    const loginResponse = await request(app.getHttpServer())
      .post('/api/v1/auth/login')
      .send({ identifier: 'test@example.com', password: 'password123' });

    authToken = loginResponse.body.tokens.accessToken;
  });

  afterAll(async () => {
    await app.close();
  });

  describe('GET /api/v1/quizzes', () => {
    it('should return list of quizzes', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/v1/quizzes')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body.data).toBeInstanceOf(Array);
      expect(response.body.total).toBeGreaterThanOrEqual(0);
    });

    it('should filter by lesson', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/v1/quizzes?lessonId=lesson-123')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      response.body.data.forEach((quiz: any) => {
        expect(quiz.lessonId).toBe('lesson-123');
      });
    });
  });

  describe('POST /api/v1/quizzes/:id/start', () => {
    it('should start a new quiz attempt', async () => {
      const response = await request(app.getHttpServer())
        .post('/api/v1/quizzes/quiz-123/start')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(201);

      expect(response.body.attemptId).toBeDefined();
      expect(response.body.questions).toBeInstanceOf(Array);
      expect(response.body.startedAt).toBeDefined();
    });

    it('should return 401 without auth', async () => {
      await request(app.getHttpServer())
        .post('/api/v1/quizzes/quiz-123/start')
        .expect(401);
    });
  });

  describe('POST /api/v1/quizzes/:id/submit', () => {
    it('should submit and score quiz', async () => {
      // Start quiz first
      const startResponse = await request(app.getHttpServer())
        .post('/api/v1/quizzes/quiz-123/start')
        .set('Authorization', `Bearer ${authToken}`);

      const { attemptId, questions } = startResponse.body;

      // Build answers
      const answers: Record<string, string> = {};
      questions.forEach((q: any) => {
        answers[q.id] = q.answers[0].id;
      });

      // Submit
      const response = await request(app.getHttpServer())
        .post('/api/v1/quizzes/quiz-123/submit')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ attemptId, answers })
        .expect(200);

      expect(response.body.score).toBeDefined();
      expect(response.body.totalQuestions).toBe(questions.length);
      expect(response.body.passed).toBeDefined();
      expect(response.body.results).toBeInstanceOf(Array);
    });
  });
});
```

---

## Appendix: File Checklist

### Frontend Files to Create
- [ ] `src/types/*.types.ts` - All type definitions
- [ ] `src/stores/*.ts` - Pinia stores
- [ ] `src/services/*.service.ts` - API services
- [ ] `src/utils/indexeddb.ts` - IndexedDB setup
- [ ] `src/utils/storage.ts` - LocalStorage helpers
- [ ] `src/utils/error-handler.ts` - Error handling
- [ ] `src/composables/*.ts` - Vue composables
- [ ] `src/views/**/*.vue` - View components
- [ ] `src/components/**/*.vue` - Reusable components
- [ ] `public/sw.js` - Service worker
- [ ] `public/manifest.json` - PWA manifest

### Backend Files to Create
- [ ] `src/modules/auth/*` - Auth module
- [ ] `src/modules/users/*` - Users module
- [ ] `src/modules/content/*` - Content module
- [ ] `src/modules/quiz/*` - Quiz module
- [ ] `src/modules/progress/*` - Progress module
- [ ] `src/modules/payments/*` - Payments module
- [ ] `src/common/guards/*` - Auth guards
- [ ] `src/common/filters/*` - Exception filters
- [ ] `prisma/schema.prisma` - Database schema

---

*Document maintained by: Engineering Team*
*Last updated: January 5, 2026*
