import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router';
import Equal from 'equal-vue'
import App from './App.vue'
import CareerLife from './pages/CareerLife.vue';
import Home from './pages/Home.vue';
import Projects from './pages/Projects.vue'

import 'equal-vue/dist/style.css'

const routes = [
  {
    path: '/',
    component: Home
  },
  {
    path: '/career',
    component: CareerLife 
  },
  {
    path: '/projects',
    component: Projects 
  }
];

const router = createRouter({
  history: createWebHashHistory(),
  routes
});

const app = createApp(App);

app.use(router);
app.use(Equal);
app.mount('#app');
