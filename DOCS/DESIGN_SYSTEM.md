# EduBF - Design System Reference Guide

**Version:** 1.0.0
**Date:** January 5, 2026
**Status:** Active
**Source Files:** `/design-system/`

---

## Table of Contents
1. [Overview](#1-overview)
2. [Design System Files](#2-design-system-files)
3. [Quick Reference](#3-quick-reference)
4. [Implementation Guide](#4-implementation-guide)
5. [Component Checklist](#5-component-checklist)
6. [Tailwind Configuration](#6-tailwind-configuration)

---

## 1. Overview

### 1.1 Purpose
This document serves as the central reference guide for the EduBF design system. All frontend development MUST follow these specifications to ensure visual consistency, accessibility, and maintainability.

### 1.2 Design Principles
| Principle | Description |
|-----------|-------------|
| **Mobile-First** | Design for 320px screens first, then scale up |
| **Accessibility** | WCAG 2.1 AA compliance, 4.5:1 contrast minimum |
| **Performance** | <200KB initial bundle, lazy loading, optimized assets |
| **Consistency** | Use only defined tokens, no magic numbers |
| **Offline-Ready** | All states must work gracefully offline |

### 1.3 Target Devices
```
Primary: Android 8.0+ with Chrome 80+
Secondary: iOS 14+ with Safari 14+
Minimum: 320px width, 2GB RAM
Network: 2G/3G optimized
```

---

## 2. Design System Files

All design specifications are stored as JSON files in the `/design-system/` directory:

### 2.1 File Overview

| File | Purpose | Key Contents |
|------|---------|--------------|
| **theme-tokens.json** | Colors & Theming | Color palette, gradients, shadows, CSS variables, light/dark mode |
| **typography.json** | Text Styles | Font families, sizes, weights, line heights, heading styles |
| **spacing-layout.json** | Spacing & Grid | Spacing scale, grid system, breakpoints, border radius |
| **component-specs.json** | UI Components | Buttons, inputs, cards, modals, alerts, tables, etc. |
| **page-templates.json** | Page Layouts | Dashboard, catalog, lesson view, auth pages, templates |
| **icons-assets.json** | Icons & Images | Icon library, sizes, image guidelines, illustrations |
| **design-knowledge-base.json** | General Knowledge | Comprehensive design patterns and best practices |

### 2.2 How to Use Each File

#### theme-tokens.json
```
Use when:
- Setting up Tailwind color configuration
- Creating CSS custom properties
- Implementing dark mode
- Applying semantic colors (success, error, warning)

Key sections:
- lightMode.colors - All color values
- darkMode.colors - Dark theme overrides
- gradients - Predefined gradients
- shadows - Shadow definitions
- cssVariables - Ready-to-use CSS vars
```

#### typography.json
```
Use when:
- Configuring Tailwind typography
- Creating heading components
- Setting up font loading
- Defining text styles

Key sections:
- fontFamilies - Inter (primary), JetBrains Mono (code)
- typeScale - Font size scale (xs to 7xl)
- headingStyles - Responsive heading definitions
- specialStyles - Labels, captions, blockquotes, code
```

#### spacing-layout.json
```
Use when:
- Setting up Tailwind spacing
- Defining component padding/margins
- Creating grid layouts
- Setting breakpoints

Key sections:
- spacingScale - 4px base unit system
- componentSpacing - Per-component spacing
- gridSystem - 12-column grid
- breakpoints - Responsive breakpoints
- borderRadius - Corner radius scale
```

#### component-specs.json
```
Use when:
- Building UI components
- Defining component variants
- Setting component states
- Implementing animations

Key sections:
- buttons - Variants, sizes, states
- inputs - Text fields, selects, checkboxes
- cards - Card variants and sections
- modals - Modal sizing and structure
- badges, avatars, alerts, tables, tabs, etc.
```

#### page-templates.json
```
Use when:
- Creating new pages
- Designing page layouts
- Implementing navigation patterns
- Building responsive layouts

Key sections:
- globalStructure - Header, sidebar, main, footer
- pageTemplates - Dashboard, catalog, lesson, profile, auth
- commonPatterns - Page headers, section headers
- mobileAdaptations - Mobile-specific patterns
```

#### icons-assets.json
```
Use when:
- Selecting icons
- Setting icon sizes
- Implementing image handling
- Creating placeholders

Key sections:
- recommendedIconLibrary - Lucide Icons
- iconSizes - Size scale (xs to 3xl)
- educationSpecificIcons - Learning, progress, subjects
- imageGuidelines - Formats, aspect ratios
- illustrations - Empty states, onboarding
```

---

## 3. Quick Reference

### 3.1 Color Palette (Light Mode)

```css
/* Primary (Indigo) - Main CTA, links */
--color-primary: #6366F1;
--color-primary-hover: #4F46E5;

/* Secondary (Teal) - Secondary actions */
--color-secondary: #14B8A6;

/* Accent (Orange) - Highlights */
--color-accent: #F97316;

/* Semantic Colors */
--color-success: #22C55E;
--color-warning: #F59E0B;
--color-error: #EF4444;
--color-info: #3B82F6;

/* Text Colors */
--color-text-primary: #111827;
--color-text-secondary: #4B5563;
--color-text-tertiary: #6B7280;

/* Background Colors */
--color-bg-primary: #FFFFFF;
--color-bg-secondary: #F9FAFB;
--color-bg-tertiary: #F3F4F6;

/* Border Colors */
--color-border-default: #E5E7EB;
--color-border-focus: #6366F1;
```

### 3.2 Typography Scale

| Size | Value | Line Height | Usage |
|------|-------|-------------|-------|
| xs | 12px | 16px | Captions, badges |
| sm | 14px | 20px | Labels, secondary text |
| base | 16px | 24px | Body text (default) |
| lg | 18px | 28px | Lead paragraphs |
| xl | 20px | 28px | Card titles |
| 2xl | 24px | 32px | Section headings |
| 3xl | 30px | 36px | Page titles |
| 4xl | 36px | 40px | Large headings |
| 5xl | 48px | 48px | Hero text |

### 3.3 Spacing Scale

| Token | Value | Usage |
|-------|-------|-------|
| 1 | 4px | Icon padding |
| 2 | 8px | Compact lists, small gaps |
| 3 | 12px | Form field padding |
| 4 | 16px | Standard spacing, card padding |
| 6 | 24px | Large padding, section gaps |
| 8 | 32px | Section separators |
| 12 | 48px | Major sections |
| 16 | 64px | Page sections |

### 3.4 Breakpoints

| Name | Min Width | Device |
|------|-----------|--------|
| sm | 375px | Mobile phones |
| md | 640px | Large phones, small tablets |
| lg | 768px | Tablets |
| xl | 1024px | Laptops |
| 2xl | 1280px | Desktops |
| 3xl | 1536px | Large screens |

### 3.5 Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| sm | 4px | Badges, tooltips |
| md | 8px | Buttons, inputs |
| lg | 12px | Cards |
| xl | 16px | Modals |
| full | 9999px | Avatars, pills |

### 3.6 Common Icon Names (Lucide)

```
Navigation: Home, BookOpen, TrendingUp, User, Settings, Bell
Actions: Plus, Minus, Pencil, Trash2, Copy, Share2, Download
Status: CheckCircle, XCircle, AlertTriangle, Info, Clock
Learning: PlayCircle, FileText, HelpCircle, Award, GraduationCap
UI: ChevronDown, ChevronRight, X, Menu, Search, Eye, EyeOff
```

---

## 4. Implementation Guide

### 4.1 Setting Up Tailwind

Create `tailwind.config.js` based on design tokens:

```javascript
// tailwind.config.js
export default {
  content: ['./src/**/*.{vue,js,ts}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#EEF2FF',
          100: '#E0E7FF',
          200: '#C7D2FE',
          300: '#A5B4FC',
          400: '#818CF8',
          500: '#6366F1', // DEFAULT
          600: '#4F46E5',
          700: '#4338CA',
          800: '#3730A3',
          900: '#312E81',
        },
        secondary: {
          // ... from theme-tokens.json
        },
        // ... other colors
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        // ... from typography.json
      },
      spacing: {
        // ... from spacing-layout.json
      },
      borderRadius: {
        sm: '4px',
        DEFAULT: '8px',
        md: '8px',
        lg: '12px',
        xl: '16px',
      },
    },
  },
}
```

### 4.2 Component Structure

Follow this pattern for Vue components:

```vue
<template>
  <button
    :class="[
      // Base styles
      'inline-flex items-center justify-center font-medium transition-all',
      // Size variants
      sizeClasses[size],
      // Variant styles
      variantClasses[variant],
      // State styles
      { 'opacity-50 cursor-not-allowed': disabled }
    ]"
    :disabled="disabled"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
// Reference: design-system/component-specs.json → buttons
const sizeClasses = {
  sm: 'h-8 px-3 text-sm rounded-md',
  md: 'h-10 px-4 text-sm rounded-lg',
  lg: 'h-12 px-6 text-base rounded-lg',
}

const variantClasses = {
  primary: 'bg-primary-500 text-white hover:bg-primary-600',
  secondary: 'border border-primary-500 text-primary-500 hover:bg-primary-50',
  ghost: 'text-gray-600 hover:bg-gray-100',
}
</script>
```

### 4.3 Icon Usage

```vue
<template>
  <!-- Install: npm install lucide-vue-next -->
  <script setup>
  import { BookOpen, CheckCircle, AlertTriangle } from 'lucide-vue-next'
  </script>

  <!-- Usage with proper sizing -->
  <BookOpen class="w-5 h-5" />           <!-- 20px - navigation -->
  <CheckCircle class="w-4 h-4" />        <!-- 16px - inline -->
  <AlertTriangle class="w-6 h-6" />      <!-- 24px - standalone -->
</template>
```

### 4.4 Dark Mode Implementation

```vue
<template>
  <!-- Toggle dark mode -->
  <button @click="toggleDark">
    <Sun v-if="isDark" />
    <Moon v-else />
  </button>
</template>

<script setup>
import { useDark, useToggle } from '@vueuse/core'

const isDark = useDark()
const toggleDark = useToggle(isDark)
</script>
```

```css
/* CSS Variables approach */
:root {
  --color-bg-primary: #FFFFFF;
  --color-text-primary: #111827;
}

:root.dark {
  --color-bg-primary: #0F0F0F;
  --color-text-primary: #F9FAFB;
}
```

---

## 5. Component Checklist

Use this checklist when building components:

### 5.1 Before Building
- [ ] Check `component-specs.json` for specifications
- [ ] Identify all variants needed
- [ ] Identify all states (default, hover, active, focus, disabled, loading)
- [ ] Check accessibility requirements

### 5.2 During Building
- [ ] Use tokens from design system (no magic numbers)
- [ ] Implement all variants from specs
- [ ] Add proper focus states (visible focus ring)
- [ ] Add loading state if applicable
- [ ] Add disabled state if applicable
- [ ] Support dark mode
- [ ] Test at 320px width minimum

### 5.3 After Building
- [ ] Test keyboard navigation
- [ ] Verify color contrast (4.5:1 minimum)
- [ ] Check touch targets (44px minimum)
- [ ] Test with screen reader
- [ ] Document component props

### 5.4 Component Reference Map

| Component | Spec File Location | Priority |
|-----------|-------------------|----------|
| Button | component-specs.json → buttons | Phase 0 |
| Input | component-specs.json → inputs | Phase 0 |
| Card | component-specs.json → cards | Phase 0 |
| Modal | component-specs.json → modals | Phase 0 |
| Badge | component-specs.json → badges | Phase 1 |
| Avatar | component-specs.json → avatars | Phase 1 |
| Progress | component-specs.json → progress | Phase 1 |
| Toast | component-specs.json → toast | Phase 1 |
| Table | component-specs.json → tables | Phase 2 |
| Tabs | component-specs.json → tabs | Phase 2 |
| Dropdown | component-specs.json → dropdown | Phase 2 |
| Tooltip | component-specs.json → tooltip | Phase 2 |
| Skeleton | component-specs.json → skeleton | Phase 1 |
| CourseCard | component-specs.json → courseCard | Phase 1 |

---

## 6. Tailwind Configuration

### 6.1 Complete Configuration

Copy this configuration for the project:

```javascript
// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#EEF2FF',
          100: '#E0E7FF',
          200: '#C7D2FE',
          300: '#A5B4FC',
          400: '#818CF8',
          500: '#6366F1',
          600: '#4F46E5',
          700: '#4338CA',
          800: '#3730A3',
          900: '#312E81',
          950: '#1E1B4B',
        },
        secondary: {
          50: '#F0FDFA',
          100: '#CCFBF1',
          200: '#99F6E4',
          300: '#5EEAD4',
          400: '#2DD4BF',
          500: '#14B8A6',
          600: '#0D9488',
          700: '#0F766E',
          800: '#115E59',
          900: '#134E4A',
        },
        accent: {
          50: '#FFF7ED',
          100: '#FFEDD5',
          200: '#FED7AA',
          300: '#FDBA74',
          400: '#FB923C',
          500: '#F97316',
          600: '#EA580C',
          700: '#C2410C',
          800: '#9A3412',
          900: '#7C2D12',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      fontSize: {
        xs: ['12px', { lineHeight: '16px', letterSpacing: '0.02em' }],
        sm: ['14px', { lineHeight: '20px', letterSpacing: '0.01em' }],
        base: ['16px', { lineHeight: '24px' }],
        lg: ['18px', { lineHeight: '28px', letterSpacing: '-0.01em' }],
        xl: ['20px', { lineHeight: '28px', letterSpacing: '-0.01em' }],
        '2xl': ['24px', { lineHeight: '32px', letterSpacing: '-0.02em' }],
        '3xl': ['30px', { lineHeight: '36px', letterSpacing: '-0.02em' }],
        '4xl': ['36px', { lineHeight: '40px', letterSpacing: '-0.02em' }],
        '5xl': ['48px', { lineHeight: '48px', letterSpacing: '-0.03em' }],
      },
      spacing: {
        '0.5': '2px',
        '1': '4px',
        '1.5': '6px',
        '2': '8px',
        '2.5': '10px',
        '3': '12px',
        '3.5': '14px',
        '4': '16px',
        '5': '20px',
        '6': '24px',
        '7': '28px',
        '8': '32px',
        '9': '36px',
        '10': '40px',
        '11': '44px',
        '12': '48px',
        '14': '56px',
        '16': '64px',
        '20': '80px',
        '24': '96px',
      },
      borderRadius: {
        none: '0',
        sm: '4px',
        DEFAULT: '8px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        '2xl': '24px',
        full: '9999px',
      },
      screens: {
        sm: '375px',
        md: '640px',
        lg: '768px',
        xl: '1024px',
        '2xl': '1280px',
        '3xl': '1536px',
      },
      boxShadow: {
        xs: '0 1px 2px rgba(0, 0, 0, 0.05)',
        sm: '0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)',
        md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        'primary': '0 4px 14px rgba(99, 102, 241, 0.4)',
      },
      zIndex: {
        dropdown: 1000,
        sticky: 1100,
        fixed: 1200,
        'modal-backdrop': 1300,
        modal: 1400,
        popover: 1500,
        tooltip: 1600,
        toast: 1700,
      },
    },
  },
  plugins: [],
}
```

---

## Appendix: File Locations

```
/design-system/
├── theme-tokens.json       # Colors, gradients, shadows
├── typography.json         # Fonts, sizes, text styles
├── spacing-layout.json     # Spacing, grid, breakpoints
├── component-specs.json    # UI component specifications
├── page-templates.json     # Page layout patterns
├── icons-assets.json       # Icons, images, illustrations
└── design-knowledge-base.json  # General design knowledge

/DOCS/
├── DESIGN_SYSTEM.md        # This file - reference guide
├── PRD_LEAN.md             # Product requirements
├── HLD.md                  # High-level design
├── LLD.md                  # Low-level design
├── USER_STORIES.md         # User stories
└── DEVELOPMENT_ROADMAP.md  # Development plan
```

---

*When in doubt, check the JSON files. They are the source of truth for all design decisions.*
