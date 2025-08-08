import { createRouter, createWebHistory } from 'vue-router'

/* ---------- 视图组件 ---------- */
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import LoginView from '../views/LoginView.vue'
import AccessDeniedView from '../views/AccessDeniedView.vue'

import FirebaseSigninView from '../views/FirebaseSigninView.vue'
import FirebaseRegisterView from '../views/FirebaseRegisterView.vue'
import CountBookAPI from '../views/CountBookAPI.vue'
import AddBookView from '../views/AddBookView.vue'
import QueryBooksView from '../views/QueryBooksView.vue'   // ← 新增导入
import WeatherView from '../views/WeatherView.vue'

/* ---------- 路由表 ---------- */
const routes = [
  { path: '/',              name: 'Home',         component: HomeView },
  { path: '/login',         name: 'Login',        component: LoginView },
  { path: '/about',         name: 'About',        component: AboutView,   meta: { requiresAuth: true } },
  { path: '/denied',        name: 'AccessDenied', component: AccessDeniedView },

  { path: '/firebase-signin', name: 'FirebaseSignin', component: FirebaseSigninView },
  { path: '/FireRegister',    name: 'FireRegister',   component: FirebaseRegisterView },

  { path: '/addbook',     name: 'AddBook',     component: AddBookView },
  { path: '/querybooks',  name: 'QueryBooks',  component: QueryBooksView },  // ← 新增路由
  { path: '/WeatherCheck', name: 'GetWeather', component: WeatherView },
  { path: '/CountBookAPI', name: 'CountBookAPI', component: CountBookAPI }
]

/* ---------- 创建 Router 实例 ---------- */
const router = createRouter({
  history: createWebHistory(),
  routes
})

/* ---------- 简单的登录守卫 ---------- */
router.beforeEach((to, from, next) => {
  const isAuthenticated = sessionStorage.getItem('isAuthenticated') === 'true'
  if (to.meta.requiresAuth && !isAuthenticated) {
    next('/login')
  } else {
    next()
  }
})

export default router
