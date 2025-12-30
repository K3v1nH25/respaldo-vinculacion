import { createApp } from 'vue'
import App from './App.vue'

// 1. Importar Bootstrap (CSS y JS)
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap'

// 2. Importar tus Estilos Generales
import './styles/EstilosGenerales.css'

createApp(App).mount('#app')