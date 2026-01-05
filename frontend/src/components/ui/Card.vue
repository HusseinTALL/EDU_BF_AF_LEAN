<script setup lang="ts">
import { computed } from 'vue'

export interface CardProps {
  variant?: 'elevated' | 'outlined' | 'filled'
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
  interactive?: boolean
  as?: 'div' | 'article' | 'section'
}

const props = withDefaults(defineProps<CardProps>(), {
  variant: 'elevated',
  padding: 'md',
  interactive: false,
  as: 'div',
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const variantClasses = computed(() => {
  const variants: Record<string, string> = {
    elevated: 'bg-white dark:bg-gray-900 shadow-sm border-0',
    outlined: 'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-none',
    filled: 'bg-gray-50 dark:bg-gray-800/50 border-0 shadow-none',
  }
  return variants[props.variant]
})

const paddingClasses = computed(() => {
  const paddings: Record<string, string> = {
    none: 'p-0',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
    xl: 'p-8',
  }
  return paddings[props.padding]
})

const interactiveClasses = computed(() => {
  if (!props.interactive) return ''
  return 'cursor-pointer transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0'
})

const handleClick = (event: MouseEvent) => {
  if (props.interactive) {
    emit('click', event)
  }
}
</script>

<template>
  <component
    :is="as"
    :class="[
      'rounded-xl overflow-hidden',
      variantClasses,
      paddingClasses,
      interactiveClasses,
    ]"
    @click="handleClick"
  >
    <slot />
  </component>
</template>
