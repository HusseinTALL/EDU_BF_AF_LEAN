<script setup lang="ts">
import { computed, ref, type Component } from 'vue'
import { Eye, EyeOff } from 'lucide-vue-next'

export interface InputProps {
  modelValue?: string | number
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search'
  placeholder?: string
  disabled?: boolean
  readonly?: boolean
  required?: boolean
  error?: string
  hint?: string
  label?: string
  id?: string
  name?: string
  size?: 'sm' | 'md' | 'lg'
  leftIcon?: Component
  rightIcon?: Component
  showPasswordToggle?: boolean
}

const props = withDefaults(defineProps<InputProps>(), {
  type: 'text',
  size: 'md',
  disabled: false,
  readonly: false,
  required: false,
  showPasswordToggle: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
}>()

const inputRef = ref<HTMLInputElement | null>(null)
const showPassword = ref(false)
const isFocused = ref(false)

const inputId = computed(() => props.id || `input-${Math.random().toString(36).substr(2, 9)}`)

const actualType = computed(() => {
  if (props.type === 'password' && showPassword.value) {
    return 'text'
  }
  return props.type
})

const sizeClasses = computed(() => {
  const sizes: Record<string, string> = {
    sm: 'h-8 px-2.5 text-sm',
    md: 'h-10 px-3 text-sm',
    lg: 'h-12 px-4 text-base',
  }
  return sizes[props.size]
})

const iconSizeClasses = computed(() => {
  const sizes: Record<string, string> = {
    sm: 'w-4 h-4',
    md: 'w-[18px] h-[18px]',
    lg: 'w-5 h-5',
  }
  return sizes[props.size]
})

const hasError = computed(() => !!props.error)
const hasLeftIcon = computed(() => !!props.leftIcon)
const hasRightIcon = computed(() => !!props.rightIcon || (props.type === 'password' && props.showPasswordToggle))

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  const value = props.type === 'number' ? Number(target.value) : target.value
  emit('update:modelValue', value)
}

const handleFocus = (event: FocusEvent) => {
  isFocused.value = true
  emit('focus', event)
}

const handleBlur = (event: FocusEvent) => {
  isFocused.value = false
  emit('blur', event)
}

const togglePassword = () => {
  showPassword.value = !showPassword.value
}

const focus = () => {
  inputRef.value?.focus()
}

defineExpose({ focus })
</script>

<template>
  <div class="w-full">
    <!-- Label -->
    <label
      v-if="label"
      :for="inputId"
      class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5"
    >
      {{ label }}
      <span v-if="required" class="text-error-500 ml-0.5">*</span>
    </label>

    <!-- Input container -->
    <div class="relative">
      <!-- Left icon -->
      <div
        v-if="hasLeftIcon"
        class="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none"
      >
        <component
          :is="leftIcon"
          :class="[
            iconSizeClasses,
            hasError ? 'text-error-500' : 'text-gray-400 dark:text-gray-500',
          ]"
        />
      </div>

      <!-- Input -->
      <input
        :id="inputId"
        ref="inputRef"
        :type="actualType"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :required="required"
        :name="name"
        :class="[
          'w-full rounded-lg border bg-white dark:bg-gray-900 transition-colors duration-200',
          'placeholder-gray-400 dark:placeholder-gray-500',
          'focus:outline-none focus:ring-2',
          'disabled:bg-gray-100 dark:disabled:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60',
          sizeClasses,
          hasLeftIcon ? 'pl-10' : '',
          hasRightIcon ? 'pr-10' : '',
          hasError
            ? 'border-error-500 focus:border-error-500 focus:ring-error-500/20 text-error-900 dark:text-error-100'
            : 'border-gray-300 dark:border-gray-700 focus:border-primary-500 focus:ring-primary-500/20 text-gray-900 dark:text-gray-100',
        ]"
        @input="handleInput"
        @focus="handleFocus"
        @blur="handleBlur"
      />

      <!-- Right icon / Password toggle -->
      <div
        v-if="hasRightIcon"
        class="absolute inset-y-0 right-0 flex items-center pr-3"
      >
        <!-- Password toggle -->
        <button
          v-if="type === 'password' && showPasswordToggle"
          type="button"
          class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 focus:outline-none"
          @click="togglePassword"
        >
          <component
            :is="showPassword ? EyeOff : Eye"
            :class="iconSizeClasses"
          />
        </button>

        <!-- Custom right icon -->
        <component
          :is="rightIcon"
          v-else-if="rightIcon"
          :class="[
            iconSizeClasses,
            hasError ? 'text-error-500' : 'text-gray-400 dark:text-gray-500',
          ]"
        />
      </div>
    </div>

    <!-- Error message -->
    <p v-if="error" class="mt-1.5 text-xs text-error-500">
      {{ error }}
    </p>

    <!-- Hint text -->
    <p v-else-if="hint" class="mt-1.5 text-xs text-gray-500 dark:text-gray-400">
      {{ hint }}
    </p>
  </div>
</template>
