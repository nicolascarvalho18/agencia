import { createSSRApp } from 'vue'
import '@fontsource-variable/funnel-display'
import '@fontsource-variable/funnel-sans'
import App from './App.vue'
import './assets/style.css'
import './assets/redesign.css'

createSSRApp(App).mount('#app')
document.documentElement.classList.add('js')

