import './assets/main.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { useAuthStore } from './stores/auth'
import { i18n } from './i18n/index.ts'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(i18n)

const authStore = useAuthStore()
await authStore.checkAuth()

app.use(router)
app.mount('#app')
