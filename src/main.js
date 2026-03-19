import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router';
import App from './App.vue'
import Home from './pages/Home.vue';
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
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

const app = createApp(App);
app.use(router);
app.mount('#app');
