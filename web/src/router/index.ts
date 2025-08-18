import { createRouter, createWebHistory } from 'vue-router';
import AuthLayout from '../layouts/AuthLayout.vue';
import MainLayout from '../layouts/MainLayout.vue';
import Home from '../views/Home.vue';

const routes = [
  {
    path: '/',
    component: MainLayout,
    children: [{ path: '', component: Home }],
  },
  {
    path: '/login',
    component: AuthLayout,
    children: [{ path: '', component: { template: '<div>Login</div>' } }],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
