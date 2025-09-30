import Vue from 'vue'
import VueRouter from 'vue-router'

// Importar vistas principales
const Home = () => import('@/views/Home.vue')
const NotFound = () => import('@/views/NotFound.vue')
const Products = () => import('@/views/Products.vue')

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: {
      title: 'Inicio',
      description: 'Bienvenido al Todo List App'
    }
  },
  {
    path: '/404',
    name: 'NotFound',
    component: NotFound,
    meta: {
      title: 'Página no encontrada',
      description: 'La página que buscas no existe'
    }
  },
  {
    path: '/products',
    name: 'Products',
    component: Products,
    meta: {
      title: 'Productos',
      description: 'Lista de productos disponibles'
    }
  },
  {
    path: '*',
    redirect: '/404'
  }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else if (to.hash) {
      return { selector: to.hash }
    } else {
      return { x: 0, y: 0 }
    }
  }
})

export default router
