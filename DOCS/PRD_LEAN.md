# EduBF - Lean Product Requirements Document

**Version:** 1.0
**Date:** January 5, 2026
**Focus:** 6-Month Sprint
**Status:** Active

---

## 1. Summary

### Problem
Students in Burkina Faso fail BEPC and BAC exams due to lack of quality learning resources, expensive tutoring, and unreliable access to educational content.

### Solution
A mobile-first e-learning PWA focused on exam preparation with offline support, targeting low-end Android devices on 2G/3G networks.

### Success Metric
**Improve mock exam pass rates** (students scoring >60% on practice exams).

### Constraints
- Target devices: Low-end Android (2GB RAM, 16GB storage)
- Network: 2G/3G with frequent disconnections
- Data budget: <50MB per learning session
- App footprint: <200MB total

---

## 2. Users & Role Hierarchy

### Role Hierarchy

```
SUPER ADMIN ─► Full system control, manage admins, payments, backups
     │
     ▼
   ADMIN ─────► Manage teachers, approve content, analytics, subscriptions
     │
     ▼
  TEACHER ────► Create content, answer Q&A, view student progress
     │
     ▼
  STUDENT ────► Learn, take quizzes/exams, subscribe, ask questions
```

### 2.1 Student (Primary User)
| Attribute | Details |
|-----------|---------|
| Persona | Ibrahim, 15 years old |
| Location | Ouagadougou, Burkina Faso |
| Goal | Pass BEPC exam |
| Device | Mid-range Android, 3G connection |
| Pain Points | No quality tutoring, expensive textbooks |
| Permissions | View content, take quizzes, track progress, subscribe |

### 2.2 Teacher
| Attribute | Details |
|-----------|---------|
| Persona | Mme. Ouédraogo, 35 years old |
| Role | Internal content creator |
| Goal | Create quality lessons, help students succeed |
| Device | Laptop + Android phone |
| Permissions | All Student + Create/edit content, answer Q&A, view class progress |

### 2.3 Admin
| Attribute | Details |
|-----------|---------|
| Persona | M. Kaboré, 42 years old |
| Role | Platform moderator, school administrator |
| Goal | Ensure content quality, manage teachers |
| Device | Laptop |
| Permissions | All Teacher + Manage teachers, approve content, view analytics, manage subscriptions |

### 2.4 Super Admin
| Attribute | Details |
|-----------|---------|
| Persona | System Administrator |
| Role | Platform owner / Technical lead |
| Goal | Full platform control, system maintenance |
| Device | Laptop |
| Permissions | All Admin + Manage admins, payment config, system settings, backups, API keys |

### NOT targeting (Year 2+)
- Parents
- External teachers/marketplace
- General public

---

## 3. Content Model

### Course Structure
```
SUBJECT (e.g., Mathematics, Physics)
    │
    └── COURSE (e.g., "Algebra for BEPC", "Mechanics 101")
            │   - Created by Teacher
            │   - Approved by Admin before publishing
            │   - Students must ENROLL to access
            │
            └── CHAPTER (e.g., "Linear Equations")
                    │
                    └── LESSON (Video-based)
                            - Video content (primary)
                            - Text summary
                            - Quiz (optional)
```

### Enrollment Flow
1. Student browses **all published courses** (from approved teachers)
2. Student **enrolls** in a course (free or paid via subscription)
3. After enrollment, student can access all chapters and lessons
4. Progress is tracked per enrolled course

---

## 4. Prioritized Features

### MUST HAVE (Month 1-3)

| Feature | Acceptance Criteria |
|---------|-------------------|
| **Course Catalog** | Browse all published courses by subject. Filter by exam type (BEPC/BAC). Search by title. |
| **Course Enrollment** | Enroll in course with one click. View enrolled courses in "My Courses". |
| **Lesson Viewing** | Video playback with resume position. Shows progress %. Works offline after download. |
| **Quiz Taking** | Multiple choice with instant feedback. Shows correct answer + explanation. Score saved. |
| **Mock Exams** | Timed exam simulation (BEPC/BAC format). Auto-submit on timeout. Shows detailed results. |
| **Offline Download** | Download lessons by chapter. Cache for 7 days. Resume sync when online. |
| **Progress Tracking** | Simple % complete per course/chapter. Visual progress bars. |
| **Subscription** | Orange Money + Moov Money. Monthly plan only (5,000 FCFA). |
| **Simple Q&A** | One question per lesson (NOT forums). Teacher can answer. |

### SHOULD HAVE (Month 4-6)

| Feature | Description |
|---------|-------------|
| Exam Readiness Dashboard | Overall readiness score. Subject-by-subject breakdown. Days until exam countdown. |
| Weak Area Identification | Bottom 3 chapters by quiz score. Recommended review content. |
| Simple XP/Levels | 5 levels only. XP for lesson completion + quiz pass. No badges. |
| Push Notifications | Daily streak reminders. Exam countdown alerts. |
| Admin Teacher Tools | Upload lessons. Create quizzes. View student progress. |
| Basic Live Classes | Scheduled video classes. No in-class chat. Recording optional. |

### COULD HAVE (Year 2)

- Course marketplace (teachers sell courses)
- Certificates with QR verification
- Leaderboards (all-time only)
- Parent dashboard

