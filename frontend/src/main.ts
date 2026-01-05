import { createApp } from 'vue'
import { pinia } from '@/stores'
import router from '@/router'
import App from './App.vue'

// Import global styles
import '@/assets/styles/main.css'

// Create and configure app
const app = createApp(App)

// Use plugins
app.use(pinia)
app.use(router)

// Mount app
app.mount('#app')

// Register service worker for PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // Service worker registration failed
    })
  })
}
