<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { BookOpen, Users, Award, ArrowRight } from 'lucide-vue-next'
import Button from '@/components/ui/Button.vue'
import Card from '@/components/ui/Card.vue'
</script>

<template>
  <div class="min-h-screen">
    <!-- Hero Section -->
    <section class="relative overflow-hidden bg-gradient-hero py-20 lg:py-32">
      <div class="container mx-auto px-4">
        <div class="max-w-3xl mx-auto text-center text-white">
          <h1 class="text-4xl lg:text-6xl font-bold mb-6">
            Learn Without Limits
          </h1>
          <p class="text-lg lg:text-xl opacity-90 mb-8">
            Access high-quality educational content anytime, anywhere.
            Start your learning journey today with EDU BF/AF.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <RouterLink to="/courses">
              <Button size="lg" variant="secondary" class="bg-white text-primary-600 hover:bg-gray-100">
                Browse Courses
              </Button>
            </RouterLink>
            <RouterLink to="/register">
              <Button size="lg" variant="ghost" class="text-white border-white hover:bg-white/10">
                Get Started Free
              </Button>
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-20 bg-gray-50 dark:bg-gray-900">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Why Choose EDU BF/AF?
          </h2>
          <p class="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Our platform offers everything you need to succeed in your educational journey.
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          <Card padding="lg" class="text-center">
            <div class="w-16 h-16 mx-auto mb-4 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
              <BookOpen class="w-8 h-8 text-primary-600 dark:text-primary-400" />
            </div>
            <h3 class="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              Quality Content
            </h3>
            <p class="text-gray-600 dark:text-gray-400">
              Expert-crafted courses designed to help you master new skills effectively.
            </p>
          </Card>

          <Card padding="lg" class="text-center">
            <div class="w-16 h-16 mx-auto mb-4 bg-secondary-100 dark:bg-secondary-900 rounded-full flex items-center justify-center">
              <Users class="w-8 h-8 text-secondary-600 dark:text-secondary-400" />
            </div>
            <h3 class="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              Learn Together
            </h3>
            <p class="text-gray-600 dark:text-gray-400">
              Join a community of learners and share knowledge with peers.
            </p>
          </Card>

          <Card padding="lg" class="text-center">
            <div class="w-16 h-16 mx-auto mb-4 bg-accent-100 dark:bg-accent-900 rounded-full flex items-center justify-center">
              <Award class="w-8 h-8 text-accent-600 dark:text-accent-400" />
            </div>
            <h3 class="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              Earn Certificates
            </h3>
            <p class="text-gray-600 dark:text-gray-400">
              Get recognized for your achievements with verified certificates.
            </p>
          </Card>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 bg-primary-600">
      <div class="container mx-auto px-4 text-center">
        <h2 class="text-3xl font-bold text-white mb-4">
          Ready to Start Learning?
        </h2>
        <p class="text-primary-100 mb-8 max-w-2xl mx-auto">
          Join thousands of students who are already learning on EDU BF/AF.
        </p>
        <RouterLink to="/register">
          <Button size="lg" class="bg-white text-primary-600 hover:bg-gray-100">
            Create Free Account
            <ArrowRight class="w-5 h-5 ml-2" />
          </Button>
        </RouterLink>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-900 text-gray-400 py-12">
      <div class="container mx-auto px-4">
        <div class="text-center">
          <p class="text-2xl font-bold text-white mb-2">EDU BF/AF</p>
          <p class="mb-4">Empowering education for everyone</p>
          <p class="text-sm">&copy; {{ new Date().getFullYear() }} EDU BF/AF. All rights reserved.</p>
        </div>
      </div>
    </footer>
  </div>
</template>
