import { createRouter, createWebHistory } from "vue-router"
import Home from "../pages/Home.vue"
import BookDetail from "../pages/BookDetail.vue"
import Login from "../pages/Login.vue"

const STATIC_TOKEN = "BOOK_STORE_LOGIN_TOKEN"

const routes = [
  {
    path: "/",
    component: Home,
    meta: { requiresAuth: true }, // 🔐 protected
  },
  {
    path: "/book/:id",
    component: BookDetail,
    meta: { requiresAuth: true }, // 🔐 protected
  },
  {
    path: "/login",
    component: Login,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// ✅ ROUTE GUARD (AFTER router is created)
router.beforeEach((to, from, next) => {
  const token =
    localStorage.getItem("token") ||
    sessionStorage.getItem("token")

  if (to.meta.requiresAuth && token !== STATIC_TOKEN) {
    next("/login")
  } else {
    next()
  }
})

export default router