### WON'T HAVE (Delete)

| Feature | Reason |
|---------|--------|
| Study Groups & Chat | Bandwidth killer. Moderation burden. Zero exam impact. |
| A/B Testing Framework | Premature. Need 50K+ users first. Use JSON config instead. |
| Feature Flags System | Over-engineered. Simple boolean config sufficient. |
| 50+ Badge System | Complexity for no value. Simplify to 10 milestones. |
| Personalization Engine | Build content first. Personalize later. |
| External Teacher Marketplace | Focus on curated content. Open marketplace Year 2. |
| Forums & Discussion Boards | Low engagement in target market. Q&A per lesson sufficient. |

---

## 5. Technical Constraints

### Device Requirements
| Platform | Minimum |
|----------|---------|
| Android | 8.0+ / Chrome 80+ |
| iOS | 14+ / Safari 14+ |
| Screen | 320px width |
| RAM | 2GB |
| Storage | 200MB for app |

### Performance Targets
| Metric | Target |
|--------|--------|
| App launch | <3 seconds |
| Video start | <2 seconds (buffered) |
| API response | <500ms (P95) |
| Offline sync | <30 seconds |

### Data Optimization
- Video: 480p default (720p optional on WiFi)
- Images: WebP format, max 100KB
- API: Compressed JSON, pagination required
- Cache: IndexedDB for lessons, LocalStorage for state

---

## 6. Success Metrics

### Primary (Track Weekly)
| Metric | Target |
|--------|--------|
| Mock Exam Pass Rate | >60% of attempts pass (score >60%) |
| Lesson Completion Rate | >50% of started lessons completed |

### Secondary (Track Monthly)
| Metric | Target |
|--------|--------|
| D7 Retention | 40% |
| D30 Retention | 25% |
| Offline Usage | 30% of sessions |

### NOT Tracking (Vanity Metrics)
- Daily Active Users (DAU)
- Session duration
- Badges earned
- Social engagement
- Page views

---

## 7. 6-Month Roadmap

### Month 1-2: Core Learning Loop
- [ ] Course catalog (browse all published courses)
- [ ] Course enrollment system
- [ ] Lesson viewer with video resume
- [ ] Quiz system with instant feedback
- [ ] Progress tracking (% complete per course)
- [ ] Course/chapter/lesson navigation
- [ ] User authentication (email/phone)

### Month 3: Exam Preparation
- [ ] Mock exam simulation (timed)
- [ ] Exam readiness dashboard
- [ ] Weak area identification
- [ ] BEPC/BAC exam content

### Month 4: Monetization
- [ ] Subscription plans page
- [ ] Orange Money integration
- [ ] Moov Money integration
- [ ] Payment success/failure flows

### Month 5: Optimization
- [ ] Offline download manager
- [ ] Background sync queue
- [ ] Simple XP system (5 levels)
- [ ] Streak notifications
- [ ] Performance optimization

### Month 6: Expansion
- [ ] Basic live classes (no chat)
- [ ] Admin teacher dashboard
- [ ] Content upload tools
- [ ] Quiz builder (admin only)

---

## 8. Developer Requirements

### Edge Cases to Handle

| Scenario | Expected Behavior |
|----------|------------------|
| Offline mid-lesson | Save position locally. Resume when online. Show offline indicator. |
| Slow connection (<1 Mbps) | Show loading skeleton. Timeout after 10s with retry option. |
| Storage full | Warn before download. Suggest clearing old content. |
| Session expired | Redirect to login. Preserve current page for return. |
| Payment timeout | Show pending state. Allow retry. Don't double-charge. |
| Quiz submitted offline | Queue submission. Sync when online. Show pending indicator. |

### Error Handling
- All API calls: Show toast on failure with retry button
- Network errors: Offer cached version if available
- Video errors: Fallback to text content if exists
- Payment errors: Clear error message in French + support contact

### API Conventions
- Auth: JWT in Authorization header
- Errors: `{ error: string, code: string }`
- Pagination: `{ data: [], total: number, page: number }`
- Timestamps: ISO 8601 format

---

## File References

### Core Files (Focus Here)
```
frontend/src/views/course/CourseCatalogView.vue
frontend/src/views/course/CourseDetailView.vue
frontend/src/views/course/MyCoursesView.vue
frontend/src/views/content/LessonView.vue
frontend/src/views/quiz/QuizView.vue
frontend/src/views/exam/MockExamView.vue
frontend/src/views/exam/ExamDashboardView.vue
frontend/src/stores/course.ts
frontend/src/stores/enrollment.ts
frontend/src/stores/content.ts
frontend/src/stores/quiz.ts
frontend/src/stores/progress.ts
frontend/src/stores/offline.ts
```

### Files to Simplify/Delete
```
frontend/src/views/social/          # DELETE (keep simple Q&A only)
frontend/src/views/groups/          # DELETE entirely
frontend/src/stores/experiments.ts  # DELETE
frontend/src/stores/personalization.ts # DELETE
frontend/src/stores/gamification.ts # SIMPLIFY (10 badges max)
```

---

*This PRD focuses on what matters: helping students pass exams. Everything else is noise.*
