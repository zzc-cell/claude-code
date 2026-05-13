import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  { path: '/', redirect: '/dashboard' },
  { path: '/dashboard', name: 'Dashboard', component: () => import('../views/Dashboard.vue') },
  { path: '/security', name: 'Security', component: () => import('../views/Security.vue') },
  { path: '/parking', name: 'Parking', component: () => import('../views/Parking.vue') },
  { path: '/property', name: 'Property', component: () => import('../views/Property.vue') },
]

export default createRouter({ history: createWebHashHistory(), routes })
