# EduBF - High-Level Design Document

**Version:** 1.0
**Date:** January 5, 2026
**Status:** Draft
**Reference:** PRD_LEAN.md v1.0

---

## Table of Contents
1. [Executive Summary](#1-executive-summary)
2. [System Architecture](#2-system-architecture)
3. [Frontend Architecture](#3-frontend-architecture)
4. [Backend Architecture](#4-backend-architecture)
5. [Database Design](#5-database-design)
6. [API Design](#6-api-design)
7. [Offline & Sync Strategy](#7-offline--sync-strategy)
8. [Payment Integration](#8-payment-integration)
9. [Security Architecture](#9-security-architecture)
10. [Infrastructure & Deployment](#10-infrastructure--deployment)
11. [Performance Optimization](#11-performance-optimization)
12. [Non-Functional Requirements](#12-non-functional-requirements)

---

## 1. Executive Summary

### 1.1 Project Overview
EduBF is a mobile-first Progressive Web Application (PWA) designed to help students in Burkina Faso prepare for BEPC and BAC examinations. The platform provides video lessons, quizzes, and mock exams with robust offline support.

### 1.2 Key Goals
- **Primary Metric:** Achieve >60% mock exam pass rate among users
- **Secondary Metrics:** 50% lesson completion rate, 40% D7 retention, 30% offline usage

### 1.3 Technical Constraints
| Constraint | Requirement |
|------------|-------------|
| Target Devices | Android 8.0+, iOS 14+, 2GB RAM minimum |
| Network | 2G/3G with frequent disconnections |
| Data Budget | <50MB per learning session |
| App Footprint | <200MB total storage |
| Min Screen Width | 320px |

### 1.4 Performance Targets
| Metric | Target |
|--------|--------|
| App Launch | <3 seconds |
| Video Start | <2 seconds (buffered) |
| API Response | <500ms (P95) |
| Offline Sync | <30 seconds |

---

## 2. System Architecture

### 2.1 High-Level Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              CLIENT LAYER                                    │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                    Vue 3 PWA (Mobile-First)                          │    │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐  │    │
│  │  │  Lesson  │ │   Quiz   │ │   Exam   │ │ Progress │ │ Payment  │  │    │
│  │  │  Module  │ │  Module  │ │  Module  │ │  Module  │ │  Module  │  │    │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └──────────┘  │    │
│  │  ┌─────────────────────────────────────────────────────────────┐   │    │
│  │  │              Pinia Store (State Management)                  │   │    │
│  │  │   content.ts │ quiz.ts │ progress.ts │ offline.ts │ auth.ts │   │    │
│  │  └─────────────────────────────────────────────────────────────┘   │    │
│  │  ┌─────────────────────────────────────────────────────────────┐   │    │
│  │  │         Service Worker + IndexedDB (Offline Layer)          │   │    │
│  │  └─────────────────────────────────────────────────────────────┘   │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      │ HTTPS / REST API
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                              API GATEWAY                                     │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │  Nginx / Kong    │ Rate Limiting │ JWT Validation │ Load Balancing  │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                    ┌─────────────────┼─────────────────┐
                    ▼                 ▼                 ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                           BACKEND SERVICES                                   │
│  ┌───────────────┐  ┌───────────────┐  ┌───────────────┐  ┌──────────────┐  │
│  │ User Service  │  │Content Service│  │ Quiz Service  │  │Payment Service│ │
│  │  (Auth/Prof)  │  │ (Lessons/Vid) │  │ (Quiz/Exam)   │  │ (Subscript.) │  │
│  └───────────────┘  └───────────────┘  └───────────────┘  └──────────────┘  │
│  ┌───────────────┐  ┌───────────────┐  ┌───────────────┐                    │
│  │Progress Svc   │  │ Notif Service │  │ Admin Service │                    │
│  │ (Tracking)    │  │(Push/Reminder)│  │(Teacher Tools)│                    │
│  └───────────────┘  └───────────────┘  └───────────────┘                    │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                    ┌─────────────────┼─────────────────┐
                    ▼                 ▼                 ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                            DATA LAYER                                        │
│  ┌───────────────┐  ┌───────────────┐  ┌───────────────┐  ┌──────────────┐  │
│  │  PostgreSQL   │  │     Redis     │  │   AWS S3 /    │  │  CDN (Video) │  │
│  │  (Primary DB) │  │   (Cache)     │  │ Cloud Storage │  │  CloudFront  │  │
│  └───────────────┘  └───────────────┘  └───────────────┘  └──────────────┘  │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                       EXTERNAL INTEGRATIONS                                  │
│  ┌───────────────┐  ┌───────────────┐  ┌───────────────┐                    │
│  │ Orange Money  │  │  Moov Money   │  │ Firebase FCM  │                    │
│  │    API        │  │     API       │  │(Push Notifs)  │                    │
│  └───────────────┘  └───────────────┘  └───────────────┘                    │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 2.2 Technology Stack

| Layer | Technology | Rationale |
|-------|------------|-----------|
| **Frontend** | Vue 3 + TypeScript | Reactive, lightweight, excellent PWA support |
| **UI Framework** | Tailwind CSS | Utility-first, small bundle size, mobile-first |
| **State Management** | Pinia | Official Vue store, TypeScript-native |
| **Build Tool** | Vite | Fast HMR, optimized builds |
| **Backend** | Node.js + Express / NestJS | JavaScript ecosystem, async I/O for video streaming |
| **Database** | PostgreSQL | ACID compliance, JSON support, mature |
| **Cache** | Redis | Session storage, API caching, rate limiting |
| **Object Storage** | AWS S3 / Cloudflare R2 | Cost-effective video/asset storage |
| **CDN** | Cloudflare / CloudFront | Global edge caching for video delivery |
| **Push Notifications** | Firebase Cloud Messaging | Free, reliable, cross-platform |
| **Payments** | Orange Money API, Moov Money API | Local payment methods for Burkina Faso |

### 2.3 Component Responsibilities

| Component | Responsibility |
|-----------|----------------|
| **Vue PWA** | UI rendering, offline caching, local state |
| **API Gateway** | Request routing, auth validation, rate limiting |
| **User Service** | Authentication, profiles, preferences |
| **Content Service** | Lessons, videos, subjects, chapters |
| **Quiz Service** | Quizzes, mock exams, scoring |
| **Progress Service** | Tracking, analytics, weak area detection |
| **Payment Service** | Subscriptions, payment processing |
| **Notification Service** | Push notifications, reminders |
| **Admin Service** | Teacher tools, content management |

---

## 3. Frontend Architecture

### 3.1 Project Structure

```
frontend/
├── public/
│   ├── manifest.json          # PWA manifest
│   ├── sw.js                  # Service worker
│   └── icons/                 # App icons (192px, 512px)
├── src/
│   ├── main.ts                # App entry point
│   ├── App.vue                # Root component
│   ├── router/
│   │   └── index.ts           # Vue Router config
│   ├── views/
│   │   ├── auth/
│   │   │   ├── LoginView.vue
│   │   │   └── RegisterView.vue
│   │   ├── content/
│   │   │   ├── HomeView.vue
│   │   │   ├── SubjectListView.vue
│   │   │   ├── ChapterListView.vue
│   │   │   └── LessonView.vue
│   │   ├── quiz/
│   │   │   ├── QuizListView.vue
│   │   │   └── QuizView.vue
│   │   ├── exam/
│   │   │   ├── ExamDashboardView.vue
│   │   │   └── MockExamView.vue
│   │   ├── progress/
│   │   │   └── ProgressView.vue
│   │   ├── subscription/
│   │   │   └── SubscriptionView.vue
│   │   └── admin/
│   │       ├── AdminDashboardView.vue
│   │       ├── LessonEditorView.vue
│   │       └── QuizBuilderView.vue
│   ├── components/
│   │   ├── common/
│   │   │   ├── AppHeader.vue
│   │   │   ├── AppNavbar.vue
│   │   │   ├── LoadingSpinner.vue
│   │   │   ├── OfflineIndicator.vue
│   │   │   ├── ToastNotification.vue
│   │   │   └── ProgressBar.vue
│   │   ├── lesson/
│   │   │   ├── VideoPlayer.vue
│   │   │   ├── LessonContent.vue
│   │   │   └── QASection.vue
│   │   ├── quiz/
│   │   │   ├── QuestionCard.vue
│   │   │   ├── AnswerOption.vue
│   │   │   └── QuizResults.vue
│   │   └── exam/
│   │       ├── ExamTimer.vue
│   │       ├── ExamProgress.vue
│   │       └── ExamResults.vue
│   ├── stores/
│   │   ├── auth.ts            # User authentication state
│   │   ├── content.ts         # Lessons, subjects, chapters
│   │   ├── quiz.ts            # Quiz/exam state and answers
│   │   ├── progress.ts        # User progress tracking
│   │   ├── offline.ts         # Offline sync queue
│   │   ├── subscription.ts    # Payment/subscription state
│   │   └── ui.ts              # UI state (modals, toasts)
│   ├── composables/
│   │   ├── useOffline.ts      # Offline detection hook
│   │   ├── useSync.ts         # Data sync hook
│   │   ├── useVideo.ts        # Video player hook
│   │   └── useTimer.ts        # Exam timer hook
│   ├── services/
│   │   ├── api.ts             # Axios instance config
│   │   ├── auth.service.ts
│   │   ├── content.service.ts
│   │   ├── quiz.service.ts
│   │   ├── progress.service.ts
│   │   ├── payment.service.ts
│   │   └── sync.service.ts
│   ├── utils/
│   │   ├── storage.ts         # LocalStorage helpers
│   │   ├── indexeddb.ts       # IndexedDB helpers
│   │   ├── formatters.ts      # Date, time, number formatters
│   │   └── validators.ts      # Input validation
│   ├── types/
│   │   ├── user.types.ts
│   │   ├── content.types.ts
│   │   ├── quiz.types.ts
│   │   └── api.types.ts
│   └── assets/
│       ├── styles/
│       │   └── main.css       # Tailwind imports
│       └── images/
├── index.html
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

### 3.2 State Management (Pinia Stores)

#### auth.ts
```typescript
interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Actions: login, logout, register, refreshToken, updateProfile
```

#### content.ts
```typescript
interface ContentState {
  subjects: Subject[];
  currentSubject: Subject | null;
  chapters: Chapter[];
  currentChapter: Chapter | null;
  lessons: Lesson[];
  currentLesson: Lesson | null;
  videoProgress: Record<string, number>; // lessonId -> timestamp
}

// Actions: fetchSubjects, fetchChapters, fetchLessons, updateVideoProgress
```

#### quiz.ts
```typescript
interface QuizState {
  quizzes: Quiz[];
  currentQuiz: Quiz | null;
  answers: Record<string, string>; // questionId -> answerId
  currentQuestionIndex: number;
  score: number | null;
  isSubmitted: boolean;
}

// Actions: startQuiz, answerQuestion, submitQuiz, resetQuiz
```

#### progress.ts
```typescript
interface ProgressState {
  subjectProgress: Record<string, number>; // subjectId -> percentage
  chapterProgress: Record<string, number>;
  lessonProgress: Record<string, boolean>; // lessonId -> completed
  quizScores: QuizScore[];
  examReadiness: ExamReadiness;
  weakAreas: WeakArea[];
  xp: number;
  level: number;
  streak: number;
}

// Actions: updateProgress, calculateReadiness, identifyWeakAreas
```

#### offline.ts
```typescript
interface OfflineState {
  isOnline: boolean;
  syncQueue: SyncAction[];
  downloadedLessons: string[];
  downloadProgress: Record<string, number>;
  lastSyncTimestamp: number;
}

// Actions: queueAction, processQueue, downloadLesson, clearCache
```

### 3.3 PWA Configuration

**manifest.json:**
```json
{
  "name": "EduBF - Exam Preparation",
  "short_name": "EduBF",
  "description": "Prepare for BEPC and BAC exams",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#2563eb",
  "orientation": "portrait",
  "icons": [
    { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
```

### 3.4 Routing Structure

| Route | View | Auth Required |
|-------|------|---------------|
| `/` | HomeView | No |
| `/login` | LoginView | No |
| `/register` | RegisterView | No |
| `/subjects` | SubjectListView | Yes |
| `/subjects/:id` | ChapterListView | Yes |
| `/chapters/:id` | LessonListView | Yes |
| `/lessons/:id` | LessonView | Yes |
| `/quizzes` | QuizListView | Yes |
| `/quizzes/:id` | QuizView | Yes |
| `/exams` | ExamDashboardView | Yes |
| `/exams/:id` | MockExamView | Yes |
| `/progress` | ProgressView | Yes |
| `/subscription` | SubscriptionView | Yes |
| `/admin/*` | AdminViews | Admin Only |

---

## 4. Backend Architecture

### 4.1 Service Structure

```
backend/
├── gateway/                    # API Gateway (optional: Kong/Nginx)
│   └── nginx.conf
├── services/
│   ├── user-service/
│   │   ├── src/
│   │   │   ├── controllers/
│   │   │   │   ├── auth.controller.ts
│   │   │   │   └── user.controller.ts
│   │   │   ├── services/
│   │   │   │   ├── auth.service.ts
│   │   │   │   └── user.service.ts
│   │   │   ├── models/
│   │   │   │   └── user.model.ts
│   │   │   ├── middleware/
│   │   │   │   └── auth.middleware.ts
│   │   │   ├── routes/
│   │   │   │   └── index.ts
│   │   │   └── app.ts
│   │   ├── package.json
│   │   └── Dockerfile
│   ├── content-service/
│   │   ├── src/
│   │   │   ├── controllers/
│   │   │   │   ├── subject.controller.ts
│   │   │   │   ├── chapter.controller.ts
│   │   │   │   └── lesson.controller.ts
│   │   │   ├── services/
│   │   │   ├── models/
│   │   │   └── routes/
│   │   └── Dockerfile
│   ├── quiz-service/
│   │   ├── src/
│   │   │   ├── controllers/
│   │   │   │   ├── quiz.controller.ts
│   │   │   │   └── exam.controller.ts
│   │   │   ├── services/
│   │   │   │   ├── quiz.service.ts
│   │   │   │   ├── exam.service.ts
│   │   │   │   └── scoring.service.ts
│   │   │   └── models/
│   │   └── Dockerfile
│   ├── progress-service/
│   │   ├── src/
│   │   │   ├── controllers/
│   │   │   │   └── progress.controller.ts
│   │   │   ├── services/
│   │   │   │   ├── progress.service.ts
│   │   │   │   ├── analytics.service.ts
│   │   │   │   └── gamification.service.ts
│   │   │   └── models/
│   │   └── Dockerfile
│   ├── payment-service/
│   │   ├── src/
│   │   │   ├── controllers/
│   │   │   │   └── payment.controller.ts
│   │   │   ├── services/
│   │   │   │   ├── subscription.service.ts
│   │   │   │   ├── orange-money.service.ts
│   │   │   │   └── moov-money.service.ts
│   │   │   └── models/
│   │   └── Dockerfile
│   └── notification-service/
│       ├── src/
│       │   ├── controllers/
│       │   ├── services/
│       │   │   ├── push.service.ts
│       │   │   └── reminder.service.ts
│       │   └── jobs/
│       │       └── streak-reminder.job.ts
│       └── Dockerfile
├── shared/
│   ├── types/
│   ├── utils/
│   └── middleware/
├── docker-compose.yml
└── docker-compose.prod.yml
```

### 4.2 Service Communication

**Pattern:** REST over HTTP (synchronous), Message Queue for async tasks

```
┌─────────────────┐     HTTP      ┌─────────────────┐
│  User Service   │◄────────────►│ Progress Service │
└─────────────────┘               └─────────────────┘
         │                                 │
         │                                 │
         ▼                                 ▼
┌─────────────────────────────────────────────────────┐
│               Redis (Pub/Sub + Cache)               │
└─────────────────────────────────────────────────────┘
         │                                 │
         ▼                                 ▼
┌─────────────────┐               ┌─────────────────┐
│ Payment Service │               │ Notif Service   │
└─────────────────┘               └─────────────────┘
```

### 4.3 API Gateway Configuration

**Rate Limiting:**
- Anonymous: 100 requests/minute
- Authenticated: 500 requests/minute
- Admin: 2000 requests/minute

**Route Mapping:**
| Path | Service |
|------|---------|
| `/api/v1/auth/*` | User Service |
| `/api/v1/users/*` | User Service |
| `/api/v1/subjects/*` | Content Service |
| `/api/v1/chapters/*` | Content Service |
| `/api/v1/lessons/*` | Content Service |
| `/api/v1/quizzes/*` | Quiz Service |
| `/api/v1/exams/*` | Quiz Service |
| `/api/v1/progress/*` | Progress Service |
| `/api/v1/subscriptions/*` | Payment Service |
| `/api/v1/payments/*` | Payment Service |

---

## 5. Database Design

### 5.1 Content Model

```
SUBJECT (e.g., Mathematics)
    │
    └── COURSE (e.g., "Algebra for BEPC")
            │   - Created by Teacher
            │   - Approved by Admin
            │   - Students ENROLL to access
            │
            └── CHAPTER (e.g., "Linear Equations")
                    │
                    └── LESSON (Video-based)
                            - Video content
                            - Text summary
                            - Quiz (optional)
```

### 5.2 Entity Relationship Diagram

```
┌──────────────┐       ┌──────────────┐       ┌──────────────┐
│    users     │       │   subjects   │       │   courses    │
├──────────────┤       ├──────────────┤       ├──────────────┤
│ id (PK)      │       │ id (PK)      │       │ id (PK)      │
│ email        │       │ name         │       │ subject_id(FK)│
│ phone        │       │ description  │       │ teacher_id(FK)│
│ password_hash│       │ icon_url     │       │ title        │
│ first_name   │       │ exam_type    │       │ description  │
│ last_name    │       │ order_index  │       │ thumbnail_url│
│ role         │       │ created_at   │       │ status       │
│ xp_points    │       └──────┬───────┘       │ approved_by  │
│ level        │              │               │ approved_at  │
│ streak_days  │              │               │ created_at   │
│ is_active    │              │               └──────┬───────┘
│ created_at   │              │                      │
│ updated_at   │              │                      │
└──────┬───────┘              │               ┌──────┴───────┐
       │                      │               │   chapters   │
       │                      │               ├──────────────┤
       │                      │               │ id (PK)      │
       │                      │               │ course_id(FK)│
       │                      │               │ name         │
       │                      │               │ order_index  │
       │                      │               │ created_at   │
       │                      │               └──────┬───────┘
       │                      │                      │
       ▼                      │                      ▼
┌──────────────┐              │              ┌──────────────┐
│ enrollments  │              │              │   lessons    │
├──────────────┤              │              ├──────────────┤
│ id (PK)      │              │              │ id (PK)      │
│ user_id (FK) │              │              │ chapter_id(FK)│
│ course_id(FK)│              │              │ title        │
│ enrolled_at  │              │              │ video_url    │
│ completed_at │              │              │ duration     │
│ progress_pct │              │              │ content_text │
│ created_at   │              │              │ order_index  │
└──────────────┘              │              │ created_at   │
                              │              └──────┬───────┘
       ┌──────────────────────┘                     │
       │                                            │
       ▼                                            ▼
┌──────────────┐       ┌──────────────┐     ┌──────────────┐
│subscriptions │       │   quizzes    │     │  questions   │
├──────────────┤       ├──────────────┤     ├──────────────┤
│ id (PK)      │       │ id (PK)      │     │ id (PK)      │
│ user_id (FK) │       │ lesson_id(FK)│     │ quiz_id (FK) │
│ plan_type    │       │ course_id(FK)│     │ text         │
│ status       │       │ title        │     │ explanation  │
│ amount       │       │ is_mock_exam │     │ order_index  │
│ start_date   │       │ time_limit   │     │ created_at   │
│ end_date     │       │ pass_score   │     └──────┬───────┘
│ payment_ref  │       │ created_at   │            │
│ created_at   │       └──────────────┘            ▼
└──────────────┘                           ┌──────────────┐
                                           │   answers    │
       ┌───────────────────────────────────├──────────────┤
       │                                   │ id (PK)      │
       │                                   │ question_id  │
       │                                   │ text         │
       │                                   │ is_correct   │
       │                                   │ order_index  │
       │                                   └──────────────┘
       │
       ▼
┌──────────────┐       ┌──────────────┐     ┌──────────────┐
│user_progress │       │quiz_attempts │     │lesson_qa     │
├──────────────┤       ├──────────────┤     ├──────────────┤
│ id (PK)      │       │ id (PK)      │     │ id (PK)      │
│ user_id (FK) │       │ user_id (FK) │     │ lesson_id(FK)│
│ lesson_id(FK)│       │ quiz_id (FK) │     │ user_id (FK) │
│ completed    │       │ score        │     │ question     │
│ video_pos    │       │ total_qs     │     │ answer       │
│ completed_at │       │ passed       │     │ answered_by  │
│ created_at   │       │ started_at   │     │ created_at   │
└──────────────┘       │ completed_at │     └──────────────┘
                       │ answers_json │
                       └──────────────┘
```

### 5.3 Table Definitions

#### users
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE,
    phone VARCHAR(20) UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    role VARCHAR(20) DEFAULT 'student' CHECK (role IN ('student', 'teacher', 'admin', 'super_admin')),
    xp_points INTEGER DEFAULT 0,
    level INTEGER DEFAULT 1 CHECK (level BETWEEN 1 AND 5),
    streak_days INTEGER DEFAULT 0,
    last_activity_date DATE,
    fcm_token VARCHAR(255),
    is_active BOOLEAN DEFAULT true,
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_phone ON users(phone);
CREATE INDEX idx_users_role ON users(role);
```

#### subjects
```sql
CREATE TABLE subjects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    name_fr VARCHAR(100) NOT NULL,
    description TEXT,
    icon_url VARCHAR(500),
    exam_type VARCHAR(20) CHECK (exam_type IN ('BEPC', 'BAC', 'BOTH')),
    order_index INTEGER NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW()
);
```

#### courses
```sql
CREATE TABLE courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    subject_id UUID NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    teacher_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(300) NOT NULL,
    title_fr VARCHAR(300) NOT NULL,
    description TEXT,
    thumbnail_url VARCHAR(500),
    exam_type VARCHAR(20) CHECK (exam_type IN ('BEPC', 'BAC', 'BOTH')),
    status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft', 'pending', 'approved', 'rejected', 'archived')),
    approved_by UUID REFERENCES users(id),
    approved_at TIMESTAMP,
    rejection_reason TEXT,
    is_featured BOOLEAN DEFAULT false,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_courses_subject ON courses(subject_id);
CREATE INDEX idx_courses_teacher ON courses(teacher_id);
CREATE INDEX idx_courses_status ON courses(status);
CREATE INDEX idx_courses_approved ON courses(status) WHERE status = 'approved';
```

#### enrollments
```sql
CREATE TABLE enrollments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    enrolled_at TIMESTAMP DEFAULT NOW(),
    completed_at TIMESTAMP,
    progress_percentage INTEGER DEFAULT 0 CHECK (progress_percentage BETWEEN 0 AND 100),
    last_accessed_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(user_id, course_id)
);

CREATE INDEX idx_enrollments_user ON enrollments(user_id);
CREATE INDEX idx_enrollments_course ON enrollments(course_id);
CREATE INDEX idx_enrollments_user_active ON enrollments(user_id) WHERE completed_at IS NULL;
```

#### chapters
```sql
CREATE TABLE chapters (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    name VARCHAR(200) NOT NULL,
    name_fr VARCHAR(200) NOT NULL,
    description TEXT,
    order_index INTEGER NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_chapters_course ON chapters(course_id);
```

#### lessons
```sql
CREATE TABLE lessons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    chapter_id UUID NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
    title VARCHAR(300) NOT NULL,
    title_fr VARCHAR(300) NOT NULL,
    video_url VARCHAR(500),
    video_duration INTEGER, -- seconds
    thumbnail_url VARCHAR(500),
    content_text TEXT,
    order_index INTEGER NOT NULL,
    is_premium BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_lessons_chapter ON lessons(chapter_id);
```

#### quizzes
```sql
CREATE TABLE quizzes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lesson_id UUID REFERENCES lessons(id) ON DELETE SET NULL,
    subject_id UUID REFERENCES subjects(id) ON DELETE CASCADE,
    title VARCHAR(300) NOT NULL,
    is_mock_exam BOOLEAN DEFAULT false,
    exam_type VARCHAR(20) CHECK (exam_type IN ('BEPC', 'BAC')),
    time_limit INTEGER, -- minutes, NULL for no limit
    pass_score INTEGER DEFAULT 60, -- percentage
    question_count INTEGER NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_quizzes_lesson ON quizzes(lesson_id);
CREATE INDEX idx_quizzes_mock ON quizzes(is_mock_exam);
```

#### questions
```sql
CREATE TABLE questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    quiz_id UUID NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
    text TEXT NOT NULL,
    explanation TEXT,
    order_index INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_questions_quiz ON questions(quiz_id);
```

#### answers
```sql
CREATE TABLE answers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question_id UUID NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
    text TEXT NOT NULL,
    is_correct BOOLEAN DEFAULT false,
    order_index INTEGER NOT NULL
);

CREATE INDEX idx_answers_question ON answers(question_id);
```

#### subscriptions
```sql
CREATE TABLE subscriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    plan_type VARCHAR(20) DEFAULT 'monthly',
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'cancelled', 'expired')),
    amount INTEGER NOT NULL, -- in FCFA
    payment_method VARCHAR(20) CHECK (payment_method IN ('orange_money', 'moov_money')),
    payment_reference VARCHAR(100),
    start_date TIMESTAMP,
    end_date TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_subscriptions_user ON subscriptions(user_id);
CREATE INDEX idx_subscriptions_status ON subscriptions(status);
```

#### user_progress
```sql
CREATE TABLE user_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    lesson_id UUID NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
    completed BOOLEAN DEFAULT false,
    video_position INTEGER DEFAULT 0, -- seconds
    completed_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(user_id, lesson_id)
);

CREATE INDEX idx_progress_user ON user_progress(user_id);
```

#### quiz_attempts
```sql
CREATE TABLE quiz_attempts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    quiz_id UUID NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
    score INTEGER NOT NULL,
    total_questions INTEGER NOT NULL,
    passed BOOLEAN NOT NULL,
    answers_json JSONB, -- { questionId: answerId }
    started_at TIMESTAMP NOT NULL,
    completed_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_attempts_user ON quiz_attempts(user_id);
CREATE INDEX idx_attempts_quiz ON quiz_attempts(quiz_id);
```

### 5.4 Caching Strategy (Redis)

| Key Pattern | TTL | Purpose |
|-------------|-----|---------|
| `session:{userId}` | 24h | JWT session data |
| `user:{userId}` | 1h | User profile cache |
| `subjects:all` | 24h | Subject list |
| `courses:approved` | 1h | All published courses |
| `courses:subject:{subjectId}` | 1h | Courses per subject |
| `course:{courseId}` | 24h | Course details |
| `enrollments:{userId}` | 5m | User's enrolled courses |
| `chapters:{courseId}` | 24h | Chapters per course |
| `lessons:{chapterId}` | 24h | Lessons per chapter |
| `quiz:{quizId}` | 24h | Quiz with questions |
| `progress:{userId}:{courseId}` | 5m | User progress per course |
| `leaderboard:weekly` | 1h | Top 10 weekly XP |

---

## 6. API Design

### 6.1 Authentication Endpoints

```
POST   /api/v1/auth/register
       Body: { email?, phone?, password, firstName, lastName }
       Response: { user, token }

POST   /api/v1/auth/login
       Body: { email/phone, password }
       Response: { user, token }

POST   /api/v1/auth/refresh
       Header: Authorization: Bearer {refreshToken}
       Response: { token }

POST   /api/v1/auth/logout
       Header: Authorization: Bearer {token}
       Response: { success: true }

POST   /api/v1/auth/forgot-password
       Body: { email/phone }
       Response: { message }
```

### 6.2 Course Endpoints

```
GET    /api/v1/courses
       Query: ?subjectId=&examType=&search=&page=&limit=
       Response: { data: Course[], total: number, page: number }
       Note: Returns only APPROVED courses for students

GET    /api/v1/courses/:id
       Response: Course (with chapters summary)

GET    /api/v1/courses/:id/chapters
       Response: { data: Chapter[], total: number }

POST   /api/v1/courses (Teacher only)
       Body: { subjectId, title, titleFr, description, examType }
       Response: Course (status: draft)

PUT    /api/v1/courses/:id (Owner Teacher only)
       Body: { title, titleFr, description, ... }
       Response: Course

POST   /api/v1/courses/:id/submit (Teacher only)
       Response: Course (status: pending)

POST   /api/v1/courses/:id/approve (Admin only)
       Response: Course (status: approved)

POST   /api/v1/courses/:id/reject (Admin only)
       Body: { reason: string }
       Response: Course (status: rejected)
```

### 6.3 Enrollment Endpoints

```
GET    /api/v1/enrollments
       Response: { data: Enrollment[], total: number }
       Note: Returns current user's enrolled courses

GET    /api/v1/enrollments/:courseId
       Response: Enrollment (with progress details)

POST   /api/v1/enrollments
       Body: { courseId: string }
       Response: Enrollment
       Note: Requires active subscription for premium courses

DELETE /api/v1/enrollments/:courseId
       Response: { success: true }
       Note: Unenroll from course (progress preserved)

GET    /api/v1/enrollments/:courseId/progress
       Response: { percentage, chaptersCompleted, lessonsCompleted, lastAccessedAt }
```

### 6.4 Content Endpoints

```
GET    /api/v1/subjects
       Response: { data: Subject[], total: number }

GET    /api/v1/subjects/:id
       Response: Subject (with course count)

GET    /api/v1/chapters/:id
       Response: Chapter

GET    /api/v1/chapters/:id/lessons
       Response: { data: Lesson[], total: number }
       Note: Requires enrollment in parent course

GET    /api/v1/lessons/:id
       Response: Lesson (with video URL)
       Note: Requires enrollment in parent course

GET    /api/v1/lessons/:id/download
       Response: { videoUrl, expiresAt } (signed URL for offline)
       Note: Requires enrollment in parent course
```

### 6.5 Quiz Endpoints

```
GET    /api/v1/quizzes
       Query: ?lessonId=&isExam=
       Response: { data: Quiz[], total: number }

GET    /api/v1/quizzes/:id
       Response: Quiz (with questions, without correct answers)

POST   /api/v1/quizzes/:id/start
       Response: { attemptId, questions, startedAt }

POST   /api/v1/quizzes/:id/submit
       Body: { attemptId, answers: { questionId: answerId } }
       Response: { score, passed, results: QuestionResult[] }

GET    /api/v1/exams
       Query: ?examType=BEPC|BAC
       Response: { data: MockExam[], total: number }

GET    /api/v1/exams/:id/results
       Response: { attempts: QuizAttempt[] }
```

### 6.6 Progress Endpoints

```
GET    /api/v1/progress
       Response: { subjects: SubjectProgress[], overall: number }

GET    /api/v1/progress/dashboard
       Response: { readinessScore, weakAreas, daysUntilExam, streak }

POST   /api/v1/progress/lessons/:id
       Body: { videoPosition?, completed? }
       Response: { updated: true }

GET    /api/v1/progress/weak-areas
       Response: { areas: WeakArea[] }
```

### 6.7 Subscription Endpoints

```
GET    /api/v1/subscriptions/plans
       Response: { plans: Plan[] }

GET    /api/v1/subscriptions/current
       Response: Subscription | null

POST   /api/v1/subscriptions/initiate
       Body: { planId, paymentMethod: 'orange_money' | 'moov_money', phone }
       Response: { paymentUrl, reference }

POST   /api/v1/subscriptions/callback (webhook)
       Body: { reference, status, transactionId }
       Response: { received: true }

GET    /api/v1/subscriptions/:id/status
       Response: { status, expiresAt }
```

### 6.8 Q&A Endpoints

```
GET    /api/v1/lessons/:id/questions
       Response: { data: QA[], total: number }

POST   /api/v1/lessons/:id/questions
       Body: { question: string }
       Response: QA

POST   /api/v1/questions/:id/answer (teacher only)
       Body: { answer: string }
       Response: QA
```

### 6.9 Error Response Format

```json
{
  "error": "Human-readable error message",
  "code": "ERROR_CODE",
  "details": {} // optional additional info
}
```

**Error Codes:**
| Code | HTTP Status | Description |
|------|-------------|-------------|
| `AUTH_INVALID_CREDENTIALS` | 401 | Wrong email/password |
| `AUTH_TOKEN_EXPIRED` | 401 | JWT expired |
| `AUTH_UNAUTHORIZED` | 403 | No permission |
| `RESOURCE_NOT_FOUND` | 404 | Entity not found |
| `VALIDATION_ERROR` | 400 | Invalid input |
| `SUBSCRIPTION_REQUIRED` | 402 | Premium content |
| `PAYMENT_FAILED` | 402 | Payment processing error |
| `RATE_LIMITED` | 429 | Too many requests |
| `SERVER_ERROR` | 500 | Internal error |

---

## 7. Offline & Sync Strategy

### 7.1 IndexedDB Schema

```javascript
const dbSchema = {
  name: 'EduBF',
  version: 1,
  stores: {
    subjects: { keyPath: 'id', indexes: ['examType'] },
    chapters: { keyPath: 'id', indexes: ['subjectId'] },
    lessons: { keyPath: 'id', indexes: ['chapterId'] },
    lessonContent: { keyPath: 'lessonId' }, // video blob + text
    quizzes: { keyPath: 'id', indexes: ['lessonId', 'isExam'] },
    progress: { keyPath: 'lessonId' },
    syncQueue: { keyPath: 'id', autoIncrement: true },
    userState: { keyPath: 'key' } // auth token, preferences
  }
};
```

### 7.2 Sync Queue Structure

```typescript
interface SyncAction {
  id: number;
  type: 'UPDATE_PROGRESS' | 'SUBMIT_QUIZ' | 'POST_QUESTION';
  endpoint: string;
  method: 'POST' | 'PUT' | 'PATCH';
  payload: any;
  retryCount: number;
  createdAt: number;
  status: 'pending' | 'processing' | 'failed';
}
```

### 7.3 Sync Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    OFFLINE ACTION                           │
│  1. User completes lesson / submits quiz / asks question   │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                  UPDATE LOCAL STATE                         │
│  2. Update IndexedDB immediately (optimistic update)       │
│  3. Add action to syncQueue                                │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                  CHECK CONNECTIVITY                         │
│  4. If online → process queue immediately                  │
│     If offline → wait for online event                     │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   PROCESS QUEUE                             │
│  5. For each action in queue (FIFO):                       │
│     - Set status = 'processing'                            │
│     - Make API call                                        │
│     - On success: remove from queue                        │
│     - On failure: increment retryCount                     │
│     - If retryCount > 3: mark as 'failed', notify user     │
└─────────────────────────────────────────────────────────────┘
```

### 7.4 Download Manager

**Download Priority:**
1. Lesson metadata (text content)
2. Video file (background download)
3. Associated quiz

**Storage Limits:**
- Max cached lessons: 20
- Max storage: 150MB
- Auto-cleanup: LRU when exceeding limit

```typescript
interface DownloadJob {
  lessonId: string;
  status: 'queued' | 'downloading' | 'completed' | 'failed';
  progress: number; // 0-100
  totalSize: number;
  downloadedSize: number;
  startedAt: number;
}
```

### 7.5 Service Worker Strategy

```javascript
// Cache strategies by route
const cacheStrategies = {
  // App shell - cache first
  '/': 'cache-first',
  '/index.html': 'cache-first',
  '/assets/*': 'cache-first',

  // API data - network first with cache fallback
  '/api/v1/subjects': 'network-first',
  '/api/v1/chapters/*': 'network-first',
  '/api/v1/lessons/*': 'network-first',

  // Videos - cache only (explicitly downloaded)
  '/videos/*': 'cache-only',

  // User-specific - network only
  '/api/v1/auth/*': 'network-only',
  '/api/v1/subscriptions/*': 'network-only'
};
```

---

## 8. Payment Integration

### 8.1 Payment Flow

```
┌──────────┐     ┌──────────┐     ┌──────────────┐     ┌─────────────┐
│  Client  │     │ Backend  │     │Payment Service│    │Orange/Moov  │
└────┬─────┘     └────┬─────┘     └──────┬───────┘     └──────┬──────┘
     │                │                   │                    │
     │ 1. Select Plan │                   │                    │
     │───────────────►│                   │                    │
     │                │                   │                    │
     │                │ 2. Create Order   │                    │
     │                │──────────────────►│                    │
     │                │                   │                    │
     │                │                   │ 3. Init Payment    │
     │                │                   │───────────────────►│
     │                │                   │                    │
     │                │                   │ 4. Payment URL     │
     │                │                   │◄───────────────────│
     │                │                   │                    │
     │ 5. Redirect to │                   │                    │
     │    Payment     │                   │                    │
     │◄───────────────│                   │                    │
     │                │                   │                    │
     │ 6. User Pays   │                   │                    │
     │────────────────────────────────────────────────────────►│
     │                │                   │                    │
     │                │                   │ 7. Webhook         │
     │                │                   │◄───────────────────│
     │                │                   │                    │
     │                │ 8. Activate Sub   │                    │
     │                │◄──────────────────│                    │
     │                │                   │                    │
     │ 9. Confirmation│                   │                    │
     │◄───────────────│                   │                    │
```

### 8.2 Subscription Plans

| Plan | Price (FCFA) | Duration | Features |
|------|--------------|----------|----------|
| Monthly | 5,000 | 30 days | All content, mock exams, Q&A |

### 8.3 Payment States

```typescript
enum PaymentStatus {
  PENDING = 'pending',      // Awaiting user action
  PROCESSING = 'processing', // Payment in progress
  COMPLETED = 'completed',   // Payment successful
  FAILED = 'failed',         // Payment failed
  CANCELLED = 'cancelled',   // User cancelled
  REFUNDED = 'refunded'      // Refund processed
}
```

### 8.4 Webhook Handling

```typescript
// Orange Money webhook payload
interface OrangeMoneyWebhook {
  transactionId: string;
  reference: string;
  status: 'SUCCESS' | 'FAILED' | 'PENDING';
  amount: number;
  currency: 'XOF';
  timestamp: string;
  signature: string; // HMAC verification
}
```

**Webhook Security:**
- Verify HMAC signature
- Validate amount matches order
- Idempotency check (prevent double-processing)
- Log all webhooks for audit

---

## 9. Security Architecture

### 9.1 Authentication Flow

```
┌─────────────────────────────────────────────────────────────┐
│                      JWT AUTHENTICATION                      │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  1. Login Request                                           │
│     POST /auth/login { email, password }                    │
│                                                             │
│  2. Server validates credentials                            │
│     - Check password hash (bcrypt, cost=12)                 │
│     - Generate access token (15min expiry)                  │
│     - Generate refresh token (7 day expiry)                 │
│                                                             │
│  3. Response                                                │
│     { accessToken, refreshToken, user }                     │
│                                                             │
│  4. Client stores tokens                                    │
│     - accessToken: Memory (Pinia store)                     │
│     - refreshToken: HttpOnly cookie or secure storage       │
│                                                             │
│  5. Subsequent requests                                     │
│     Header: Authorization: Bearer {accessToken}             │
│                                                             │
│  6. Token refresh (before expiry)                           │
│     POST /auth/refresh with refreshToken                    │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 9.2 JWT Structure

```javascript
// Access Token Payload
{
  sub: "user-uuid",
  email: "user@example.com",
  role: "student",
  iat: 1704456000,
  exp: 1704456900 // 15 minutes
}

// Refresh Token Payload
{
  sub: "user-uuid",
  type: "refresh",
  iat: 1704456000,
  exp: 1705060800 // 7 days
}
```

### 9.3 Role Hierarchy

```
SUPER_ADMIN ─► Full system control
     │
     ▼
   ADMIN ─────► Platform management
     │
     ▼
  TEACHER ────► Content creation
     │
     ▼
  STUDENT ────► Learning access
```

### 9.4 Authorization Matrix

| Resource | Student | Teacher | Admin | Super Admin |
|----------|---------|---------|-------|-------------|
| View lessons | ✓ (if subscribed) | ✓ | ✓ | ✓ |
| Take quizzes | ✓ | ✓ | ✓ | ✓ |
| View own progress | ✓ | ✓ | ✓ | ✓ |
| Ask questions | ✓ | ✓ | ✓ | ✓ |
| Answer questions | ✗ | ✓ | ✓ | ✓ |
| Create/edit content | ✗ | ✓ | ✓ | ✓ |
| Approve content | ✗ | ✗ | ✓ | ✓ |
| Manage teachers | ✗ | ✗ | ✓ | ✓ |
| View all students | ✗ | ✗ | ✓ | ✓ |
| View analytics | ✗ | ✗ | ✓ | ✓ |
| Extend subscriptions | ✗ | ✗ | ✓ | ✓ |
| Manage admins | ✗ | ✗ | ✗ | ✓ |
| Process refunds | ✗ | ✗ | ✗ | ✓ |
| Configure payments | ✗ | ✗ | ✗ | ✓ |
| System settings | ✗ | ✗ | ✗ | ✓ |
| Manage backups | ✗ | ✗ | ✗ | ✓ |
| API key management | ✗ | ✗ | ✗ | ✓ |
| User impersonation | ✗ | ✗ | ✗ | ✓ |

### 9.5 Security Measures

| Threat | Mitigation |
|--------|------------|
| **XSS** | Content Security Policy, input sanitization, Vue auto-escaping |
| **CSRF** | SameSite cookies, CSRF tokens for state-changing operations |
| **SQL Injection** | Parameterized queries (TypeORM/Prisma) |
| **Brute Force** | Rate limiting, account lockout after 5 failed attempts |
| **Data Breach** | Passwords hashed with bcrypt, PII encrypted at rest |
| **Man-in-Middle** | HTTPS only, HSTS header |
| **Token Theft** | Short-lived access tokens, token rotation |

### 9.6 Data Protection

- **Passwords:** bcrypt with cost factor 12
- **PII fields:** AES-256 encryption at rest
- **API keys:** Environment variables, never in code
- **Logs:** No sensitive data in logs (PII redacted)

---

## 10. Infrastructure & Deployment

### 10.1 Cloud Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         CLOUDFLARE                          │
│                    (CDN + DDoS Protection)                  │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    LOAD BALANCER (ALB)                      │
│                    SSL Termination                          │
└─────────────────────────────────────────────────────────────┘
                              │
              ┌───────────────┼───────────────┐
              ▼               ▼               ▼
┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐
│   App Server 1  │ │   App Server 2  │ │   App Server 3  │
│   (Auto-scale)  │ │   (Auto-scale)  │ │   (Auto-scale)  │
└─────────────────┘ └─────────────────┘ └─────────────────┘
              │               │               │
              └───────────────┼───────────────┘
                              │
              ┌───────────────┼───────────────┐
              ▼               ▼               ▼
┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐
│   PostgreSQL    │ │     Redis       │ │    S3 Bucket    │
│   (Primary +    │ │   (Cluster)     │ │   (Videos)      │
│    Replica)     │ │                 │ │                 │
└─────────────────┘ └─────────────────┘ └─────────────────┘
```

### 10.2 Environment Configuration

| Environment | Purpose | Scale |
|-------------|---------|-------|
| Development | Local development | 1 instance |
| Staging | QA and testing | 1 instance |
| Production | Live users | Auto-scale (2-10) |

### 10.3 CI/CD Pipeline

```
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│   Push   │───►│  Build   │───►│   Test   │───►│  Deploy  │
│  to Git  │    │  Docker  │    │  Suite   │    │  to Env  │
└──────────┘    └──────────┘    └──────────┘    └──────────┘
     │               │               │               │
     │               │               │               │
     ▼               ▼               ▼               ▼
  GitHub         Docker          Jest/Vitest      AWS ECS
  Actions        Registry        E2E Tests        or K8s
```

**Pipeline Steps:**
1. Code push triggers GitHub Actions
2. Run linting (ESLint, Prettier)
3. Run unit tests (Vitest)
4. Build Docker images
5. Run integration tests
6. Push to container registry
7. Deploy to staging (automatic)
8. Deploy to production (manual approval)

### 10.4 Monitoring Stack

| Tool | Purpose |
|------|---------|
| **Prometheus** | Metrics collection |
| **Grafana** | Dashboards and visualization |
| **Sentry** | Error tracking and alerting |
| **AWS CloudWatch** | Infrastructure logs |
| **Uptime Robot** | External availability monitoring |

### 10.5 Key Metrics to Monitor

| Metric | Alert Threshold |
|--------|-----------------|
| API response time (P95) | >500ms |
| Error rate | >1% |
| CPU utilization | >80% |
| Memory utilization | >85% |
| Database connections | >80% of pool |
| Video streaming errors | >5% |
| Payment failure rate | >10% |

---

## 11. Performance Optimization

### 11.1 Video Streaming Strategy

**Encoding Presets:**
| Quality | Resolution | Bitrate | Use Case |
|---------|------------|---------|----------|
| Low | 360p | 500 kbps | 2G network |
| Medium | 480p | 1 Mbps | 3G network (default) |
| High | 720p | 2.5 Mbps | WiFi only |

**Delivery:**
- HLS (HTTP Live Streaming) for adaptive bitrate
- 10-second segments for quick start
- CDN edge caching (Cloudflare)
- Signed URLs for premium content (24h expiry)

### 11.2 Image Optimization

| Type | Format | Max Size | Lazy Load |
|------|--------|----------|-----------|
| Thumbnails | WebP | 50KB | Yes |
| Icons | SVG | 5KB | No |
| Lesson images | WebP | 100KB | Yes |
| User avatars | WebP | 20KB | Yes |

### 11.3 API Optimization

- **Compression:** gzip/brotli on all responses
- **Pagination:** Default 20 items, max 100
- **Field selection:** `?fields=id,title,thumbnail`
- **Caching headers:** `Cache-Control: max-age=3600`
- **ETags:** For conditional requests

### 11.4 Frontend Bundle Optimization

| Technique | Expected Savings |
|-----------|------------------|
| Code splitting (routes) | ~40% initial load |
| Tree shaking | ~20% bundle size |
| Dynamic imports (video player) | ~100KB |
| CSS purging (Tailwind) | ~90% CSS size |
| Image lazy loading | ~50% initial images |

**Target Bundle Sizes:**
- Initial JS: <150KB (gzipped)
- Initial CSS: <30KB (gzipped)
- Total initial load: <200KB

---

## 12. Non-Functional Requirements

### 12.1 Scalability

| Metric | Year 1 Target | Year 2 Target |
|--------|---------------|---------------|
| Concurrent users | 1,000 | 10,000 |
| Registered users | 10,000 | 100,000 |
| Daily active users | 2,000 | 20,000 |
| Video streams/day | 5,000 | 50,000 |

**Scaling Strategy:**
- Horizontal scaling for app servers (auto-scale)
- Read replicas for database
- Redis cluster for caching
- CDN for static assets and videos

### 12.2 Availability

| Target | Value |
|--------|-------|
| Uptime SLA | 99.5% |
| Max planned downtime | 4 hours/month |
| RTO (Recovery Time) | 1 hour |
| RPO (Recovery Point) | 15 minutes |

### 12.3 Backup Strategy

| Data | Frequency | Retention |
|------|-----------|-----------|
| PostgreSQL | Daily full, hourly incremental | 30 days |
| Redis | Daily snapshot | 7 days |
| User uploads | Immediate replication | Indefinite |
| Logs | Daily rotation | 90 days |

### 12.4 Disaster Recovery

1. **Database:** Multi-AZ deployment with automatic failover
2. **Application:** Blue-green deployment for zero-downtime updates
3. **Storage:** Cross-region replication for S3 buckets
4. **DNS:** Failover routing to backup region

### 12.5 Compliance

| Requirement | Implementation |
|-------------|----------------|
| Data privacy | User consent for data collection, right to deletion |
| Payment security | PCI-DSS compliant payment providers |
| Age verification | Parental consent for users <16 (future) |
| Accessibility | WCAG 2.1 AA compliance target |

---

## Appendix A: Glossary

| Term | Definition |
|------|------------|
| BEPC | Brevet d'Études du Premier Cycle (middle school exam) |
| BAC | Baccalauréat (high school graduation exam) |
| FCFA | West African CFA franc (currency) |
| PWA | Progressive Web Application |
| HLS | HTTP Live Streaming |
| XP | Experience Points (gamification) |

---

## Appendix B: Reference Documents

- PRD_LEAN.md - Product Requirements Document
- design-knowledge-base.json - UI/UX Design Guidelines
- API Documentation (to be generated)
- Database Migration Scripts (to be created)

---

*Document maintained by: Engineering Team*
*Last updated: January 5, 2026*
