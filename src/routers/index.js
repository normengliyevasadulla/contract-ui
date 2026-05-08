import { createRouter, createWebHistory } from 'vue-router'
import AppView from '@/layouts/AppLayout.vue'
import DashboardView from '../pages/dashboard/DashboardLayout.vue'
import NotFound from '@/_404.vue'
import InternalServerError from '@/_500.vue'
import LoginView from '@/pages/auth/login/LoginView.vue'
import AuthView from '@/pages/auth/AuthView.vue'
import dashboardRouter from './dashboard.router.js'

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'AppView',
      component: AppView,
      children: [
        {
          path: 'auth',
          name: 'AuthView',
          component: AuthView,
          redirect: { name: 'LoginView' },
          children: [
            {
              path: 'login',
              name: 'LoginView',
              component: LoginView
            }
          ]
        },
        {
          path: 'dashboard',
          name: 'DashboardView',
          component: DashboardView,
          children: dashboardRouter
        }
      ]
    },
    {
      path: '/500',
      component: InternalServerError,
      name: 'InternalServerError'
    },
    {
      path: '/:pathMatch(.*)*',
      component: NotFound,
      name: 'PageNotFound'
    }
  ]
})

const routerFactory = (i18n) => {
  router.beforeEach((to, from, next) => {
    document.title = i18n.t(`document_title.${to.name}`)
    return next()
  })
  return router
}

export default routerFactory
