import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior: () => ({ top: 0 }),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
      meta: { title: '首页' },
    },
    {
      path: '/styles',
      name: 'styles',
      component: () => import('@/views/StyleLibraryView.vue'),
      meta: { title: '目标发型库' },
    },
    {
      path: '/roadmap',
      name: 'roadmap',
      component: () => import('@/views/RoadmapView.vue'),
      meta: { title: '三阶段成长攻略' },
    },
    {
      path: '/arsenal',
      name: 'arsenal',
      component: () => import('@/views/ArsenalView.vue'),
      meta: { title: '尴尬期装备库' },
    },
    {
      path: '/tracker',
      name: 'tracker',
      component: () => import('@/views/TrackerView.vue'),
      meta: { title: '我的蓄发档案' },
    },
    {
      path: '/partners',
      name: 'partners',
      component: () => import('@/views/PartnersView.vue'),
      meta: { title: '门店预约与商家合作' },
    },
    {
      path: '/blueprint',
      name: 'blueprint',
      component: () => import('@/views/BlueprintView.vue'),
      meta: { title: '品牌 VI 与产品 PRD' },
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
})

router.afterEach((to) => {
  document.title = `${(to.meta.title as string) || ''} | MANE · 蓄`
})

export default router
