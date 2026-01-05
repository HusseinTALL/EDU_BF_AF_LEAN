<script setup lang="ts">
import { computed, type Component } from 'vue'
import { Loader2 } from 'lucide-vue-next'

export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'danger' | 'success'
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  loading?: boolean
  block?: boolean
  iconOnly?: boolean
  leftIcon?: Component
  rightIcon?: Component
}

const props = withDefaults(defineProps<ButtonProps>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  disabled: false,
  loading: false,
  block: false,
  iconOnly: false,
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const variantClasses = computed(() => {
  const variants: Record<string, string> = {
    primary:
      'bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700 focus:ring-primary-500 shadow-sm',
    secondary:
      'bg-transparent text-primary-500 border border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-950 focus:ring-primary-500',
    tertiary:
      'bg-transparent text-primary-500 hover:bg-gray-100 dark:hover:bg-gray-800 focus:ring-primary-500',
    ghost:
      'bg-transparent text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 focus:ring-gray-500',
    danger:
      'bg-error-500 text-white hover:bg-error-600 active:bg-error-700 focus:ring-error-500 shadow-sm',
    success:
      'bg-success-500 text-white hover:bg-success-600 active:bg-success-700 focus:ring-success-500 shadow-sm',
  }
  return variants[props.variant]
})

const sizeClasses = computed(() => {
  if (props.iconOnly) {
    const sizes: Record<string, string> = {
      xs: 'w-7 h-7',
      sm: 'w-8 h-8',
      md: 'w-10 h-10',
      lg: 'w-12 h-12',
      xl: 'w-14 h-14',
    }
    return sizes[props.size]
  }

  const sizes: Record<string, string> = {
    xs: 'h-7 px-2.5 py-1 text-xs gap-1',
    sm: 'h-8 px-3 py-1.5 text-sm gap-1.5',
    md: 'h-10 px-4 py-2 text-sm gap-2',
    lg: 'h-12 px-6 py-3 text-base gap-2',
    xl: 'h-14 px-8 py-4 text-lg gap-2.5',
  }
  return sizes[props.size]
})

const iconSizeClasses = computed(() => {
  const sizes: Record<string, string> = {
    xs: 'w-3.5 h-3.5',
    sm: 'w-4 h-4',
    md: 'w-[18px] h-[18px]',
    lg: 'w-5 h-5',
    xl: 'w-6 h-6',
  }
  return sizes[props.size]
})

const handleClick = (event: MouseEvent) => {
  if (!props.disabled && !props.loading) {
    emit('click', event)
  }
}
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="[
      'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200',
      'focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-gray-900',
      'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
      variantClasses,
      sizeClasses,
      { 'w-full': block },
    ]"
    @click="handleClick"
  >
    <!-- Loading spinner -->
    <Loader2
      v-if="loading"
      :class="['animate-spin', iconSizeClasses]"
    />

    <!-- Left icon -->
    <component
      :is="leftIcon"
      v-else-if="leftIcon"
      :class="iconSizeClasses"
    />

    <!-- Slot content -->
    <span v-if="!iconOnly" :class="{ 'sr-only': loading }">
      <slot />
    </span>

    <!-- Right icon -->
    <component
      :is="rightIcon"
      v-if="rightIcon && !loading"
      :class="iconSizeClasses"
    />
  </button>
</template>
