import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router';
import App from './App.vue'
import Home from './pages/Home.vue';
import Interests from './pages/Interests.vue';
import RocketLab from './pages/interests/RocketLab.vue';
import Blogs from './pages/Blogs.vue';
import { Amplify } from 'aws-amplify'
import awsmobile from './aws-exports.js'
import './style.css'

Amplify.configure(awsmobile)

const routes = [
  {
    path: '/',
    component: Home
  },
  {
    path: '/interests',
    component: Interests
  },
  {
    path: '/interests/investment/rocketlab',
    component: RocketLab
  },
  {
    path: '/blogs',
    component: Blogs
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    }
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth', top: 90 };
    }
    return { top: 0 };
  }
});

const app = createApp(App);
app.use(router);
app.mount('#app');
