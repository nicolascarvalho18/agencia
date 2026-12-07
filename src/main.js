import { createApp } from 'vue'
import '@fontsource-variable/funnel-display'
import '@fontsource-variable/funnel-sans'
import App from './App.vue'
import './assets/style.css'
import './assets/redesign.css'

document.documentElement.classList.add('js')

createApp(App).mount('#app')
