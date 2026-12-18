import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CatDetailView from '../views/CatDetailView.vue'

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { name: 'gallery', path: '/', component: HomeView },
    { name: 'favorites', path: '/favoris', component: HomeView, props: { favoritesOnly: true } },
    { name: 'cat', path: '/chats/:id', component: CatDetailView, props: true },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.path !== from.path) return { top: 0 }
  },
})
