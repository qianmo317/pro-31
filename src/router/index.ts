import { createRouter, createWebHistory } from 'vue-router'
import Layout from '@/layouts/DefaultLayout.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/Login.vue'),
      meta: { title: '登录', noAuth: true }
    },
    {
      path: '/',
      component: Layout,
      redirect: '/dashboard',
      children: [
        {
          path: 'dashboard',
          name: 'Dashboard',
          component: () => import('@/views/Dashboard.vue'),
          meta: { title: '首页概览', icon: 'home' }
        },
        {
          path: 'owners',
          name: 'Owners',
          component: () => import('@/views/OwnerList.vue'),
          meta: { title: '业主管理', icon: 'users' }
        },
        {
          path: 'bills',
          name: 'Bills',
          component: () => import('@/views/BillList.vue'),
          meta: { title: '缴费账单', icon: 'wallet' }
        },
        {
          path: 'announcements',
          name: 'Announcements',
          component: () => import('@/views/AnnouncementList.vue'),
          meta: { title: '公告管理', icon: 'bell' }
        }
      ]
    }
  ]
})

router.beforeEach((to, _from, next) => {
  const title = to.meta.title as string
  if (title) {
    document.title = `${title} - 温馨家园物业管理系统`
  }

  const userInfo = localStorage.getItem('pm_user_info')
  const isLoggedIn = !!userInfo

  if (to.meta.noAuth) {
    if (isLoggedIn) {
      next('/dashboard')
    } else {
      next()
    }
  } else {
    if (isLoggedIn) {
      next()
    } else {
      next({ path: '/login', query: { redirect: to.fullPath } })
    }
  }
})

export default router
