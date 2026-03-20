import { createRouter, createWebHistory } from 'vue-router'

const backendRoutes = [
  {
    path: '/back',
    redirect: '/back/dashboard',
    component: () => import('../views/backendLayout/index.vue'),
    children: [
      {
        path: 'dashboard',
        component: () => import('../views/dashboard/index.vue'),
        meta: {
          title: '数据分析',
          icon: 'PieChart'
        }
      },
      {
        path: 'knowledge',
        component: () => import('../views/knowledge/index.vue'),
        meta: {
          title: '知识文章',
          icon: 'ChatLineSquare'
        }
      },
      {
        path: 'consultation',
        component: () => import('../views/consultation/index.vue'),
        meta: {
          title: '咨询管理',
          icon: 'Message'
        }
      },
      {
        path: 'emotion',
        component: () => import('../views/emotion/index.vue'),
        meta: {
          title: '情感分析',
          icon: 'User'
        }
      }
    ]
  },
  {
    path: '/auth',
    component: () => import('../views/AuthLayout.vue/index.vue'),
    children: [
      {
        path: 'login',
        component: () =>
          import('../views/AuthLayout.vue/components/LoginPage.vue'),
        meta: {
          title: '登录'
        }
      },
      {
        path: 'register',
        component: () =>
          import('../views/AuthLayout.vue/components/RegisterPage.vue'),
        meta: {
          title: '注册'
        }
      }
    ]
  }
]

const frontendRoutes = [
  {
    path: '/',
    component: () => import('../views/FrontendLayout/index.vue'),
    children: [
      {
        path: '',
        component: () => import('../views/home/index.vue')
      },
      {
        path: 'consultation',
        component: () => import('../views/FrontendConsultation/index.vue')
      },
      {
        path: 'emotion-diary',
        component: () => import('../views/FrontendEmotionDiary/index.vue')
      },
      {
        path: 'knoeledge',
        component: () => import('../views/FrontendKnowledge/index.vue')
      },
      {
        path: 'knowledge/article/:id',
        component: () =>
          import('../views/FrontendKnowledge/components/ArticleDetail.vue')
      }
    ]
  }
]
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [...backendRoutes, ...frontendRoutes]
})

router.beforeEach((to) => {
  const token = localStorage.getItem('token')
  const userInfoStr = localStorage.getItem('userInfo')
  const userInfo = userInfoStr ? JSON.parse(userInfoStr) : {} // 兜底空对象

  if (token) {
    // 处理 userType 不存在/非 1/2 的情况（兜底）
    const userType = userInfo.userType || 0

    // 管理员（userType=2）：仅限制「首次进入非后台页」重定向到 dashboard，已在后台页则允许导航
    if (userType === 2) {
      // 只有当要去的不是后台页时，才重定向到后台首页
      if (!to.path.includes('/back')) {
        return '/back/dashboard'
      }
      // 已在后台页，允许正常导航（避免死循环）
      return true
    }
    // 普通用户（userType=1）
    else if (userType === 1) {
      if (to.path.includes('/back') || to.path.includes('/auth')) {
        return '/'
      }
      return true
    }
    // 未知用户类型
    else {
      return false
    }
  }

  //  未登录（token 不存在）
  else {
    // 访问后台页 → 跳登录
    if (to.path.includes('/back')) {
      return '/auth/login'
    }
    // 访问非后台页 → 允许
    else {
      return true
    }
  }
})
export default router
