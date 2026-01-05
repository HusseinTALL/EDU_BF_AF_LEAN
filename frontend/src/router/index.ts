import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

// Lazy-loaded route components
const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@views/HomeView.vue'),
    meta: { title: 'Home', requiresAuth: false },
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@views/auth/LoginView.vue'),
    meta: { title: 'Login', requiresAuth: false, hideForAuth: true },
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('@views/auth/RegisterView.vue'),
    meta: { title: 'Register', requiresAuth: false, hideForAuth: true },
  },
  {
    path: '/forgot-password',
    name: 'forgot-password',
    component: () => import('@views/auth/ForgotPasswordView.vue'),
    meta: { title: 'Forgot Password', requiresAuth: false },
  },
  {
    path: '/reset-password',
    name: 'reset-password',
    component: () => import('@views/auth/ResetPasswordView.vue'),
    meta: { title: 'Reset Password', requiresAuth: false },
  },
  {
    path: '/verify-email',
    name: 'verify-email',
    component: () => import('@views/auth/VerifyEmailView.vue'),
    meta: { title: 'Verify Email', requiresAuth: false },
  },
  // Dashboard routes (authenticated)
  {
    path: '/dashboard',
    name: 'dashboard',
    component: () => import('@views/dashboard/DashboardView.vue'),
    meta: { title: 'Dashboard', requiresAuth: true },
  },
  // Course routes
  {
    path: '/courses',
    name: 'courses',
    component: () => import('@views/courses/CourseCatalogView.vue'),
    meta: { title: 'Course Catalog', requiresAuth: false },
  },
  {
    path: '/courses/:courseId',
    name: 'course-details',
    component: () => import('@views/courses/CourseDetailsView.vue'),
    meta: { title: 'Course Details', requiresAuth: false },
    props: true,
  },
  {
    path: '/courses/:courseId/learn',
    name: 'course-learn',
    component: () => import('@views/courses/CourseLearningView.vue'),
    meta: { title: 'Learning', requiresAuth: true },
    props: true,
  },
  {
    path: '/my-courses',
    name: 'my-courses',
    component: () => import('@views/courses/MyCoursesView.vue'),
    meta: { title: 'My Courses', requiresAuth: true },
  },
  // Profile routes
  {
    path: '/profile',
    name: 'profile',
    component: () => import('@views/profile/ProfileView.vue'),
    meta: { title: 'Profile', requiresAuth: true },
  },
  {
    path: '/settings',
    name: 'settings',
    component: () => import('@views/settings/SettingsView.vue'),
    meta: { title: 'Settings', requiresAuth: true },
  },
  // Admin routes
  {
    path: '/admin',
    name: 'admin',
    component: () => import('@views/admin/AdminLayout.vue'),
    meta: { title: 'Admin', requiresAuth: true, requiresAdmin: true },
    children: [
      {
        path: '',
        name: 'admin-dashboard',
        component: () => import('@views/admin/AdminDashboardView.vue'),
        meta: { title: 'Admin Dashboard' },
      },
      {
        path: 'users',
        name: 'admin-users',
        component: () => import('@views/admin/UsersManagementView.vue'),
        meta: { title: 'User Management' },
      },
      {
        path: 'courses',
        name: 'admin-courses',
        component: () => import('@views/admin/CoursesManagementView.vue'),
        meta: { title: 'Course Management' },
      },
      {
        path: 'content',
        name: 'admin-content',
        component: () => import('@views/admin/ContentManagementView.vue'),
        meta: { title: 'Content Management' },
      },
    ],
  },
  // Error pages
  {
    path: '/unauthorized',
    name: 'unauthorized',
    component: () => import('@views/errors/UnauthorizedView.vue'),
    meta: { title: 'Unauthorized' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@views/errors/NotFoundView.vue'),
    meta: { title: 'Page Not Found' },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0, behavior: 'smooth' }
  },
})

// Navigation guards
router.beforeEach(async (to, from, next) => {
  // Update document title
  const appName = 'EDU BF/AF'
  document.title = to.meta.title ? `${to.meta.title} | ${appName}` : appName

  // Import auth store dynamically to avoid circular dependencies
  const { useAuthStore } = await import('@stores/auth')
  const authStore = useAuthStore()

  // Check if route requires authentication
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return next({ name: 'login', query: { redirect: to.fullPath } })
  }

  // Check if route requires admin role
  if (to.meta.requiresAdmin && !authStore.isAdmin) {
    return next({ name: 'unauthorized' })
  }

  // Redirect authenticated users away from auth pages
  if (to.meta.hideForAuth && authStore.isAuthenticated) {
    return next({ name: 'dashboard' })
  }

  next()
})

export default router
