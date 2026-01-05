# EduBF - Development Roadmap

**Version:** 1.0
**Date:** January 5, 2026
**Duration:** 6 Months (26 Weeks)
**Reference Documents:** PRD_LEAN.md, HLD.md, LLD.md, USER_STORIES.md, DESIGN_SYSTEM.md

---

## Table of Contents
1. [Executive Summary](#1-executive-summary)
2. [Development Phases Overview](#2-development-phases-overview)
3. [Phase 0: Project Setup (Week 1)](#3-phase-0-project-setup-week-1)
4. [Phase 1: Core Learning Loop (Weeks 2-8)](#4-phase-1-core-learning-loop-weeks-2-8)
5. [Phase 2: Exam Preparation (Weeks 9-12)](#5-phase-2-exam-preparation-weeks-9-12)
6. [Phase 3: Monetization (Weeks 13-16)](#6-phase-3-monetization-weeks-13-16)
7. [Phase 4: Optimization (Weeks 17-20)](#7-phase-4-optimization-weeks-17-20)
8. [Phase 5: Expansion (Weeks 21-24)](#8-phase-5-expansion-weeks-21-24)
9. [Phase 6: Polish & Launch (Weeks 25-26)](#9-phase-6-polish--launch-weeks-25-26)
10. [Technical Setup Requirements](#10-technical-setup-requirements)
11. [Team Structure](#11-team-structure)
12. [Definition of Done](#12-definition-of-done)
13. [Risk Management](#13-risk-management)
14. [Quality Gates](#14-quality-gates)
15. [Appendices](#15-appendices)

---

## 1. Executive Summary

### 1.1 Project Goal
Build a mobile-first PWA e-learning platform for students in Burkina Faso to prepare for BEPC and BAC examinations, with offline support targeting low-end Android devices on 2G/3G networks.

### 1.2 Success Criteria
| Metric | Target |
|--------|--------|
| Mock Exam Pass Rate | >60% of attempts |
| Lesson Completion Rate | >50% of started lessons |
| D7 Retention | 40% |
| D30 Retention | 25% |
| Offline Usage | 30% of sessions |

### 1.3 Technical Constraints
| Constraint | Requirement |
|------------|-------------|
| Target Devices | Android 8.0+, iOS 14+, 2GB RAM |
| Network | 2G/3G with frequent disconnections |
| Data Budget | <50MB per learning session |
| App Footprint | <200MB total storage |
| App Launch | <3 seconds |
| API Response | <500ms (P95) |

### 1.4 User Roles
```
SUPER ADMIN → Full system control
     ↓
   ADMIN → Platform management, content approval
     ↓
  TEACHER → Content creation, Q&A
     ↓
  STUDENT → Learning, quizzes, exams
```

---

## 2. Development Phases Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          6-MONTH DEVELOPMENT TIMELINE                        │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  Week 1        Weeks 2-8       Weeks 9-12      Weeks 13-16                 │
│  ┌─────┐      ┌─────────┐     ┌─────────┐     ┌─────────┐                  │
│  │SETUP│─────►│ PHASE 1 │────►│ PHASE 2 │────►│ PHASE 3 │                  │
│  │     │      │  CORE   │     │  EXAM   │     │ PAYMENT │                  │
│  └─────┘      │ LEARNING│     │  PREP   │     │         │                  │
│               └─────────┘     └─────────┘     └─────────┘                  │
│                                                    │                        │
│               ┌─────────────────────────────────────┘                       │
│               │                                                             │
│               ▼                                                             │
│          Weeks 17-20      Weeks 21-24      Weeks 25-26                     │
│          ┌─────────┐     ┌─────────┐     ┌─────────┐                       │
│          │ PHASE 4 │────►│ PHASE 5 │────►│ PHASE 6 │                       │
│          │OPTIMIZE │     │ EXPAND  │     │ LAUNCH  │                       │
│          └─────────┘     └─────────┘     └─────────┘                       │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Phase Summary

| Phase | Duration | Focus | Key Deliverables |
|-------|----------|-------|------------------|
| 0 | Week 1 | Setup | Dev environment, CI/CD, architecture |
| 1 | Weeks 2-8 | Core Learning | Auth, courses, enrollment, lessons, quizzes, progress |
| 2 | Weeks 9-12 | Exam Prep | Mock exams, readiness dashboard, weak areas |
| 3 | Weeks 13-16 | Monetization | Subscription plans, Orange/Moov Money integration |
| 4 | Weeks 17-20 | Optimization | Offline support, downloads, XP system, notifications |
| 5 | Weeks 21-24 | Expansion | Teacher tools, admin dashboard, content management |
| 6 | Weeks 25-26 | Launch | Bug fixes, performance tuning, deployment |

---

## 3. Phase 0: Project Setup (Week 1)

### 3.1 Objectives
- Establish development environment
- Set up CI/CD pipeline
- Create project scaffolding
- Define coding standards

### 3.2 Sprint 0 Tasks

#### Infrastructure Setup
| Task ID | Task | Owner | Priority | Story Points |
|---------|------|-------|----------|--------------|
| S0-001 | Set up Git repository and branching strategy | DevOps | Critical | 1 |
| S0-002 | Configure GitHub Actions CI/CD pipeline | DevOps | Critical | 3 |
| S0-003 | Set up development, staging, and production environments | DevOps | Critical | 5 |
| S0-004 | Configure PostgreSQL database (development) | Backend | Critical | 2 |
| S0-005 | Configure Redis instance (development) | Backend | Critical | 1 |
| S0-006 | Set up AWS S3 / Cloudflare R2 for video storage | DevOps | Critical | 2 |
| S0-007 | Configure Cloudflare CDN | DevOps | High | 2 |

#### Frontend Setup
| Task ID | Task | Owner | Priority | Story Points |
|---------|------|-------|----------|--------------|
| S0-008 | Initialize Vue 3 + TypeScript project with Vite | Frontend | Critical | 2 |
| S0-009 | Configure Tailwind CSS with design system tokens (see DESIGN_SYSTEM.md) | Frontend | Critical | 2 |
| S0-009a | Set up CSS variables from theme-tokens.json (colors, shadows, gradients) | Frontend | Critical | 1 |
| S0-010 | Set up Pinia store structure | Frontend | Critical | 1 |
| S0-011 | Configure Vue Router with lazy loading | Frontend | Critical | 1 |
| S0-012 | Set up PWA manifest and service worker shell | Frontend | High | 2 |
| S0-013 | Create base component library per component-specs.json (Button, Input, Card, Modal) | Frontend | High | 3 |
| S0-013a | Install and configure Lucide Icons (see icons-assets.json) | Frontend | High | 1 |
| S0-014 | Set up ESLint + Prettier with project rules | Frontend | High | 1 |
| S0-015 | Configure Vitest for unit testing | Frontend | High | 1 |

#### Backend Setup
| Task ID | Task | Owner | Priority | Story Points |
|---------|------|-------|----------|--------------|
| S0-016 | Initialize NestJS project with TypeScript | Backend | Critical | 2 |
| S0-017 | Configure TypeORM with PostgreSQL | Backend | Critical | 2 |
| S0-018 | Set up JWT authentication module | Backend | Critical | 3 |
| S0-019 | Create base service structure (user, content, quiz) | Backend | High | 2 |
| S0-020 | Set up API documentation (Swagger/OpenAPI) | Backend | High | 2 |
| S0-021 | Configure Jest for backend testing | Backend | High | 1 |
| S0-022 | Set up Docker Compose for local development | DevOps | High | 2 |

#### Database Setup
| Task ID | Task | Owner | Priority | Story Points |
|---------|------|-------|----------|--------------|
| S0-023 | Create initial database migration (users table) | Backend | Critical | 2 |
| S0-024 | Create subjects, courses, chapters, lessons tables | Backend | Critical | 3 |
| S0-025 | Create enrollments table | Backend | Critical | 1 |
| S0-026 | Create quizzes, questions, answers tables | Backend | Critical | 2 |
| S0-027 | Create subscriptions table | Backend | High | 1 |
| S0-028 | Create progress tracking tables | Backend | High | 2 |
| S0-029 | Seed initial subjects data (Mathematics, Physics, etc.) | Backend | High | 1 |

### 3.3 Deliverables
- [ ] Working development environment
- [ ] CI/CD pipeline running tests on PR
- [ ] Empty but functional frontend and backend shells
- [ ] Database schema deployed to development
- [ ] Documentation of setup process

### 3.4 Exit Criteria
- All developers can run the project locally
- CI/CD pipeline passes with empty test suites
- Frontend builds and serves successfully
- Backend starts and connects to database
- API documentation accessible at `/api/docs`

---

## 4. Phase 1: Core Learning Loop (Weeks 2-8)

### 4.1 Objectives
- Implement user authentication
- Build course catalog and enrollment system
- Create lesson viewing experience
- Implement quiz system with instant feedback
- Build progress tracking

### 4.2 Sprint 1: Authentication (Weeks 2-3)

**User Stories:** US-3.1 to US-3.6

#### Backend Tasks
| Task ID | Task | Story Ref | Priority | SP |
|---------|------|-----------|----------|-----|
| S1-001 | Implement user registration endpoint (email) | US-3.1 | Critical | 3 |
| S1-002 | Implement user registration endpoint (phone) | US-3.2 | Critical | 3 |
| S1-003 | Implement login endpoint with email/phone detection | US-3.3 | Critical | 3 |
| S1-004 | Implement JWT token generation and refresh | US-3.6 | Critical | 3 |
| S1-005 | Implement password reset flow | US-3.4 | High | 3 |
| S1-006 | Implement logout endpoint (invalidate tokens) | US-3.5 | High | 1 |
| S1-007 | Add rate limiting for auth endpoints | - | High | 2 |
| S1-008 | Implement account lockout after 5 failed attempts | US-3.3 | Medium | 2 |

#### Frontend Tasks
| Task ID | Task | Story Ref | Priority | SP |
|---------|------|-----------|----------|-----|
| S1-009 | Create LoginView with form validation | US-3.3 | Critical | 3 |
| S1-010 | Create RegisterView (email tab, phone tab) | US-3.1, 3.2 | Critical | 3 |
| S1-011 | Implement auth store (login, logout, token refresh) | US-3.6 | Critical | 3 |
| S1-012 | Create ForgotPasswordView | US-3.4 | High | 2 |
| S1-013 | Implement route guards (auth required) | - | Critical | 2 |
| S1-014 | Create "Remember me" functionality | US-3.3 | Medium | 1 |
| S1-015 | Add loading states and error handling | - | High | 2 |
| S1-016 | Store tokens securely (localStorage + memory) | US-3.6 | Critical | 2 |

### 4.3 Sprint 2: Course Catalog & Enrollment (Weeks 3-4)

**User Stories:** US-4.1 to US-4.5

#### Backend Tasks
| Task ID | Task | Story Ref | Priority | SP |
|---------|------|-----------|----------|-----|
| S2-001 | Implement GET /subjects endpoint | US-5.1 | Critical | 2 |
| S2-002 | Implement GET /courses endpoint with filters | US-4.1 | Critical | 3 |
| S2-003 | Implement GET /courses/:id endpoint | US-4.2 | Critical | 2 |
| S2-004 | Implement POST /enrollments endpoint | US-4.3 | Critical | 2 |
| S2-005 | Implement GET /enrollments (my courses) | US-4.4 | Critical | 2 |
| S2-006 | Implement DELETE /enrollments/:courseId | US-4.5 | Medium | 1 |
| S2-007 | Implement GET /courses/:id/chapters | US-5.2 | Critical | 2 |
| S2-008 | Add enrollment validation (subscription check) | US-4.3 | High | 2 |

#### Frontend Tasks
| Task ID | Task | Story Ref | Priority | SP |
|---------|------|-----------|----------|-----|
| S2-009 | Create SubjectListView | US-5.1 | Critical | 3 |
| S2-010 | Create CourseCatalogView with filters | US-4.1 | Critical | 5 |
| S2-011 | Create CourseDetailView | US-4.2 | Critical | 3 |
| S2-012 | Implement enrollment button and flow | US-4.3 | Critical | 2 |
| S2-013 | Create MyCoursesView | US-4.4 | Critical | 3 |
| S2-014 | Implement course store (fetch, cache) | - | Critical | 3 |
| S2-015 | Implement enrollment store | - | Critical | 2 |
| S2-016 | Add search functionality | US-4.1 | High | 2 |
| S2-017 | Add subject/exam type filters | US-4.1 | High | 2 |

### 4.4 Sprint 3: Lesson Viewing (Weeks 4-5)

**User Stories:** US-5.1 to US-5.7

#### Backend Tasks
| Task ID | Task | Story Ref | Priority | SP |
|---------|------|-----------|----------|-----|
| S3-001 | Implement GET /chapters/:id/lessons | US-5.3 | Critical | 2 |
| S3-002 | Implement GET /lessons/:id | US-5.4 | Critical | 2 |
| S3-003 | Implement video URL signing (secure access) | - | Critical | 3 |
| S3-004 | Implement POST /progress/lessons/:id (save position) | US-5.5 | Critical | 2 |
| S3-005 | Implement lesson completion endpoint | US-5.7 | Critical | 2 |
| S3-006 | Add enrollment check middleware for lessons | - | Critical | 2 |

#### Frontend Tasks
| Task ID | Task | Story Ref | Priority | SP |
|---------|------|-----------|----------|-----|
| S3-007 | Create ChapterListView | US-5.2 | Critical | 3 |
| S3-008 | Create LessonListView | US-5.3 | Critical | 3 |
| S3-009 | Create LessonView with video player | US-5.4 | Critical | 5 |
| S3-010 | Implement VideoPlayer component | US-5.4 | Critical | 5 |
| S3-011 | Implement video progress tracking (save position) | US-5.5 | Critical | 3 |
| S3-012 | Implement resume playback prompt | US-5.5 | High | 2 |
| S3-013 | Create LessonContent component (text below video) | US-5.6 | High | 2 |
| S3-014 | Implement "Mark Complete" button | US-5.7 | Critical | 2 |
| S3-015 | Add completion animation (confetti) | US-5.7 | Low | 1 |
| S3-016 | Implement content store updates | - | Critical | 2 |

### 4.5 Sprint 4: Quiz System (Weeks 5-6)

**User Stories:** US-6.1 to US-6.7

#### Backend Tasks
| Task ID | Task | Story Ref | Priority | SP |
|---------|------|-----------|----------|-----|
| S4-001 | Implement GET /quizzes (list by lesson) | US-6.1 | Critical | 2 |
| S4-002 | Implement GET /quizzes/:id (with questions, no answers) | US-6.2 | Critical | 3 |
| S4-003 | Implement POST /quizzes/:id/start (create attempt) | US-6.2 | Critical | 2 |
| S4-004 | Implement POST /quizzes/:id/submit (score calculation) | US-6.5 | Critical | 5 |
| S4-005 | Implement quiz results with explanations | US-6.6 | Critical | 3 |
| S4-006 | Store quiz attempts history | US-6.1 | High | 2 |
| S4-007 | Implement retry logic (shuffle questions) | US-6.7 | Medium | 2 |

#### Frontend Tasks
| Task ID | Task | Story Ref | Priority | SP |
|---------|------|-----------|----------|-----|
| S4-008 | Create QuizListView | US-6.1 | Critical | 2 |
| S4-009 | Create QuizStartView (info before starting) | US-6.2 | Critical | 2 |
| S4-010 | Create QuizView (question display) | US-6.3 | Critical | 5 |
| S4-011 | Create QuestionCard component | US-6.3 | Critical | 3 |
| S4-012 | Create AnswerOption component | US-6.3 | Critical | 2 |
| S4-013 | Implement quiz navigation (prev/next, jump) | US-6.4 | Critical | 3 |
| S4-014 | Implement submit confirmation | US-6.5 | High | 2 |
| S4-015 | Create QuizResultsView | US-6.6 | Critical | 5 |
| S4-016 | Show correct answers and explanations | US-6.6 | Critical | 3 |
| S4-017 | Implement quiz store | - | Critical | 3 |
| S4-018 | Implement retry functionality | US-6.7 | High | 2 |

### 4.6 Sprint 5: Progress Tracking (Weeks 6-7)

**User Stories:** US-8.1 to US-8.6

#### Backend Tasks
| Task ID | Task | Story Ref | Priority | SP |
|---------|------|-----------|----------|-----|
| S5-001 | Implement GET /progress (overall progress) | US-8.1 | Critical | 3 |
| S5-002 | Implement GET /progress/subjects (per subject) | US-8.2 | Critical | 3 |
| S5-003 | Implement GET /progress/chapters (per chapter) | US-8.3 | Critical | 2 |
| S5-004 | Calculate completion percentages | US-8.1 | Critical | 3 |
| S5-005 | Implement streak tracking logic | US-8.6 | High | 3 |
| S5-006 | Create progress calculation service | - | Critical | 5 |

#### Frontend Tasks
| Task ID | Task | Story Ref | Priority | SP |
|---------|------|-----------|----------|-----|
| S5-007 | Create ProgressView (main dashboard) | US-8.1 | Critical | 5 |
| S5-008 | Create SubjectProgressCard component | US-8.2 | Critical | 3 |
| S5-009 | Implement progress bars (color-coded) | US-8.2 | Critical | 2 |
| S5-010 | Create ChapterProgressList component | US-8.3 | High | 3 |
| S5-011 | Create StreakDisplay component | US-8.6 | High | 2 |
| S5-012 | Implement progress store | - | Critical | 3 |
| S5-013 | Add progress to course cards | US-4.4 | High | 2 |

### 4.7 Sprint 6: Q&A System (Week 8)

**User Stories:** US-11.1 to US-11.3

#### Backend Tasks
| Task ID | Task | Story Ref | Priority | SP |
|---------|------|-----------|----------|-----|
| S6-001 | Implement GET /lessons/:id/questions | US-11.2 | Critical | 2 |
| S6-002 | Implement POST /lessons/:id/questions | US-11.1 | Critical | 2 |
| S6-003 | Implement POST /questions/:id/answer (teacher only) | US-11.3 | Critical | 2 |
| S6-004 | Add one question per lesson per user limit | US-11.1 | High | 2 |

#### Frontend Tasks
| Task ID | Task | Story Ref | Priority | SP |
|---------|------|-----------|----------|-----|
| S6-005 | Create QASection component | US-11.2 | Critical | 3 |
| S6-006 | Create AskQuestionForm component | US-11.1 | Critical | 2 |
| S6-007 | Create QuestionCard (with answer display) | US-11.2 | Critical | 2 |
| S6-008 | Integrate QA into LessonView | US-11.1 | Critical | 2 |

### 4.8 Phase 1 Deliverables
- [ ] Complete authentication system (email + phone)
- [ ] Course catalog with search and filters
- [ ] Course enrollment system
- [ ] Video lesson viewing with progress tracking
- [ ] Quiz system with instant feedback
- [ ] Progress tracking dashboard
- [ ] Simple Q&A per lesson

### 4.9 Phase 1 Milestone Checklist
- [ ] User can register and login
- [ ] User can browse all published courses
- [ ] User can enroll in a course
- [ ] User can watch video lessons with resume
- [ ] User can take quizzes and see results
- [ ] User can see overall progress
- [ ] User can ask questions on lessons

---

## 5. Phase 2: Exam Preparation (Weeks 9-12)

### 5.1 Objectives
- Build timed mock exam system
- Create exam readiness dashboard
- Implement weak area identification
- Integrate BEPC/BAC exam format content

### 5.2 Sprint 7: Mock Exam System (Weeks 9-10)

**User Stories:** US-7.1 to US-7.5

#### Backend Tasks
| Task ID | Task | Story Ref | Priority | SP |
|---------|------|-----------|----------|-----|
| S7-001 | Implement GET /exams (mock exam list) | US-7.1 | Critical | 2 |
| S7-002 | Implement timed exam start with timer validation | US-7.2 | Critical | 5 |
| S7-003 | Implement auto-submit on timeout | US-7.3 | Critical | 3 |
| S7-004 | Implement detailed exam results calculation | US-7.4 | Critical | 5 |
| S7-005 | Store exam attempts with breakdown by topic | US-7.4 | Critical | 3 |

#### Frontend Tasks
| Task ID | Task | Story Ref | Priority | SP |
|---------|------|-----------|----------|-----|
| S7-006 | Create ExamListView | US-7.1 | Critical | 3 |
| S7-007 | Create MockExamView with timer | US-7.2 | Critical | 8 |
| S7-008 | Create ExamTimer component | US-7.2 | Critical | 3 |
| S7-009 | Implement timer warnings (10min, 1min) | US-7.2 | High | 2 |
| S7-010 | Implement auto-submit UI | US-7.3 | Critical | 3 |
| S7-011 | Create ExamResultsView (detailed) | US-7.4 | Critical | 5 |
| S7-012 | Create ExamReviewView (review questions) | US-7.5 | Critical | 3 |
| S7-013 | Implement exam store | - | Critical | 3 |

### 5.3 Sprint 8: Exam Readiness Dashboard (Weeks 11-12)

**User Stories:** US-8.4 to US-8.5

#### Backend Tasks
| Task ID | Task | Story Ref | Priority | SP |
|---------|------|-----------|----------|-----|
| S8-001 | Implement GET /progress/dashboard (readiness) | US-8.4 | Critical | 5 |
| S8-002 | Calculate readiness score algorithm | US-8.4 | Critical | 5 |
| S8-003 | Implement GET /progress/weak-areas | US-8.5 | Critical | 3 |
| S8-004 | Calculate weak areas (bottom 3 chapters) | US-8.5 | Critical | 3 |
| S8-005 | Generate recommendations | US-8.5 | High | 3 |
| S8-006 | Add exam date configuration per user | US-8.4 | High | 2 |

#### Frontend Tasks
| Task ID | Task | Story Ref | Priority | SP |
|---------|------|-----------|----------|-----|
| S8-007 | Create ExamDashboardView | US-8.4 | Critical | 8 |
| S8-008 | Create ReadinessScore component | US-8.4 | Critical | 3 |
| S8-009 | Create SubjectBreakdown component | US-8.4 | Critical | 3 |
| S8-010 | Create ExamCountdown component | US-8.4 | High | 2 |
| S8-011 | Create WeakAreasList component | US-8.5 | Critical | 3 |
| S8-012 | Create RecommendationCard component | US-8.5 | High | 2 |
| S8-013 | Add "Practice Now" quick action | US-8.5 | High | 2 |

### 5.4 Phase 2 Deliverables
- [ ] Timed mock exam system (BEPC/BAC format)
- [ ] Auto-submit on timeout
- [ ] Detailed exam results with topic breakdown
- [ ] Exam readiness dashboard
- [ ] Weak area identification
- [ ] Personalized study recommendations

### 5.5 Phase 2 Milestone Checklist
- [ ] User can take timed mock exams
- [ ] Exam auto-submits when time runs out
- [ ] User sees detailed exam results
- [ ] User can review all exam questions
- [ ] User sees exam readiness score
- [ ] User sees weak areas with recommendations

---

## 6. Phase 3: Monetization (Weeks 13-16)

### 6.1 Objectives
- Implement subscription plans
- Integrate Orange Money payment
- Integrate Moov Money payment
- Build payment success/failure flows

### 6.2 Sprint 9: Subscription System (Weeks 13-14)

**User Stories:** US-10.1, US-10.4, US-10.7, US-10.8

#### Backend Tasks
| Task ID | Task | Story Ref | Priority | SP |
|---------|------|-----------|----------|-----|
| S9-001 | Implement GET /subscriptions/plans | US-10.1 | Critical | 2 |
| S9-002 | Implement GET /subscriptions/current | US-10.4 | Critical | 2 |
| S9-003 | Create subscription validation middleware | US-10.7 | Critical | 3 |
| S9-004 | Implement premium content gating | US-10.8 | Critical | 3 |
| S9-005 | Track subscription status and expiry | US-10.4 | Critical | 3 |

#### Frontend Tasks
| Task ID | Task | Story Ref | Priority | SP |
|---------|------|-----------|----------|-----|
| S9-006 | Create SubscriptionPlansView | US-10.1 | Critical | 5 |
| S9-007 | Create PlanCard component | US-10.1 | Critical | 2 |
| S9-008 | Create SubscriptionStatusView | US-10.4 | Critical | 3 |
| S9-009 | Implement subscription store | - | Critical | 3 |
| S9-010 | Implement premium content lock UI | US-10.8 | Critical | 3 |
| S9-011 | Create UpgradePromptModal | US-10.8 | Critical | 2 |

### 6.3 Sprint 10: Payment Integration (Weeks 15-16)

**User Stories:** US-10.2, US-10.3, US-10.5, US-10.6

#### Backend Tasks
| Task ID | Task | Story Ref | Priority | SP |
|---------|------|-----------|----------|-----|
| S10-001 | Implement Orange Money API integration | US-10.2 | Critical | 8 |
| S10-002 | Implement Moov Money API integration | US-10.3 | Critical | 8 |
| S10-003 | Implement POST /subscriptions/initiate | US-10.2 | Critical | 3 |
| S10-004 | Implement payment webhook handler | US-10.2 | Critical | 5 |
| S10-005 | Implement payment status polling | US-10.6 | Critical | 3 |
| S10-006 | Handle payment timeout scenarios | US-10.6 | Critical | 3 |
| S10-007 | Implement payment failure handling | US-10.5 | Critical | 3 |
| S10-008 | Add idempotency for payment processing | US-10.5 | Critical | 3 |
| S10-009 | Implement SMS receipt notification | US-10.2 | High | 3 |

#### Frontend Tasks
| Task ID | Task | Story Ref | Priority | SP |
|---------|------|-----------|----------|-----|
| S10-010 | Create PaymentMethodSelect component | US-10.2 | Critical | 2 |
| S10-011 | Create PaymentInitiateView | US-10.2 | Critical | 3 |
| S10-012 | Implement payment redirect flow | US-10.2 | Critical | 3 |
| S10-013 | Create PaymentPendingView | US-10.6 | Critical | 3 |
| S10-014 | Create PaymentSuccessView | US-10.2 | Critical | 2 |
| S10-015 | Create PaymentFailureView | US-10.5 | Critical | 3 |
| S10-016 | Implement polling for payment status | US-10.6 | Critical | 3 |
| S10-017 | Add French language error messages | US-10.5 | High | 2 |

### 6.4 Phase 3 Deliverables
- [ ] Subscription plans display
- [ ] Orange Money payment integration
- [ ] Moov Money payment integration
- [ ] Payment success/failure handling
- [ ] Payment timeout handling
- [ ] Premium content gating
- [ ] SMS receipt delivery

### 6.5 Phase 3 Milestone Checklist
- [ ] User can view subscription plans
- [ ] User can pay with Orange Money
- [ ] User can pay with Moov Money
- [ ] Payment failures show French error messages
- [ ] Pending payments are tracked correctly
- [ ] Premium content is gated for non-subscribers
- [ ] Subscribed users have full access

---

## 7. Phase 4: Optimization (Weeks 17-20)

### 7.1 Objectives
- Implement offline download functionality
- Build background sync system
- Add simple XP/level gamification
- Implement push notifications

### 7.2 Sprint 11: Offline Downloads (Weeks 17-18)

**User Stories:** US-9.1 to US-9.9

#### Backend Tasks
| Task ID | Task | Story Ref | Priority | SP |
|---------|------|-----------|----------|-----|
| S11-001 | Implement GET /lessons/:id/download (signed URL) | US-9.1 | Critical | 3 |
| S11-002 | Implement download tracking per user | US-9.3 | High | 2 |
| S11-003 | Add download expiry validation (7 days) | US-9.9 | High | 2 |

#### Frontend Tasks
| Task ID | Task | Story Ref | Priority | SP |
|---------|------|-----------|----------|-----|
| S11-004 | Set up IndexedDB schema | - | Critical | 3 |
| S11-005 | Implement lesson download functionality | US-9.1 | Critical | 8 |
| S11-006 | Create DownloadButton component | US-9.1 | Critical | 2 |
| S11-007 | Create DownloadProgressBar component | US-9.1 | Critical | 2 |
| S11-008 | Implement chapter/subject batch download | US-9.2 | High | 5 |
| S11-009 | Create DownloadsView (manage downloads) | US-9.3 | Critical | 5 |
| S11-010 | Implement download deletion | US-9.4 | Critical | 2 |
| S11-011 | Create StorageManagement component | US-9.8 | High | 3 |
| S11-012 | Implement download expiry logic | US-9.9 | High | 3 |
| S11-013 | Implement offline video playback | US-9.5 | Critical | 5 |
| S11-014 | Create OfflineIndicator component | US-9.5 | High | 2 |

### 7.3 Sprint 12: Background Sync (Weeks 18-19)

**User Stories:** US-9.6, US-9.7

#### Frontend Tasks
| Task ID | Task | Story Ref | Priority | SP |
|---------|------|-----------|----------|-----|
| S12-001 | Implement sync queue in IndexedDB | US-9.6 | Critical | 5 |
| S12-002 | Create SyncService for queue processing | US-9.6 | Critical | 5 |
| S12-003 | Implement online/offline detection | US-9.6 | Critical | 2 |
| S12-004 | Implement progress sync on reconnect | US-9.6 | Critical | 3 |
| S12-005 | Implement offline quiz submission | US-9.7 | Critical | 5 |
| S12-006 | Create SyncStatus component | US-9.6 | High | 2 |
| S12-007 | Add "Last synced" timestamp display | US-9.6 | High | 1 |
| S12-008 | Implement manual "Sync Now" button | US-9.6 | High | 2 |
| S12-009 | Handle sync conflicts (last-write-wins) | US-9.6 | High | 3 |

### 7.4 Sprint 13: Gamification & Notifications (Weeks 19-20)

**User Stories:** US-12.1 to US-12.5, US-13.1 to US-13.5

#### Backend Tasks
| Task ID | Task | Story Ref | Priority | SP |
|---------|------|-----------|----------|-----|
| S13-001 | Implement XP awarding logic | US-12.1, 12.2 | Critical | 3 |
| S13-002 | Implement level calculation | US-12.3 | Critical | 2 |
| S13-003 | Implement streak bonus calculation | US-12.5 | High | 2 |
| S13-004 | Set up Firebase Cloud Messaging | US-13.1 | Critical | 3 |
| S13-005 | Implement daily reminder scheduler | US-13.1 | Critical | 3 |
| S13-006 | Implement streak warning notification | US-13.2 | High | 2 |
| S13-007 | Implement exam countdown alerts | US-13.3 | High | 2 |
| S13-008 | Implement Q&A answered notification | US-13.4 | High | 2 |

#### Frontend Tasks
| Task ID | Task | Story Ref | Priority | SP |
|---------|------|-----------|----------|-----|
| S13-009 | Create XPDisplay component | US-12.4 | Critical | 2 |
| S13-010 | Create LevelBadge component | US-12.4 | Critical | 2 |
| S13-011 | Create LevelUpModal (celebration) | US-12.3 | High | 3 |
| S13-012 | Implement XP animation on earn | US-12.1 | High | 2 |
| S13-013 | Request push notification permission | US-13.1 | Critical | 2 |
| S13-014 | Store FCM token on backend | US-13.1 | Critical | 2 |
| S13-015 | Create NotificationSettings component | US-13.5 | High | 3 |
| S13-016 | Implement in-app notification display | US-13.4 | High | 3 |

### 7.5 Phase 4 Deliverables
- [ ] Offline lesson download
- [ ] Download management (view, delete)
- [ ] Storage usage tracking
- [ ] Background sync for progress
- [ ] Offline quiz submission
- [ ] XP and level system (5 levels)
- [ ] Push notifications (daily reminder, streak, exam)
- [ ] Notification preferences

### 7.6 Phase 4 Milestone Checklist
- [ ] User can download lessons for offline
- [ ] User can view and manage downloads
- [ ] Downloaded content works offline
- [ ] Progress syncs when back online
- [ ] Offline quiz results sync correctly
- [ ] User earns XP for actions
- [ ] User receives daily study reminders
- [ ] User can configure notification preferences

---

## 8. Phase 5: Expansion (Weeks 21-24)

### 8.1 Objectives
- Build teacher content creation tools
- Build admin management dashboard
- Implement content approval workflow
- Build basic analytics

### 8.2 Sprint 14: Teacher Tools (Weeks 21-22)

**User Stories:** US-14.1 to US-14.7

#### Backend Tasks
| Task ID | Task | Story Ref | Priority | SP |
|---------|------|-----------|----------|-----|
| S14-001 | Implement teacher dashboard endpoints | US-14.1 | Critical | 3 |
| S14-002 | Implement POST /courses (create course) | US-14.2 | Critical | 3 |
| S14-003 | Implement POST /chapters (create chapter) | US-14.2 | Critical | 2 |
| S14-004 | Implement POST /lessons (create lesson) | US-14.2 | Critical | 3 |
| S14-005 | Implement video upload endpoint | US-14.2 | Critical | 5 |
| S14-006 | Implement PUT /lessons/:id (edit) | US-14.3 | Critical | 2 |
| S14-007 | Implement quiz builder endpoints | US-14.4 | Critical | 5 |
| S14-008 | Implement mock exam builder endpoints | US-14.5 | High | 3 |
| S14-009 | Implement teacher Q&A queue | US-14.6 | Critical | 3 |
| S14-010 | Implement teacher student progress view | US-14.7 | High | 3 |

#### Frontend Tasks
| Task ID | Task | Story Ref | Priority | SP |
|---------|------|-----------|----------|-----|
| S14-011 | Create TeacherDashboardView | US-14.1 | Critical | 5 |
| S14-012 | Create CourseEditorView | US-14.2 | Critical | 5 |
| S14-013 | Create ChapterEditorView | US-14.2 | Critical | 3 |
| S14-014 | Create LessonEditorView | US-14.2, 14.3 | Critical | 5 |
| S14-015 | Implement video upload component | US-14.2 | Critical | 5 |
| S14-016 | Create QuizBuilderView | US-14.4 | Critical | 8 |
| S14-017 | Create QuestionEditor component | US-14.4 | Critical | 3 |
| S14-018 | Create TeacherQAView | US-14.6 | Critical | 3 |
| S14-019 | Create TeacherProgressView | US-14.7 | High | 5 |
| S14-020 | Implement content preview | US-14.2 | High | 3 |

### 8.3 Sprint 15: Admin Dashboard (Weeks 23-24)

**User Stories:** US-15.1 to US-15.7

#### Backend Tasks
| Task ID | Task | Story Ref | Priority | SP |
|---------|------|-----------|----------|-----|
| S15-001 | Implement admin dashboard endpoints | US-15.1 | Critical | 3 |
| S15-002 | Implement teacher management endpoints | US-15.2 | Critical | 5 |
| S15-003 | Implement content approval endpoints | US-15.3 | Critical | 3 |
| S15-004 | Implement analytics endpoints | US-15.4 | Critical | 5 |
| S15-005 | Implement subscription management endpoints | US-15.5 | High | 3 |
| S15-006 | Implement subject/chapter management | US-15.7 | High | 3 |

#### Frontend Tasks
| Task ID | Task | Story Ref | Priority | SP |
|---------|------|-----------|----------|-----|
| S15-007 | Create AdminDashboardView | US-15.1 | Critical | 5 |
| S15-008 | Create TeacherManagementView | US-15.2 | Critical | 5 |
| S15-009 | Create ContentApprovalView | US-15.3 | Critical | 5 |
| S15-010 | Create content preview/approve modal | US-15.3 | Critical | 3 |
| S15-011 | Create AnalyticsView | US-15.4 | Critical | 8 |
| S15-012 | Create charts (completion rates, quiz scores) | US-15.4 | Critical | 5 |
| S15-013 | Create SubscriptionManagementView | US-15.5 | High | 5 |
| S15-014 | Create SubjectManagementView | US-15.7 | High | 3 |

### 8.4 Phase 5 Deliverables
- [ ] Teacher dashboard
- [ ] Course/chapter/lesson creation
- [ ] Video upload functionality
- [ ] Quiz builder
- [ ] Teacher Q&A management
- [ ] Admin dashboard
- [ ] Teacher account management
- [ ] Content approval workflow
- [ ] Platform analytics
- [ ] Subscription management

### 8.5 Phase 5 Milestone Checklist
- [ ] Teacher can create courses and lessons
- [ ] Teacher can upload videos
- [ ] Teacher can create quizzes
- [ ] Teacher can answer student questions
- [ ] Admin can manage teachers
- [ ] Admin can approve/reject content
- [ ] Admin can view platform analytics
- [ ] Admin can manage subscriptions

---

## 9. Phase 6: Polish & Launch (Weeks 25-26)

### 9.1 Objectives
- Fix remaining bugs
- Performance optimization
- Security audit
- Production deployment
- Launch preparation

### 9.2 Sprint 16: Bug Fixes & Optimization (Week 25)

| Task ID | Task | Priority | SP |
|---------|------|----------|-----|
| S16-001 | Bug triage and prioritization | Critical | 2 |
| S16-002 | Fix critical bugs (P0) | Critical | 8 |
| S16-003 | Fix high-priority bugs (P1) | High | 8 |
| S16-004 | Performance audit (Lighthouse) | Critical | 3 |
| S16-005 | Bundle size optimization | High | 3 |
| S16-006 | API response time optimization | High | 3 |
| S16-007 | Database query optimization | High | 3 |
| S16-008 | Image/video loading optimization | High | 2 |
| S16-009 | Implement error boundaries | High | 2 |
| S16-010 | Add analytics tracking | High | 3 |

### 9.3 Sprint 17: Launch Preparation (Week 26)

| Task ID | Task | Priority | SP |
|---------|------|----------|-----|
| S17-001 | Security audit | Critical | 5 |
| S17-002 | Penetration testing | Critical | 5 |
| S17-003 | Load testing (1000 concurrent users) | Critical | 3 |
| S17-004 | Production environment setup | Critical | 5 |
| S17-005 | Database migration to production | Critical | 3 |
| S17-006 | SSL certificate configuration | Critical | 1 |
| S17-007 | CDN configuration for production | Critical | 2 |
| S17-008 | Monitoring setup (Grafana, Sentry) | Critical | 3 |
| S17-009 | Backup configuration | Critical | 2 |
| S17-010 | Create launch checklist | High | 2 |
| S17-011 | Prepare rollback plan | Critical | 2 |
| S17-012 | Production deployment | Critical | 3 |
| S17-013 | Smoke testing in production | Critical | 2 |
| S17-014 | Documentation finalization | High | 3 |

### 9.4 Phase 6 Deliverables
- [ ] All critical bugs fixed
- [ ] Performance targets met
- [ ] Security audit passed
- [ ] Production environment ready
- [ ] Monitoring in place
- [ ] Launch checklist completed
- [ ] Production deployment successful

### 9.5 Launch Checklist
- [ ] All user stories completed and tested
- [ ] Performance targets met (Lighthouse >80)
- [ ] Security audit completed
- [ ] Load testing passed
- [ ] SSL configured
- [ ] CDN configured
- [ ] Monitoring active
- [ ] Backup system working
- [ ] Rollback plan documented
- [ ] Support team briefed

---

## 10. Technical Setup Requirements

### 10.1 Development Environment

```
Required Software:
├── Node.js 18+ (LTS)
├── npm 9+ or pnpm 8+
├── Git 2.40+
├── Docker Desktop
├── VS Code (recommended)
│   └── Extensions:
│       ├── Vue - Official
│       ├── ESLint
│       ├── Prettier
│       ├── Tailwind CSS IntelliSense
│       └── Thunder Client (API testing)
└── PostgreSQL 15+ (via Docker)
```

### 10.2 Cloud Services

| Service | Provider | Purpose |
|---------|----------|---------|
| Hosting | AWS / DigitalOcean | App servers |
| Database | AWS RDS / Managed PostgreSQL | Primary database |
| Cache | AWS ElastiCache / Managed Redis | Session & API cache |
| Storage | AWS S3 / Cloudflare R2 | Video & file storage |
| CDN | Cloudflare | Static assets & video delivery |
| Push Notifications | Firebase | FCM for mobile notifications |
| Email | SendGrid / AWS SES | Transactional emails |
| SMS | Orange API / Twilio | SMS verification & receipts |
| Monitoring | Sentry + Grafana | Error tracking & metrics |
| CI/CD | GitHub Actions | Automated testing & deployment |

### 10.3 API Keys Required

```
Environment Variables:
├── Database
│   ├── DATABASE_URL
│   └── REDIS_URL
├── Authentication
│   ├── JWT_SECRET
│   └── JWT_REFRESH_SECRET
├── Storage
│   ├── AWS_ACCESS_KEY_ID
│   ├── AWS_SECRET_ACCESS_KEY
│   └── AWS_S3_BUCKET
├── Payments
│   ├── ORANGE_MONEY_API_KEY
│   ├── ORANGE_MONEY_SECRET
│   ├── MOOV_MONEY_API_KEY
│   └── MOOV_MONEY_SECRET
├── Notifications
│   └── FIREBASE_SERVICE_ACCOUNT
└── Monitoring
    └── SENTRY_DSN
```

---

## 11. Team Structure

### 11.1 Recommended Team Composition

```
Team Structure (6-8 developers)
├── Tech Lead (1)
│   └── Architecture decisions, code reviews, technical direction
├── Frontend Developers (2-3)
│   ├── Senior: Core features, offline, video player
│   └── Mid: UI components, views, state management
├── Backend Developers (2-3)
│   ├── Senior: API design, payment integration, security
│   └── Mid: CRUD endpoints, business logic
├── DevOps Engineer (1)
│   └── CI/CD, infrastructure, deployment
└── QA Engineer (1) - Optional
    └── Test planning, manual testing, automation
```

### 11.2 Sprint Ceremonies

| Ceremony | Frequency | Duration |
|----------|-----------|----------|
| Sprint Planning | Bi-weekly (Mon) | 2 hours |
| Daily Standup | Daily | 15 min |
| Sprint Review | Bi-weekly (Fri) | 1 hour |
| Retrospective | Bi-weekly (Fri) | 1 hour |
| Backlog Refinement | Weekly (Wed) | 1 hour |

### 11.3 Communication Channels

| Channel | Purpose |
|---------|---------|
| Slack/Discord #general | Team announcements |
| Slack/Discord #dev | Technical discussions |
| Slack/Discord #deployments | CI/CD notifications |
| GitHub Issues | Bug tracking, feature requests |
| GitHub Projects | Sprint board, task tracking |
| Notion/Confluence | Documentation, specs |

---

## 12. Definition of Done

### 12.1 User Story DoD

- [ ] Code implements all acceptance criteria
- [ ] Unit tests written and passing (>80% coverage)
- [ ] Code reviewed and approved by peer
- [ ] No critical/high SonarQube issues
- [ ] API documentation updated (if applicable)
- [ ] Works on target devices (Android 8+, iOS 14+)
- [ ] Handles offline scenario gracefully
- [ ] French language strings added
- [ ] Accessibility checked (basic)
- [ ] Manual QA passed

### 12.2 Sprint DoD

- [ ] All committed user stories meet Story DoD
- [ ] No critical bugs open
- [ ] CI/CD pipeline green
- [ ] Demo prepared and presented
- [ ] Sprint documentation updated
- [ ] Staging deployment successful

### 12.3 Release DoD

- [ ] All sprint DoDs met for release scope
- [ ] Performance targets achieved
- [ ] Security scan passed
- [ ] Load testing passed
- [ ] Product owner sign-off
- [ ] Release notes prepared
- [ ] Rollback plan documented

---

## 13. Risk Management

### 13.1 Technical Risks

| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| Payment API instability | High | Medium | Implement retry logic, queue failed payments |
| Video streaming performance | High | Medium | Use CDN, adaptive bitrate, preloading |
| Offline sync conflicts | Medium | High | Last-write-wins strategy, conflict UI |
| Mobile device fragmentation | Medium | Medium | Thorough testing on low-end devices |
| Database scaling | High | Low | Index optimization, read replicas ready |

### 13.2 Project Risks

| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| Scope creep | High | High | Strict PRD adherence, change control |
| Team member unavailability | Medium | Medium | Knowledge sharing, documentation |
| Third-party API delays | High | Medium | Early integration, mock services |
| Performance requirements | High | Medium | Continuous performance testing |
| Delayed content creation | High | Medium | Content pipeline separate from dev |

### 13.3 Contingency Plans

**If payment integration delayed (>2 weeks):**
- Launch with free tier only
- Add payment in post-launch update

**If offline functionality complex:**
- Reduce scope to download-only (no sync)
- Add sync in Phase 5

**If video performance issues:**
- Reduce default quality to 360p
- Implement aggressive preloading

---

## 14. Quality Gates

### 14.1 Phase Gate Criteria

| Phase | Gate Criteria |
|-------|---------------|
| Phase 0 → 1 | Dev environment working, CI/CD green |
| Phase 1 → 2 | Core learning loop functional, 80% test coverage |
| Phase 2 → 3 | Mock exams working, performance baseline met |
| Phase 3 → 4 | Payments processing successfully, security audit passed |
| Phase 4 → 5 | Offline working, notifications delivered |
| Phase 5 → 6 | Teacher/admin tools functional, analytics working |
| Phase 6 → Launch | All DoD criteria met, load test passed |

### 14.2 Performance Benchmarks

| Metric | Target | Measurement |
|--------|--------|-------------|
| Lighthouse Performance | >80 | Chrome DevTools |
| First Contentful Paint | <1.5s | Lighthouse |
| Time to Interactive | <3s | Lighthouse |
| API P95 Latency | <500ms | Application monitoring |
| Video Start Time | <2s | Custom metric |
| Bundle Size (gzip) | <200KB | Build output |
| Memory Usage | <100MB | Chrome DevTools |

### 14.3 Testing Requirements

| Test Type | Coverage Target | Tools |
|-----------|-----------------|-------|
| Unit Tests | 80% | Vitest (Frontend), Jest (Backend) |
| Integration Tests | Critical paths | Supertest, Playwright |
| E2E Tests | Happy paths | Playwright |
| Performance Tests | Key flows | Lighthouse, k6 |
| Security Tests | OWASP Top 10 | OWASP ZAP |
| Accessibility Tests | WCAG 2.1 AA | axe-core |

---

## 15. Appendices

### 15.1 User Story to Sprint Mapping

| Sprint | User Stories |
|--------|--------------|
| Sprint 1 | US-3.1 to US-3.6 (Authentication) |
| Sprint 2 | US-4.1 to US-4.5, US-5.1 to US-5.2 (Courses, Enrollment) |
| Sprint 3 | US-5.3 to US-5.7 (Lessons) |
| Sprint 4 | US-6.1 to US-6.7 (Quizzes) |
| Sprint 5 | US-8.1 to US-8.6 (Progress) |
| Sprint 6 | US-11.1 to US-11.3 (Q&A) |
| Sprint 7 | US-7.1 to US-7.5 (Mock Exams) |
| Sprint 8 | US-8.4 to US-8.5 (Exam Readiness) |
| Sprint 9 | US-10.1, US-10.4, US-10.7, US-10.8 (Subscriptions) |
| Sprint 10 | US-10.2, US-10.3, US-10.5, US-10.6 (Payments) |
| Sprint 11 | US-9.1 to US-9.5, US-9.8, US-9.9 (Downloads) |
| Sprint 12 | US-9.6, US-9.7 (Sync) |
| Sprint 13 | US-12.1 to US-12.5, US-13.1 to US-13.5 (Gamification, Notifications) |
| Sprint 14 | US-14.1 to US-14.7 (Teacher Tools) |
| Sprint 15 | US-15.1 to US-15.7 (Admin Dashboard) |
| Sprint 16-17 | Bug fixes, optimization, launch |

### 15.2 Database Migration Order

```
Migration Sequence:
1. users (with roles)
2. subjects
3. courses
4. enrollments
5. chapters
6. lessons
7. quizzes
8. questions
9. answers
10. user_progress
11. quiz_attempts
12. subscriptions
13. lesson_qa
14. notifications
```

### 15.3 API Endpoint Priority

**Phase 1 (Critical):**
- POST /auth/register
- POST /auth/login
- GET /subjects
- GET /courses
- POST /enrollments
- GET /chapters/:id/lessons
- GET /lessons/:id
- GET /quizzes/:id
- POST /quizzes/:id/submit
- GET /progress

**Phase 2:**
- GET /exams
- POST /exams/:id/start
- GET /progress/dashboard
- GET /progress/weak-areas

**Phase 3:**
- GET /subscriptions/plans
- POST /subscriptions/initiate
- POST /subscriptions/callback

**Phase 4-5:**
- All remaining endpoints

### 15.4 File Structure Reference

```
project/
├── frontend/
│   ├── src/
│   │   ├── views/
│   │   │   ├── auth/
│   │   │   ├── course/
│   │   │   ├── content/
│   │   │   ├── quiz/
│   │   │   ├── exam/
│   │   │   ├── progress/
│   │   │   ├── subscription/
│   │   │   ├── downloads/
│   │   │   ├── teacher/
│   │   │   └── admin/
│   │   ├── components/
│   │   ├── stores/
│   │   ├── services/
│   │   ├── composables/
│   │   ├── types/
│   │   └── utils/
│   └── public/
├── backend/
│   └── src/
│       ├── modules/
│       │   ├── auth/
│       │   ├── user/
│       │   ├── course/
│       │   ├── content/
│       │   ├── quiz/
│       │   ├── progress/
│       │   ├── subscription/
│       │   └── notification/
│       ├── common/
│       └── config/
└── DOCS/
    ├── PRD_LEAN.md
    ├── HLD.md
    ├── LLD.md
    ├── USER_STORIES.md
    └── DEVELOPMENT_ROADMAP.md
```

---

## Version History

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 1.0 | January 5, 2026 | Initial roadmap | Engineering Team |

---

*This roadmap is a living document. Updates should be made as requirements evolve or blockers are identified.*

*Reference Documents:*
- PRD_LEAN.md - Product Requirements
- HLD.md - High-Level Design
- LLD.md - Low-Level Design
- USER_STORIES.md - User Stories & Use Cases
