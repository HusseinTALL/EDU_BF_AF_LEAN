<script setup lang="ts">
import { RouterView, RouterLink } from 'vue-router'
import { LayoutDashboard, Users, BookOpen, FileText } from 'lucide-vue-next'
</script>

<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-950 flex">
    <!-- Sidebar -->
    <aside class="w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800">
      <div class="p-4 border-b border-gray-200 dark:border-gray-800">
        <h1 class="text-xl font-bold text-gray-900 dark:text-white">Admin Panel</h1>
      </div>
      <nav class="p-4 space-y-1">
        <RouterLink
          to="/admin"
          class="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <LayoutDashboard class="w-5 h-5" />
          Dashboard
        </RouterLink>
        <RouterLink
          to="/admin/users"
          class="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <Users class="w-5 h-5" />
          Users
        </RouterLink>
        <RouterLink
          to="/admin/courses"
          class="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <BookOpen class="w-5 h-5" />
          Courses
        </RouterLink>
        <RouterLink
          to="/admin/content"
          class="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <FileText class="w-5 h-5" />
          Content
        </RouterLink>
      </nav>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 p-8">
      <RouterView />
    </main>
  </div>
</template>
