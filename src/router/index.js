import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import SignUpView from '../views/SignUpView.vue'
import LoginView from '../views/LoginView.vue';
import ContactView from '../views/ContactView.vue'
import AddPostView from '../views/AddPostView.vue'
import PostView from '../views/PostView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { requiresAuth: true } // reachable only when logged in
  },
  {
    path: '/signup',
    name: 'signup',
    component: SignUpView
  },
  {
  path: '/login',
  name: 'login',
  component: LoginView
  },
  {
    path: '/contact',
    name: 'contact',
    component: ContactView
  },
  {
    path: '/addpost',
    name: 'addpost',
    component: AddPostView,
    meta: { requiresAuth: true }
  },
  {
    path: '/posts/:id',
    name: 'post',
    component: PostView,
    meta: { requiresAuth: true }
}
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  // to.path is for example '/'
  // from.path '/login'
  // next() w.o parameter is == next(to.path)
    const token = localStorage.getItem('token');

    if (to.meta.requiresAuth && !token) {
        next('/login');
    } else {
        next();
    }
});

export default router