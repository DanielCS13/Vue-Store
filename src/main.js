import Vue from 'vue'
import App from './App.vue'
import router from './router'
import Vuex from 'vuex'
import Navbar from './components/common/Navbar.vue'
import Footer from './components/common/Footer.vue'
// import store from './global/todos.js'

// Importar estilos globales
import './styles/index.css'

// Usar Vuex
Vue.use(Vuex)

// Configurar Vue
Vue.config.productionTip = false

// Componentes globales
Vue.component('NavbarComponent', Navbar)
Vue.component('FooterComponent', Footer)

// Crear instancia de Vue
new Vue({
  router,
//   store,
  render: h => h(App)
}).$mount('#app')