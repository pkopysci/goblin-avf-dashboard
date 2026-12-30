import { createRouter, createWebHistory, createMemoryHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createMemoryHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Overview',
      component: HomeView,
    },
    {
      path: '/videoControl',
      name: 'Video',
      component: () => import('../views/VideoView.vue'),
    },
    {
      path: '/audioControl',
      name: 'Audio',
      component: () => import('../views/AudioView.vue'),
    },
    {
      path: '/lightingControl',
      name: 'Lighting',
      component: () => import('../views/LightingView.vue'),
    },
    {
      path: '/cameraControl',
      name: 'Cameras',
      component: () => import('../views/CameraView.vue'),
    },
    {
      path: '/videoWallControl',
      name: 'Video Wall',
      component: () => import('../views/VideoWallView.vue'),
    },
    {
      path: '/:catchAll(.*)',
      redirect: '/',
    },
  ],
})

export default router
