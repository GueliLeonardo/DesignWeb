import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'home', component: () => import('../views/HomeView.vue') },
  { path: '/planetas', name: 'planetas', component: () => import('../views/PlanetsView.vue') },
  { path: '/planetas/:id', name: 'planeta', component: () => import('../views/PlanetDetailView.vue'), props: true },
  { path: '/diario', name: 'diario', component: () => import('../views/LogView.vue') },
  { path: '/explorador', name: 'explorador', component: () => import('../views/ExplorerView.vue') },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

export default createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 })
})
