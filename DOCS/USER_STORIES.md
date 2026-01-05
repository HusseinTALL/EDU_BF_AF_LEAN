# EduBF - User Stories & Use Cases

**Version:** 1.0
**Date:** January 5, 2026
**Reference:** PRD_LEAN.md v1.0

---

## Table of Contents
1. [User Personas & Role Hierarchy](#1-user-personas--role-hierarchy)
2. [Epic Overview](#2-epic-overview)
3. [Authentication Stories](#3-authentication-stories)
4. [Course Catalog & Enrollment Stories](#4-course-catalog--enrollment-stories)
5. [Content & Learning Stories](#5-content--learning-stories)
6. [Quiz Stories](#6-quiz-stories)
7. [Mock Exam Stories](#7-mock-exam-stories)
8. [Progress Tracking Stories](#8-progress-tracking-stories)
9. [Offline & Download Stories](#9-offline--download-stories)
10. [Subscription & Payment Stories](#10-subscription--payment-stories)
11. [Q&A Stories](#11-qa-stories)
12. [Gamification Stories](#12-gamification-stories)
13. [Notification Stories](#13-notification-stories)
14. [Teacher Stories](#14-teacher-stories)
15. [Admin Stories](#15-admin-stories)
16. [Super Admin Stories](#16-super-admin-stories)
17. [Use Case Diagrams](#17-use-case-diagrams)

---

## 1. User Personas & Role Hierarchy

### 1.0 Role Hierarchy

```
┌─────────────────────────────────────────────────────────────────────┐
│                        ROLE HIERARCHY                                │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│   ┌─────────────┐                                                   │
│   │SUPER ADMIN  │ ◄── Full system control, manage all              │
│   └──────┬──────┘                                                   │
│          │                                                          │
│          ▼                                                          │
│   ┌─────────────┐                                                   │
│   │   ADMIN     │ ◄── Manage teachers, analytics, content approval │
│   └──────┬──────┘                                                   │
│          │                                                          │
│          ▼                                                          │
│   ┌─────────────┐                                                   │
│   │  TEACHER    │ ◄── Create content, answer Q&A, view progress    │
│   └──────┬──────┘                                                   │
│          │                                                          │
│          ▼                                                          │
│   ┌─────────────┐                                                   │
│   │  STUDENT    │ ◄── Learn, take quizzes, subscribe               │
│   └─────────────┘                                                   │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

| Role | Permissions |
|------|-------------|
| **Student** | View content, take quizzes/exams, track progress, subscribe, ask questions |
| **Teacher** | All Student permissions + Create/edit content, answer Q&A, view class progress |
| **Admin** | All Teacher permissions + Manage teachers, approve content, view analytics, manage subscriptions |
| **Super Admin** | All Admin permissions + Manage admins, system config, payment config, full data access |

### 1.1 Primary: Ibrahim (Student)
| Attribute | Details |
|-----------|---------|
| **Age** | 15 years old |
| **Location** | Ouagadougou, Burkina Faso |
| **Device** | Mid-range Android phone (2GB RAM) |
| **Network** | 3G connection, often unreliable |
| **Goal** | Pass BEPC exam |
| **Pain Points** | No access to quality tutoring, expensive textbooks, unreliable internet |
| **Tech Savvy** | Moderate - uses WhatsApp, YouTube |

### 1.2 Teacher: Madame Ouédraogo
| Attribute | Details |
|-----------|---------|
| **Age** | 35 years old |
| **Role** | Mathematics teacher, content creator |
| **Device** | Laptop + Android phone |
| **Network** | WiFi at school, 3G at home |
| **Goal** | Create quality content, help students succeed |
| **Pain Points** | Limited tools for content creation, can't track student progress easily |

### 1.3 Admin: Monsieur Kaboré
| Attribute | Details |
|-----------|---------|
| **Age** | 42 years old |
| **Role** | School administrator, platform moderator |
| **Device** | Laptop |
| **Network** | WiFi |
| **Goal** | Ensure content quality, manage teachers, track platform success |
| **Pain Points** | Need visibility into teacher activity, content approval bottlenecks |

### 1.4 Super Admin: System Administrator
| Attribute | Details |
|-----------|---------|
| **Age** | 30 years old |
| **Role** | Platform owner / Technical lead |
| **Device** | Laptop |
| **Network** | WiFi |
| **Goal** | Maintain platform, manage all users, configure payments, ensure uptime |
| **Pain Points** | Need full control over all aspects of the system |

---

## 2. Epic Overview

| Epic ID | Epic Name | Priority | Sprint |
|---------|-----------|----------|--------|
| E-01 | User Authentication | Must Have | Month 1 |
| E-02 | Course Catalog & Enrollment | Must Have | Month 1 |
| E-03 | Content & Lessons | Must Have | Month 1-2 |
| E-04 | Quiz System | Must Have | Month 1-2 |
| E-05 | Mock Exams | Must Have | Month 3 |
| E-06 | Progress Tracking | Must Have | Month 2 |
| E-07 | Offline Support | Must Have | Month 5 |
| E-08 | Subscriptions & Payments | Must Have | Month 4 |
| E-09 | Q&A System | Must Have | Month 2 |
| E-10 | Gamification (XP/Levels) | Should Have | Month 5 |
| E-11 | Notifications | Should Have | Month 5 |
| E-12 | Teacher Tools | Should Have | Month 6 |
| E-13 | Exam Readiness Dashboard | Should Have | Month 4 |
| E-14 | Admin Management | Should Have | Month 6 |
| E-15 | Super Admin System | Should Have | Month 6 |

---

## 3. Authentication Stories

### US-3.1: User Registration with Email
**As a** student
**I want to** create an account using my email address
**So that** I can access the learning platform

**Acceptance Criteria:**
- [ ] User can enter email, password, first name, last name
- [ ] Password must be at least 8 characters with 1 number
- [ ] Email must be unique (show error if exists)
- [ ] Confirmation email is sent (optional for MVP)
- [ ] User is automatically logged in after registration
- [ ] User is redirected to home page

**Priority:** Must Have | **Story Points:** 3

---

### US-3.2: User Registration with Phone
**As a** student
**I want to** create an account using my phone number
**So that** I can register without needing an email

**Acceptance Criteria:**
- [ ] User can enter phone number (+226 format), password, first name, last name
- [ ] Phone number must be valid Burkina Faso format
- [ ] Phone number must be unique
- [ ] SMS verification code is sent (optional for MVP)
- [ ] User is automatically logged in after registration

**Priority:** Must Have | **Story Points:** 3

---

### US-3.3: User Login
**As a** registered user
**I want to** log in with my email/phone and password
**So that** I can access my learning content and progress

**Acceptance Criteria:**
- [ ] User can enter email OR phone number
- [ ] System detects if input is email or phone
- [ ] Show "Invalid credentials" on wrong password (don't reveal which field is wrong)
- [ ] Lock account after 5 failed attempts (15 min cooldown)
- [ ] "Remember me" checkbox keeps user logged in for 30 days
- [ ] Redirect to previously requested page after login

**Priority:** Must Have | **Story Points:** 2

---

### US-3.4: Password Reset
**As a** user who forgot my password
**I want to** reset my password via email or SMS
**So that** I can regain access to my account

**Acceptance Criteria:**
- [ ] User enters email or phone number
- [ ] Reset link/code sent to email or SMS
- [ ] Link/code expires after 1 hour
- [ ] User can set new password
- [ ] All existing sessions are invalidated
- [ ] User is logged in with new password

**Priority:** Must Have | **Story Points:** 3

---

### US-3.5: Logout
**As a** logged-in user
**I want to** log out of my account
**So that** I can secure my account on shared devices

**Acceptance Criteria:**
- [ ] Logout button accessible from menu
- [ ] Confirmation prompt before logout
- [ ] Clear local session and tokens
- [ ] Redirect to login page
- [ ] Downloaded content remains available

**Priority:** Must Have | **Story Points:** 1

---

### US-3.6: Session Management
**As a** user
**I want to** stay logged in across app restarts
**So that** I don't have to log in every time

**Acceptance Criteria:**
- [ ] Access token refreshed automatically before expiry
- [ ] Session persists after app close
- [ ] Session expires after 30 days of inactivity
- [ ] Graceful redirect to login when session expires
- [ ] Current page preserved for return after re-login

**Priority:** Must Have | **Story Points:** 2

---

## 4. Course Catalog & Enrollment Stories

### US-4.1: Browse Course Catalog
**As a** student
**I want to** browse all published courses
**So that** I can find courses to study

**Acceptance Criteria:**
- [ ] Display all APPROVED courses from all teachers
- [ ] Show course thumbnail, title, teacher name
- [ ] Show course stats (chapters, lessons, duration)
- [ ] Filter by subject
- [ ] Filter by exam type (BEPC/BAC)
- [ ] Search by course title
- [ ] Sort by: newest, popular, alphabetical

**Priority:** Must Have | **Story Points:** 3

---

### US-4.2: View Course Details
**As a** student
**I want to** view course details before enrolling
**So that** I can decide if the course is right for me

**Acceptance Criteria:**
- [ ] Show course title, description, thumbnail
- [ ] Show teacher name and profile
- [ ] Show chapter list with lesson counts
- [ ] Show total duration
- [ ] Show enrollment count
- [ ] Show "Enroll" button (or "Go to Course" if already enrolled)
- [ ] Preview first lesson (if allowed)

**Priority:** Must Have | **Story Points:** 2

---

### US-4.3: Enroll in Course
**As a** student
**I want to** enroll in a course
**So that** I can access its content

**Acceptance Criteria:**
- [ ] Click "Enroll" button on course page
- [ ] Confirmation message shown
- [ ] Course added to "My Courses"
- [ ] Redirect to course content
- [ ] Premium courses require active subscription
- [ ] Cannot enroll in same course twice

**Priority:** Must Have | **Story Points:** 2

---

### US-4.4: View My Enrolled Courses
**As a** student
**I want to** see all courses I'm enrolled in
**So that** I can continue learning

**Acceptance Criteria:**
- [ ] "My Courses" section in app
- [ ] Show enrolled courses with progress %
- [ ] Show last accessed date
- [ ] Sort by: last accessed, progress, enrollment date
- [ ] Filter: in progress, completed
- [ ] "Continue" button on each course

**Priority:** Must Have | **Story Points:** 2

---

### US-4.5: Unenroll from Course
**As a** student
**I want to** unenroll from a course
**So that** I can clean up my course list

**Acceptance Criteria:**
- [ ] Unenroll option in course settings
- [ ] Confirmation dialog "Your progress will be saved"
- [ ] Course removed from "My Courses"
- [ ] Progress preserved (can re-enroll later)
- [ ] Cannot unenroll from completed courses

**Priority:** Should Have | **Story Points:** 1

---

## 5. Content & Learning Stories

### US-5.1: Browse Subjects
**As a** student
**I want to** see all available subjects
**So that** I can choose what to study

**Acceptance Criteria:**
- [ ] Display subject list with icons and names
- [ ] Show subject name in French
- [ ] Display number of chapters per subject
- [ ] Show progress percentage per subject (if started)
- [ ] Filter by exam type (BEPC/BAC)
- [ ] Subjects ordered by curriculum importance

**Priority:** Must Have | **Story Points:** 2

---

### US-5.2: Browse Chapters
**As a** student
**I want to** see all chapters within a subject
**So that** I can navigate to specific topics

**Acceptance Criteria:**
- [ ] Display chapter list with names and descriptions
- [ ] Show lesson count per chapter
- [ ] Show completion percentage per chapter
- [ ] Indicate locked chapters (for free vs premium)
- [ ] Chapters ordered by curriculum sequence
- [ ] Breadcrumb navigation back to subjects

**Priority:** Must Have | **Story Points:** 2

---

### US-5.3: Browse Lessons
**As a** student
**I want to** see all lessons within a chapter
**So that** I can choose a specific lesson to study

**Acceptance Criteria:**
- [ ] Display lesson list with titles and thumbnails
- [ ] Show video duration for each lesson
- [ ] Indicate completed lessons with checkmark
- [ ] Show "In Progress" for partially watched lessons
- [ ] Show download status icon (downloaded/not downloaded)
- [ ] Premium content shows lock icon for free users

**Priority:** Must Have | **Story Points:** 2

---

### US-5.4: Watch Video Lesson
**As a** student
**I want to** watch a video lesson
**So that** I can learn the content

**Acceptance Criteria:**
- [ ] Video player with play/pause controls
- [ ] Progress bar with seek functionality
- [ ] Current time and total duration display
- [ ] Fullscreen toggle
- [ ] Video quality adapts to network speed (480p default)
- [ ] Loading indicator while buffering
- [ ] Retry button on playback error

**Priority:** Must Have | **Story Points:** 5

---

### US-5.5: Resume Video Playback
**As a** student
**I want to** resume a video from where I left off
**So that** I don't have to find my place again

**Acceptance Criteria:**
- [ ] Save video position every 5 seconds
- [ ] On reopening, prompt "Resume from X:XX?"
- [ ] Option to start from beginning
- [ ] Position saved both locally and on server
- [ ] Works offline (syncs when online)

**Priority:** Must Have | **Story Points:** 3

---

### US-5.6: Read Lesson Text Content
**As a** student
**I want to** read the text content of a lesson
**So that** I can review without watching the video

**Acceptance Criteria:**
- [ ] Text content displayed below video
- [ ] Formatted with headings, lists, bold text
- [ ] Images load lazily
- [ ] Text available offline when lesson downloaded
- [ ] Fallback to text if video fails to load

**Priority:** Must Have | **Story Points:** 2

---

### US-5.7: Mark Lesson as Complete
**As a** student
**I want to** mark a lesson as complete
**So that** I can track what I've studied

**Acceptance Criteria:**
- [ ] Auto-complete when video reaches 90%
- [ ] Manual "Mark Complete" button
- [ ] Completion updates progress percentage
- [ ] XP awarded on completion
- [ ] Confetti animation on first completion

**Priority:** Must Have | **Story Points:** 2

---

## 6. Quiz Stories

### US-6.1: View Available Quizzes
**As a** student
**I want to** see quizzes available for a lesson
**So that** I can test my knowledge

**Acceptance Criteria:**
- [ ] Quiz button visible on lesson page
- [ ] Show quiz title and question count
- [ ] Show previous best score (if attempted)
- [ ] Show pass/fail status of last attempt
- [ ] Quiz list also accessible from chapter view

**Priority:** Must Have | **Story Points:** 2

---

### US-6.2: Start Quiz
**As a** student
**I want to** start a quiz
**So that** I can test my understanding

**Acceptance Criteria:**
- [ ] Show quiz info before starting (questions, time limit if any)
- [ ] "Start Quiz" button
- [ ] Load all questions before starting
- [ ] Show first question immediately
- [ ] Start timer if quiz is timed

**Priority:** Must Have | **Story Points:** 2

---

### US-6.3: Answer Multiple Choice Question
**As a** student
**I want to** answer a multiple choice question
**So that** I can complete the quiz

**Acceptance Criteria:**
- [ ] Display question text clearly
- [ ] Show 4 answer options (A, B, C, D)
- [ ] Tap to select an answer
- [ ] Selected answer highlighted
- [ ] Can change answer before moving on
- [ ] "Next" button to proceed

**Priority:** Must Have | **Story Points:** 2

---

### US-6.4: Navigate Quiz Questions
**As a** student
**I want to** navigate between questions
**So that** I can review and change my answers

**Acceptance Criteria:**
- [ ] Previous/Next buttons
- [ ] Question number indicator (e.g., "3 of 10")
- [ ] Progress bar showing completion
- [ ] Question navigator (grid of numbers)
- [ ] Unanswered questions highlighted differently
- [ ] Jump to any question by tapping number

**Priority:** Must Have | **Story Points:** 3

---

### US-6.5: Submit Quiz
**As a** student
**I want to** submit my quiz answers
**So that** I can see my results

**Acceptance Criteria:**
- [ ] "Submit" button on last question
- [ ] Warning if unanswered questions exist
- [ ] Confirmation dialog before submit
- [ ] Show loading while calculating score
- [ ] Cannot submit twice (prevent double-tap)

**Priority:** Must Have | **Story Points:** 2

---

### US-6.6: View Quiz Results with Feedback
**As a** student
**I want to** see my quiz results with explanations
**So that** I can learn from my mistakes

**Acceptance Criteria:**
- [ ] Display score (e.g., "8/10 - 80%")
- [ ] Pass/Fail indicator (pass = 60%+)
- [ ] List all questions with:
  - My answer (highlighted red if wrong)
  - Correct answer (highlighted green)
  - Explanation text
- [ ] "Retry Quiz" button
- [ ] "Back to Lesson" button
- [ ] XP earned displayed

**Priority:** Must Have | **Story Points:** 3

---

### US-6.7: Retry Quiz
**As a** student
**I want to** retry a quiz
**So that** I can improve my score

**Acceptance Criteria:**
- [ ] "Retry" button on results page
- [ ] Questions may be shuffled
- [ ] Answer options may be shuffled
- [ ] Previous attempt saved in history
- [ ] No limit on retry attempts

**Priority:** Must Have | **Story Points:** 1

---

## 7. Mock Exam Stories

### US-7.1: View Available Mock Exams
**As a** student
**I want to** see available mock exams
**So that** I can practice for the real exam

**Acceptance Criteria:**
- [ ] Separate "Mock Exams" section in app
- [ ] Filter by exam type (BEPC/BAC)
- [ ] Show exam title, subject, question count
- [ ] Show time limit (e.g., "2 hours")
- [ ] Show previous attempts and scores
- [ ] Indicate if never attempted

**Priority:** Must Have | **Story Points:** 2

---

### US-7.2: Start Timed Mock Exam
**As a** student
**I want to** start a timed mock exam
**So that** I can simulate real exam conditions

**Acceptance Criteria:**
- [ ] Show exam rules before starting
- [ ] Confirm dialog "Start Exam? Timer will begin."
- [ ] Timer displayed prominently throughout
- [ ] Timer counts down (not up)
- [ ] Warning at 10 minutes remaining
- [ ] Warning at 1 minute remaining
- [ ] Cannot pause timer once started

**Priority:** Must Have | **Story Points:** 3

---

### US-7.3: Auto-Submit on Timeout
**As a** student taking a mock exam
**I want** the exam to auto-submit when time expires
**So that** the experience matches real exam conditions

**Acceptance Criteria:**
- [ ] Full-screen warning at 0:00
- [ ] 5-second countdown before auto-submit
- [ ] Submit all answered questions
- [ ] Unanswered questions marked as wrong
- [ ] Show results page after submit

**Priority:** Must Have | **Story Points:** 2

---

### US-7.4: View Detailed Exam Results
**As a** student
**I want to** see detailed mock exam results
**So that** I can understand my performance

**Acceptance Criteria:**
- [ ] Overall score and percentage
- [ ] Pass/Fail status (60% pass threshold)
- [ ] Score breakdown by subject/topic
- [ ] Time taken vs time allowed
- [ ] Comparison to previous attempts
- [ ] List of wrong answers with explanations
- [ ] "Review All Questions" option

**Priority:** Must Have | **Story Points:** 3

---

### US-7.5: Review Exam Questions
**As a** student
**I want to** review my exam answers after completion
**So that** I can learn from mistakes

**Acceptance Criteria:**
- [ ] Navigate through all questions
- [ ] See my answer vs correct answer
- [ ] See explanation for each question
- [ ] Filter to show only wrong answers
- [ ] No ability to change answers (read-only)

**Priority:** Must Have | **Story Points:** 2

---

## 8. Progress Tracking Stories

### US-8.1: View Overall Progress
**As a** student
**I want to** see my overall learning progress
**So that** I know how much I've completed

**Acceptance Criteria:**
- [ ] Progress page/dashboard accessible from menu
- [ ] Overall percentage across all subjects
- [ ] Visual progress bar
- [ ] Total lessons completed / total lessons
- [ ] Total quizzes passed / total quizzes

**Priority:** Must Have | **Story Points:** 2

---

### US-8.2: View Subject Progress
**As a** student
**I want to** see my progress per subject
**So that** I know which subjects need more attention

**Acceptance Criteria:**
- [ ] List of subjects with progress bars
- [ ] Percentage complete per subject
- [ ] Chapters completed / total chapters
- [ ] Average quiz score per subject
- [ ] Color coding (red < 40%, yellow 40-70%, green > 70%)

**Priority:** Must Have | **Story Points:** 2

---

### US-8.3: View Chapter Progress
**As a** student
**I want to** see my progress per chapter
**So that** I can identify gaps in my learning

**Acceptance Criteria:**
- [ ] List of chapters with completion status
- [ ] Lessons completed count
- [ ] Quiz scores for chapter
- [ ] Checkmark for fully completed chapters
- [ ] "Continue" button for in-progress chapters

**Priority:** Must Have | **Story Points:** 2

---

### US-8.4: View Exam Readiness Score
**As a** student
**I want to** see my exam readiness score
**So that** I know if I'm prepared for the exam

**Acceptance Criteria:**
- [ ] Overall readiness percentage (0-100%)
- [ ] Readiness level label (Not Ready, Getting There, Almost Ready, Ready!)
- [ ] Subject-by-subject readiness breakdown
- [ ] Days until exam countdown
- [ ] Trend indicator (improving, declining, stable)
- [ ] Recommended actions to improve

**Priority:** Should Have | **Story Points:** 3

---

### US-8.5: Identify Weak Areas
**As a** student
**I want to** see my weakest topics
**So that** I can focus my study time effectively

**Acceptance Criteria:**
- [ ] List of bottom 3 chapters by quiz score
- [ ] Average score shown for each weak area
- [ ] Number of attempts shown
- [ ] "Practice Now" button for each
- [ ] Recalculated after each quiz attempt

**Priority:** Should Have | **Story Points:** 3

---

### US-8.6: View Learning Streak
**As a** student
**I want to** see my daily learning streak
**So that** I stay motivated to study every day

**Acceptance Criteria:**
- [ ] Current streak (days in a row)
- [ ] Longest streak ever
- [ ] Calendar view of study days
- [ ] Streak breaks highlighted
- [ ] Streak preserved if studied before midnight

**Priority:** Should Have | **Story Points:** 2

---

## 9. Offline & Download Stories

### US-9.1: Download Lesson for Offline
**As a** student
**I want to** download a lesson
**So that** I can study without internet

**Acceptance Criteria:**
- [ ] Download button on each lesson
- [ ] Download progress indicator (percentage)
- [ ] Downloaded lessons marked with icon
- [ ] Video + text content saved
- [ ] Associated quiz also downloaded
- [ ] Notification when download complete

**Priority:** Must Have | **Story Points:** 5

---

### US-9.2: Download Chapter/Subject
**As a** student
**I want to** download an entire chapter or subject
**So that** I can study offline efficiently

**Acceptance Criteria:**
- [ ] "Download All" button on chapter/subject page
- [ ] Show total download size before confirming
- [ ] Progress bar for batch download
- [ ] Option to cancel batch download
- [ ] Resume if interrupted

**Priority:** Should Have | **Story Points:** 3

---

### US-9.3: View Downloaded Content
**As a** student
**I want to** see all my downloaded content
**So that** I can access it when offline

**Acceptance Criteria:**
- [ ] "Downloads" section in app
- [ ] List of downloaded lessons with size
- [ ] Total storage used
- [ ] Sort by download date
- [ ] Filter by subject

**Priority:** Must Have | **Story Points:** 2

---

### US-9.4: Delete Downloaded Content
**As a** student
**I want to** delete downloaded content
**So that** I can free up storage space

**Acceptance Criteria:**
- [ ] Delete button on each downloaded item
- [ ] Confirmation dialog before delete
- [ ] "Delete All" option
- [ ] Show space that will be freed
- [ ] Progress stays intact after delete

**Priority:** Must Have | **Story Points:** 2

---

### US-9.5: Study Offline
**As a** student
**I want to** study using downloaded content
**So that** I can learn without internet

**Acceptance Criteria:**
- [ ] Downloaded lessons playable offline
- [ ] Text content readable offline
- [ ] Quizzes workable offline
- [ ] Offline indicator shown in UI
- [ ] "You're offline" banner when disconnected

**Priority:** Must Have | **Story Points:** 3

---

### US-9.6: Sync Progress When Online
**As a** student
**I want to** sync my offline progress when I'm online again
**So that** my progress is saved to the server

**Acceptance Criteria:**
- [ ] Auto-sync when connection restored
- [ ] "Syncing..." indicator
- [ ] "Last synced: X minutes ago" display
- [ ] Manual "Sync Now" button
- [ ] Queue multiple updates if offline for extended period
- [ ] Handle sync conflicts gracefully (last-write-wins)

**Priority:** Must Have | **Story Points:** 3

---

### US-9.7: Submit Quiz Offline
**As a** student
**I want to** submit a quiz while offline
**So that** I can continue learning without waiting for internet

**Acceptance Criteria:**
- [ ] Quiz submittable offline
- [ ] Local score calculated immediately
- [ ] "Pending sync" indicator on result
- [ ] Auto-sync when online
- [ ] Final score updated after sync (if different)

**Priority:** Must Have | **Story Points:** 3

---

### US-9.8: Manage Download Storage
**As a** student
**I want to** see how much storage I'm using
**So that** I can manage my device space

**Acceptance Criteria:**
- [ ] Storage used by app displayed
- [ ] Storage limit warning (150MB threshold)
- [ ] Suggest content to delete (oldest first)
- [ ] Prevent download if insufficient space
- [ ] Clear cache option (keeps downloads)

**Priority:** Should Have | **Story Points:** 2

---

### US-9.9: Auto-Expire Old Downloads
**As a** student
**I want** old downloads to expire automatically
**So that** my storage doesn't fill up

**Acceptance Criteria:**
- [ ] Downloads expire after 7 days
- [ ] Warning 1 day before expiration
- [ ] Option to extend expiration
- [ ] Expired content auto-deleted on app open
- [ ] Progress preserved after deletion

**Priority:** Should Have | **Story Points:** 2

---

## 10. Subscription & Payment Stories

### US-10.1: View Subscription Plans
**As a** student
**I want to** see available subscription plans
**So that** I can choose one to access premium content

**Acceptance Criteria:**
- [ ] Subscription page accessible from menu
- [ ] Display monthly plan (5,000 FCFA)
- [ ] List features included (all content, mock exams, Q&A)
- [ ] Highlight current plan if subscribed
- [ ] Show expiry date if subscribed

**Priority:** Must Have | **Story Points:** 2

---

### US-10.2: Subscribe with Orange Money
**As a** student
**I want to** pay with Orange Money
**So that** I can subscribe using my mobile money

**Acceptance Criteria:**
- [ ] "Pay with Orange Money" button
- [ ] Enter phone number
- [ ] Redirect to Orange Money payment page
- [ ] Receive payment confirmation
- [ ] Subscription activated immediately
- [ ] Receipt sent via SMS

**Priority:** Must Have | **Story Points:** 5

---

### US-10.3: Subscribe with Moov Money
**As a** student
**I want to** pay with Moov Money
**So that** I can use my preferred mobile money provider

**Acceptance Criteria:**
- [ ] "Pay with Moov Money" button
- [ ] Enter phone number
- [ ] Redirect to Moov payment page
- [ ] Receive payment confirmation
- [ ] Subscription activated immediately
- [ ] Receipt sent via SMS

**Priority:** Must Have | **Story Points:** 5

---

### US-10.4: View Subscription Status
**As a** subscribed user
**I want to** see my subscription status
**So that** I know when it expires

**Acceptance Criteria:**
- [ ] Display current plan name
- [ ] Show start date and end date
- [ ] Days remaining until expiry
- [ ] Renewal reminder at 7 days before expiry
- [ ] "Renew" button when expiring soon

**Priority:** Must Have | **Story Points:** 2

---

### US-10.5: Handle Payment Failure
**As a** student making a payment
**I want to** see clear error messages if payment fails
**So that** I can try again or get help

**Acceptance Criteria:**
- [ ] Clear error message in French
- [ ] Specific reason if available (insufficient funds, timeout, etc.)
- [ ] "Try Again" button
- [ ] "Contact Support" option
- [ ] No duplicate charges on retry
- [ ] Transaction ID for support reference

**Priority:** Must Have | **Story Points:** 2

---

### US-10.6: Handle Payment Timeout
**As a** student making a payment
**I want to** know if my payment is pending
**So that** I don't pay twice

**Acceptance Criteria:**
- [ ] "Payment Pending" status displayed
- [ ] Check status button
- [ ] Auto-refresh status every 30 seconds
- [ ] Email/SMS notification when completed
- [ ] Clear messaging about not retrying yet

**Priority:** Must Have | **Story Points:** 2

---

### US-10.7: Access Premium Content
**As a** subscribed user
**I want to** access all premium content
**So that** I can study everything

**Acceptance Criteria:**
- [ ] No lock icons on any content
- [ ] All videos playable
- [ ] All mock exams accessible
- [ ] No upgrade prompts shown
- [ ] Seamless experience

**Priority:** Must Have | **Story Points:** 2

---

### US-10.8: Prompt Upgrade for Free Users
**As a** free user
**I want to** be prompted to upgrade when accessing premium content
**So that** I know I need to subscribe

**Acceptance Criteria:**
- [ ] Lock icon on premium content
- [ ] Modal when tapping locked content
- [ ] "This content requires subscription"
- [ ] "Subscribe" button in modal
- [ ] "Later" to dismiss
- [ ] Show pricing in modal

**Priority:** Must Have | **Story Points:** 2

---

## 11. Q&A Stories

### US-11.1: Ask Question on Lesson
**As a** student
**I want to** ask a question about a lesson
**So that** I can get help understanding the content

**Acceptance Criteria:**
- [ ] "Ask a Question" button on lesson page
- [ ] Text input field (max 500 characters)
- [ ] Submit button
- [ ] One question per lesson per user (simplicity)
- [ ] Confirmation that question was sent
- [ ] Question visible in lesson's Q&A section

**Priority:** Must Have | **Story Points:** 2

---

### US-11.2: View Questions on Lesson
**As a** student
**I want to** see questions from other students
**So that** I can learn from their questions too

**Acceptance Criteria:**
- [ ] Q&A section at bottom of lesson
- [ ] List of questions with answers
- [ ] Show student name (or anonymous)
- [ ] Show date asked
- [ ] Show teacher answer if available
- [ ] Paginate if more than 10 questions

**Priority:** Must Have | **Story Points:** 2

---

### US-11.3: View Answer to My Question
**As a** student
**I want to** see when my question is answered
**So that** I can learn from the teacher's response

**Acceptance Criteria:**
- [ ] Notification when question answered
- [ ] My question highlighted in Q&A list
- [ ] Teacher's answer displayed clearly
- [ ] Teacher name shown
- [ ] Answer date shown

**Priority:** Must Have | **Story Points:** 2

---

## 12. Gamification Stories

### US-12.1: Earn XP for Completing Lessons
**As a** student
**I want to** earn XP when I complete lessons
**So that** I feel rewarded for studying

**Acceptance Criteria:**
- [ ] +10 XP for completing a lesson
- [ ] XP animation on completion
- [ ] Total XP visible in profile
- [ ] XP only awarded once per lesson

**Priority:** Should Have | **Story Points:** 2

---

### US-12.2: Earn XP for Passing Quizzes
**As a** student
**I want to** earn XP when I pass quizzes
**So that** I'm motivated to do well

**Acceptance Criteria:**
- [ ] +20 XP for passing quiz (≥60%)
- [ ] +30 XP for perfect score (100%)
- [ ] XP shown on results page
- [ ] Bonus XP for first attempt pass

**Priority:** Should Have | **Story Points:** 2

---

### US-12.3: Level Up
**As a** student
**I want to** level up as I earn XP
**So that** I can see my progress

**Acceptance Criteria:**
- [ ] 5 levels total
- [ ] Level thresholds: 100, 300, 600, 1000, 1500 XP
- [ ] Level up animation/celebration
- [ ] Current level displayed in profile
- [ ] Progress bar to next level

**Priority:** Should Have | **Story Points:** 2

---

### US-12.4: View My Level and XP
**As a** student
**I want to** see my current level and XP
**So that** I know my standing

**Acceptance Criteria:**
- [ ] Level badge in header/profile
- [ ] Total XP displayed
- [ ] XP to next level shown
- [ ] Level name (Beginner, Intermediate, Advanced, Expert, Master)

**Priority:** Should Have | **Story Points:** 1

---

### US-12.5: Earn Streak Bonus XP
**As a** student
**I want to** earn bonus XP for study streaks
**So that** I'm motivated to study daily

**Acceptance Criteria:**
- [ ] +5 bonus XP for 3-day streak
- [ ] +10 bonus XP for 7-day streak
- [ ] +25 bonus XP for 30-day streak
- [ ] Streak displayed prominently
- [ ] Streak resets at midnight local time

**Priority:** Should Have | **Story Points:** 2

---

## 13. Notification Stories

### US-13.1: Receive Daily Study Reminder
**As a** student
**I want to** receive daily study reminders
**So that** I don't forget to study

**Acceptance Criteria:**
- [ ] Push notification at user-set time (default 6 PM)
- [ ] Message: "Time to study! Keep your streak going 🔥"
- [ ] Tapping opens app to home page
- [ ] Can disable in settings
- [ ] Respects phone's Do Not Disturb

**Priority:** Should Have | **Story Points:** 2

---

### US-13.2: Receive Streak Warning
**As a** student
**I want to** be warned before losing my streak
**So that** I can maintain my progress

**Acceptance Criteria:**
- [ ] Notification at 8 PM if not studied today
- [ ] Message: "Don't lose your X-day streak! Study now."
- [ ] Only sent if streak > 0
- [ ] Tapping opens app

**Priority:** Should Have | **Story Points:** 2

---

### US-13.3: Receive Exam Countdown Alerts
**As a** student
**I want to** receive countdown alerts before exams
**So that** I stay focused on preparation

**Acceptance Criteria:**
- [ ] Notification at 30, 14, 7, 3, 1 days before exam
- [ ] Message includes days remaining and readiness score
- [ ] "Study weak areas" action button
- [ ] Exam date set in user profile

**Priority:** Should Have | **Story Points:** 2

---

### US-13.4: Receive Question Answered Notification
**As a** student
**I want to** be notified when my question is answered
**So that** I can see the response quickly

**Acceptance Criteria:**
- [ ] Push notification when teacher answers
- [ ] Message: "Your question was answered!"
- [ ] Tapping opens the specific lesson Q&A
- [ ] In-app notification also shown

**Priority:** Should Have | **Story Points:** 2

---

### US-13.5: Manage Notification Preferences
**As a** student
**I want to** control which notifications I receive
**So that** I'm not overwhelmed

**Acceptance Criteria:**
- [ ] Settings page with notification toggles
- [ ] Daily reminder: on/off + time picker
- [ ] Streak warnings: on/off
- [ ] Exam alerts: on/off
- [ ] Q&A answers: on/off
- [ ] All notifications: master toggle

**Priority:** Should Have | **Story Points:** 2

---

## 14. Teacher Stories

### US-14.1: Access Teacher Dashboard
**As a** teacher
**I want to** access the teacher dashboard
**So that** I can manage my content and see student progress

**Acceptance Criteria:**
- [ ] Dashboard accessible only to teacher/admin/super_admin roles
- [ ] Overview of my content statistics
- [ ] Quick links to create content
- [ ] Recent activity feed
- [ ] Student progress summary for my content
- [ ] Pending Q&A questions count

**Priority:** Should Have | **Story Points:** 2

---

### US-14.2: Create New Lesson
**As a** teacher
**I want to** create a new lesson
**So that** students have content to learn

**Acceptance Criteria:**
- [ ] Form with title, chapter selection, order
- [ ] Video upload (max 500MB)
- [ ] Video processing status
- [ ] Rich text editor for content
- [ ] Save as draft / Publish
- [ ] Preview before publishing

**Priority:** Should Have | **Story Points:** 5

---

### US-14.3: Edit Existing Lesson
**As a** teacher
**I want to** edit an existing lesson
**So that** I can fix errors or update content

**Acceptance Criteria:**
- [ ] Edit button on lesson management page
- [ ] All fields editable
- [ ] Replace video option
- [ ] Version history (basic)
- [ ] Save changes confirmation

**Priority:** Should Have | **Story Points:** 3

---

### US-14.4: Create Quiz
**As a** teacher
**I want to** create a quiz for a lesson
**So that** students can test their knowledge

**Acceptance Criteria:**
- [ ] Quiz builder interface
- [ ] Add question with 4 answer options
- [ ] Mark correct answer
- [ ] Add explanation text
- [ ] Set pass score (default 60%)
- [ ] Optional time limit
- [ ] Preview quiz before saving

**Priority:** Should Have | **Story Points:** 5

---

### US-14.5: Create Mock Exam
**As a** teacher
**I want to** create a mock exam
**So that** students can practice for real exams

**Acceptance Criteria:**
- [ ] Select exam type (BEPC/BAC)
- [ ] Select subjects to include
- [ ] Set time limit
- [ ] Add questions (or select from pool)
- [ ] Set passing score
- [ ] Schedule availability dates

**Priority:** Should Have | **Story Points:** 5

---

### US-14.6: Answer Student Questions
**As a** teacher
**I want to** answer student questions
**So that** I can help them understand

**Acceptance Criteria:**
- [ ] View list of unanswered questions
- [ ] Filter by subject/lesson
- [ ] Text input for answer
- [ ] Submit answer
- [ ] Student notified of answer
- [ ] Mark question as answered

**Priority:** Should Have | **Story Points:** 3

---

### US-14.7: View Student Progress
**As a** teacher
**I want to** see overall student progress
**So that** I can identify struggling areas

**Acceptance Criteria:**
- [ ] Dashboard with aggregate statistics
- [ ] Average quiz scores by subject
- [ ] Most failed questions list
- [ ] Active students count
- [ ] Content engagement metrics

**Priority:** Should Have | **Story Points:** 3

---

## 15. Admin Stories

### US-15.1: Access Admin Dashboard
**As an** admin
**I want to** access the admin dashboard
**So that** I can manage teachers, content, and view platform analytics

**Acceptance Criteria:**
- [ ] Dashboard accessible only to admin/super_admin roles
- [ ] Overview of platform statistics (users, content, revenue)
- [ ] Teacher management section
- [ ] Content approval queue
- [ ] Subscription analytics
- [ ] Quick access to all admin functions

**Priority:** Should Have | **Story Points:** 3

---

### US-15.2: Manage Teachers
**As an** admin
**I want to** manage teacher accounts
**So that** I can control who creates content

**Acceptance Criteria:**
- [ ] View list of all teachers
- [ ] Invite new teacher (send email/SMS invitation)
- [ ] Activate/deactivate teacher accounts
- [ ] View teacher's created content
- [ ] View teacher's activity log
- [ ] Cannot manage other admins (only Super Admin can)

**Priority:** Should Have | **Story Points:** 3

---

### US-15.3: Approve/Reject Content
**As an** admin
**I want to** approve or reject teacher-submitted content
**So that** only quality content is published

**Acceptance Criteria:**
- [ ] View pending content queue
- [ ] Preview lesson/quiz before approval
- [ ] Approve with one click
- [ ] Reject with required reason
- [ ] Notify teacher of decision
- [ ] Track approval history

**Priority:** Should Have | **Story Points:** 3

---

### US-15.4: View Platform Analytics
**As an** admin
**I want to** view platform analytics
**So that** I can track platform performance

**Acceptance Criteria:**
- [ ] Daily/weekly/monthly active users
- [ ] Lesson completion rates by subject
- [ ] Quiz pass rates by subject
- [ ] Popular content ranking
- [ ] Student retention metrics
- [ ] Export reports to CSV

**Priority:** Should Have | **Story Points:** 3

---

### US-15.5: Manage Subscriptions
**As an** admin
**I want to** view and manage student subscriptions
**So that** I can handle subscription issues

**Acceptance Criteria:**
- [ ] View all subscriptions (active, expired, cancelled)
- [ ] Search by student name/email/phone
- [ ] View payment history for subscription
- [ ] Manually extend subscription (with reason)
- [ ] Cannot process refunds (Super Admin only)
- [ ] Export subscription data

**Priority:** Should Have | **Story Points:** 3

---

### US-15.6: Handle Support Requests
**As an** admin
**I want to** view and respond to support requests
**So that** I can help users with issues

**Acceptance Criteria:**
- [ ] View support ticket queue
- [ ] Assign tickets to self
- [ ] Respond to tickets
- [ ] Mark tickets as resolved
- [ ] Escalate to Super Admin
- [ ] View ticket history

**Priority:** Should Have | **Story Points:** 3

---

### US-15.7: Manage Subjects and Chapters
**As an** admin
**I want to** create and organize subjects and chapters
**So that** content is properly structured

**Acceptance Criteria:**
- [ ] Create new subjects
- [ ] Edit subject details (name, icon, exam type)
- [ ] Create chapters within subjects
- [ ] Reorder chapters
- [ ] Archive (soft delete) subjects/chapters
- [ ] Cannot delete subjects with content (must reassign first)

**Priority:** Should Have | **Story Points:** 3

---

## 16. Super Admin Stories

### US-16.1: Access Super Admin Dashboard
**As a** super admin
**I want to** access the super admin dashboard
**So that** I have full control over the platform

**Acceptance Criteria:**
- [ ] Dashboard accessible only to super_admin role
- [ ] All admin dashboard features
- [ ] System health monitoring
- [ ] Admin management section
- [ ] Payment configuration access
- [ ] System settings access

**Priority:** Should Have | **Story Points:** 3

---

### US-16.2: Manage Admins
**As a** super admin
**I want to** manage admin accounts
**So that** I can control platform administration

**Acceptance Criteria:**
- [ ] View list of all admins
- [ ] Create new admin accounts
- [ ] Promote teacher to admin
- [ ] Demote admin to teacher
- [ ] Deactivate admin accounts
- [ ] View admin activity logs
- [ ] Reset admin passwords

**Priority:** Should Have | **Story Points:** 3

---

### US-16.3: Configure Payment Providers
**As a** super admin
**I want to** configure payment provider settings
**So that** payments work correctly

**Acceptance Criteria:**
- [ ] Configure Orange Money API credentials
- [ ] Configure Moov Money API credentials
- [ ] Enable/disable payment methods
- [ ] Set subscription prices
- [ ] Configure webhook URLs
- [ ] Test payment integration (sandbox mode)
- [ ] View payment provider logs

**Priority:** Should Have | **Story Points:** 5

---

### US-16.4: Process Refunds
**As a** super admin
**I want to** process refunds for subscriptions
**So that** users can be reimbursed when needed

**Acceptance Criteria:**
- [ ] View refund requests
- [ ] Review subscription and payment details
- [ ] Approve/reject refund with reason
- [ ] Initiate refund through payment provider
- [ ] Track refund status
- [ ] Notify user of refund decision
- [ ] Audit log for all refunds

**Priority:** Should Have | **Story Points:** 3

---

### US-16.5: Manage System Settings
**As a** super admin
**I want to** configure system-wide settings
**So that** the platform operates correctly

**Acceptance Criteria:**
- [ ] Set maintenance mode (disable access for students)
- [ ] Configure notification settings
- [ ] Set exam dates (for countdown features)
- [ ] Configure XP/level thresholds
- [ ] Set download expiry duration
- [ ] Configure rate limits
- [ ] Manage feature flags

**Priority:** Should Have | **Story Points:** 3

---

### US-16.6: View System Logs
**As a** super admin
**I want to** view system logs and audit trails
**So that** I can troubleshoot issues and monitor security

**Acceptance Criteria:**
- [ ] View application error logs
- [ ] View authentication logs (login attempts)
- [ ] View payment transaction logs
- [ ] View admin action audit trail
- [ ] Filter logs by date, type, user
- [ ] Export logs
- [ ] Set up log alerts

**Priority:** Should Have | **Story Points:** 3

---

### US-16.7: Manage All Users
**As a** super admin
**I want to** manage all user accounts
**So that** I can handle any user issue

**Acceptance Criteria:**
- [ ] Search all users (students, teachers, admins)
- [ ] View any user's profile and activity
- [ ] Impersonate user (for debugging)
- [ ] Reset any user's password
- [ ] Delete user account (with data retention policy)
- [ ] Export user data (GDPR compliance)
- [ ] Bulk user operations

**Priority:** Should Have | **Story Points:** 3

---

### US-16.8: Backup and Restore
**As a** super admin
**I want to** manage system backups
**So that** data is protected

**Acceptance Criteria:**
- [ ] View backup schedule and history
- [ ] Trigger manual backup
- [ ] Download backup files
- [ ] Restore from backup (with confirmation)
- [ ] Configure backup retention
- [ ] View backup storage usage

**Priority:** Should Have | **Story Points:** 3

---

### US-16.9: Manage API Access
**As a** super admin
**I want to** manage API keys and integrations
**So that** external systems can integrate securely

**Acceptance Criteria:**
- [ ] Generate API keys
- [ ] Set API key permissions
- [ ] Revoke API keys
- [ ] View API usage statistics
- [ ] Set rate limits per key
- [ ] Configure allowed IP addresses

**Priority:** Should Have | **Story Points:** 3

---

## 17. Use Case Diagrams

### 17.1 Student Use Cases

```
                                    ┌─────────────────────────────────────────┐
                                    │              EduBF System               │
                                    │                                         │
    ┌──────────┐                    │  ┌─────────────────────────────────┐   │
    │          │                    │  │        Authentication           │   │
    │          │───────────────────►│  │  ○ Register                     │   │
    │          │                    │  │  ○ Login                        │   │
    │          │                    │  │  ○ Reset Password               │   │
    │          │                    │  │  ○ Logout                       │   │
    │          │                    │  └─────────────────────────────────┘   │
    │          │                    │                                         │
    │          │                    │  ┌─────────────────────────────────┐   │
    │          │───────────────────►│  │         Learning                │   │
    │          │                    │  │  ○ Browse Subjects              │   │
    │          │                    │  │  ○ Browse Chapters              │   │
    │  Student │                    │  │  ○ Watch Video Lesson           │   │
    │ (Ibrahim)│                    │  │  ○ Resume Video                 │   │
    │          │                    │  │  ○ Read Lesson Text             │   │
    │          │                    │  │  ○ Mark Lesson Complete         │   │
    │          │                    │  └─────────────────────────────────┘   │
    │          │                    │                                         │
    │          │                    │  ┌─────────────────────────────────┐   │
    │          │───────────────────►│  │          Quizzes                │   │
    │          │                    │  │  ○ Take Quiz                    │   │
    │          │                    │  │  ○ Submit Quiz                  │   │
    │          │                    │  │  ○ View Results                 │   │
    │          │                    │  │  ○ Retry Quiz                   │   │
    │          │                    │  └─────────────────────────────────┘   │
    │          │                    │                                         │
    │          │                    │  ┌─────────────────────────────────┐   │
    │          │───────────────────►│  │        Mock Exams               │   │
    │          │                    │  │  ○ Start Timed Exam             │   │
    │          │                    │  │  ○ Submit Exam                  │   │
    │          │                    │  │  ○ View Detailed Results        │   │
    │          │                    │  │  ○ Review Answers               │   │
    │          │                    │  └─────────────────────────────────┘   │
    │          │                    │                                         │
    │          │                    │  ┌─────────────────────────────────┐   │
    │          │───────────────────►│  │         Offline                 │   │
    │          │                    │  │  ○ Download Lesson              │   │
    │          │                    │  │  ○ Study Offline                │   │
    │          │                    │  │  ○ Sync Progress                │   │
    │          │                    │  │  ○ Manage Downloads             │   │
    │          │                    │  └─────────────────────────────────┘   │
    │          │                    │                                         │
    │          │                    │  ┌─────────────────────────────────┐   │
    │          │───────────────────►│  │        Subscription             │   │
    │          │                    │  │  ○ View Plans                   │   │
    │          │                    │  │  ○ Pay with Orange Money        │   │
    │          │                    │  │  ○ Pay with Moov Money          │   │
    │          │                    │  │  ○ View Status                  │   │
    │          │                    │  └─────────────────────────────────┘   │
    │          │                    │                                         │
    │          │                    │  ┌─────────────────────────────────┐   │
    │          │───────────────────►│  │        Progress & QA            │   │
    │          │                    │  │  ○ View Progress                │   │
    │          │                    │  │  ○ View Weak Areas              │   │
    │          │                    │  │  ○ Ask Question                 │   │
    │          │                    │  │  ○ View Answers                 │   │
    └──────────┘                    │  └─────────────────────────────────┘   │
                                    │                                         │
                                    └─────────────────────────────────────────┘
```

### 17.2 Teacher Use Cases

```
                                    ┌─────────────────────────────────────────┐
                                    │              EduBF System               │
                                    │                                         │
    ┌──────────┐                    │  ┌─────────────────────────────────┐   │
    │          │                    │  │      Content Management         │   │
    │ Teacher  │───────────────────►│  │  ○ Create Lesson                │   │
    │ (Mme.    │                    │  │  ○ Edit Lesson                  │   │
    │ Ouédraogo│                    │  │  ○ Upload Video                 │   │
    │          │                    │  │  ○ Submit for Approval          │   │
    │          │                    │  └─────────────────────────────────┘   │
    │          │                    │                                         │
    │          │                    │  ┌─────────────────────────────────┐   │
    │          │───────────────────►│  │       Quiz Management           │   │
    │          │                    │  │  ○ Create Quiz                  │   │
    │          │                    │  │  ○ Edit Quiz                    │   │
    │          │                    │  │  ○ Create Mock Exam             │   │
    │          │                    │  │  ○ View Quiz Analytics          │   │
    │          │                    │  └─────────────────────────────────┘   │
    │          │                    │                                         │
    │          │                    │  ┌─────────────────────────────────┐   │
    │          │───────────────────►│  │       Student Support           │   │
    │          │                    │  │  ○ View Questions               │   │
    │          │                    │  │  ○ Answer Questions             │   │
    │          │                    │  │  ○ View Student Progress        │   │
    │          │                    │  └─────────────────────────────────┘   │
    └──────────┘                    │                                         │
                                    └─────────────────────────────────────────┘
```

### 17.3 Admin Use Cases

```
                                    ┌─────────────────────────────────────────┐
                                    │              EduBF System               │
                                    │                                         │
    ┌──────────┐                    │  ┌─────────────────────────────────┐   │
    │          │                    │  │      Teacher Management         │   │
    │  Admin   │───────────────────►│  │  ○ Invite Teacher               │   │
    │  (M.     │                    │  │  ○ Activate/Deactivate          │   │
    │  Kaboré) │                    │  │  ○ View Teacher Activity        │   │
    │          │                    │  └─────────────────────────────────┘   │
    │          │                    │                                         │
    │          │                    │  ┌─────────────────────────────────┐   │
    │          │───────────────────►│  │      Content Approval           │   │
    │          │                    │  │  ○ Review Pending Content       │   │
    │          │                    │  │  ○ Approve Content              │   │
    │          │                    │  │  ○ Reject Content               │   │
    │          │                    │  │  ○ Manage Subjects/Chapters     │   │
    │          │                    │  └─────────────────────────────────┘   │
    │          │                    │                                         │
    │          │                    │  ┌─────────────────────────────────┐   │
    │          │───────────────────►│  │      Platform Analytics         │   │
    │          │                    │  │  ○ View User Statistics         │   │
    │          │                    │  │  ○ View Content Performance     │   │
    │          │                    │  │  ○ View Subscription Reports    │   │
    │          │                    │  │  ○ Export Reports               │   │
    │          │                    │  └─────────────────────────────────┘   │
    │          │                    │                                         │
    │          │                    │  ┌─────────────────────────────────┐   │
    │          │───────────────────►│  │      Support & Subscriptions    │   │
    │          │                    │  │  ○ Handle Support Tickets       │   │
    │          │                    │  │  ○ View/Extend Subscriptions    │   │
    │          │                    │  │  ○ Escalate to Super Admin      │   │
    │          │                    │  └─────────────────────────────────┘   │
    └──────────┘                    │                                         │
                                    └─────────────────────────────────────────┘
```

### 17.4 Super Admin Use Cases

```
                                    ┌─────────────────────────────────────────┐
                                    │              EduBF System               │
                                    │                                         │
    ┌──────────┐                    │  ┌─────────────────────────────────┐   │
    │          │                    │  │      Admin Management           │   │
    │  Super   │───────────────────►│  │  ○ Create Admin Account         │   │
    │  Admin   │                    │  │  ○ Promote/Demote Users         │   │
    │          │                    │  │  ○ Deactivate Admin             │   │
    │          │                    │  │  ○ View Admin Activity Logs     │   │
    │          │                    │  └─────────────────────────────────┘   │
    │          │                    │                                         │
    │          │                    │  ┌─────────────────────────────────┐   │
    │          │───────────────────►│  │      System Configuration       │   │
    │          │                    │  │  ○ Configure Payment Providers  │   │
    │          │                    │  │  ○ Set Subscription Prices      │   │
    │          │                    │  │  ○ Manage Feature Flags         │   │
    │          │                    │  │  ○ Set Maintenance Mode         │   │
    │          │                    │  └─────────────────────────────────┘   │
    │          │                    │                                         │
    │          │                    │  ┌─────────────────────────────────┐   │
    │          │───────────────────►│  │      Financial Management       │   │
    │          │                    │  │  ○ Process Refunds              │   │
    │          │                    │  │  ○ View Payment Logs            │   │
    │          │                    │  │  ○ Configure Webhooks           │   │
    │          │                    │  └─────────────────────────────────┘   │
    │          │                    │                                         │
    │          │                    │  ┌─────────────────────────────────┐   │
    │          │───────────────────►│  │      System Operations          │   │
    │          │                    │  │  ○ View System Logs             │   │
    │          │                    │  │  ○ Manage Backups               │   │
    │          │                    │  │  ○ Manage API Keys              │   │
    │          │                    │  │  ○ User Impersonation           │   │
    │          │                    │  │  ○ Bulk User Operations         │   │
    │          │                    │  └─────────────────────────────────┘   │
    └──────────┘                    │                                         │
                                    └─────────────────────────────────────────┘
```

### 17.5 Payment Flow Use Case

```
┌──────────┐         ┌──────────┐         ┌──────────┐         ┌──────────┐
│ Student  │         │  EduBF   │         │ Payment  │         │ Mobile   │
│          │         │  Server  │         │ Gateway  │         │  Money   │
└────┬─────┘         └────┬─────┘         └────┬─────┘         └────┬─────┘
     │                    │                    │                    │
     │ 1. Select Plan     │                    │                    │
     │───────────────────►│                    │                    │
     │                    │                    │                    │
     │ 2. Choose Payment  │                    │                    │
     │    Method          │                    │                    │
     │───────────────────►│                    │                    │
     │                    │                    │                    │
     │                    │ 3. Init Payment    │                    │
     │                    │───────────────────►│                    │
     │                    │                    │                    │
     │ 4. Redirect to     │                    │                    │
     │    Payment Page    │                    │                    │
     │◄───────────────────│                    │                    │
     │                    │                    │                    │
     │ 5. Enter PIN &     │                    │                    │
     │    Confirm         │                    │                    │
     │─────────────────────────────────────────────────────────────►│
     │                    │                    │                    │
     │                    │                    │ 6. Payment Result  │
     │                    │                    │◄───────────────────│
     │                    │                    │                    │
     │                    │ 7. Webhook         │                    │
     │                    │◄───────────────────│                    │
     │                    │                    │                    │
     │ 8. Subscription    │                    │                    │
     │    Activated       │                    │                    │
     │◄───────────────────│                    │                    │
     │                    │                    │                    │
     │ 9. SMS Receipt     │                    │                    │
     │◄─────────────────────────────────────────────────────────────│
```

---

## Appendix: Story Prioritization Matrix

| Priority | Label | Description | Count |
|----------|-------|-------------|-------|
| **Must Have** | 🔴 | Essential for MVP launch | 50 |
| **Should Have** | 🟡 | Important but not critical | 44 |
| **Could Have** | 🟢 | Nice to have, future sprints | 0 |
| **Won't Have** | ⚪ | Explicitly excluded | 0 |

**Total User Stories: 94**

### Stories by Role

| Role | Stories | Count |
|------|---------|-------|
| Student | US-3.* to US-13.* | 67 |
| Teacher | US-14.* | 7 |
| Admin | US-15.* | 7 |
| Super Admin | US-16.* | 9 |

### Content Model

```
SUBJECT → COURSE → CHAPTER → LESSON (video-based)
              ↑
         ENROLLMENT (student enrolls in course)
```

### Sprint Allocation

| Sprint | Stories | Focus Area |
|--------|---------|------------|
| Month 1 | US-3.*, US-4.* | Auth + Course Catalog + Enrollment |
| Month 2 | US-5.*, US-6.*, US-8.*, US-11.* | Learning + Quizzes + Progress + Q&A |
| Month 3 | US-7.* | Mock Exams |
| Month 4 | US-10.*, US-8.4-8.5 | Payments + Exam Readiness |
| Month 5 | US-9.*, US-12.*, US-13.* | Offline + Gamification + Notifications |
| Month 6 | US-14.*, US-15.*, US-16.* | Teacher + Admin + Super Admin Tools |

---

*Document maintained by: Product Team*
*Last updated: January 5, 2026*
