import { createRouter, createWebHistory } from 'vue-router'
import ProductView from '@/views/ProductView.vue'
import LoginView from '@/views/LoginView.vue'
import LogoutView from '@/views/LogoutView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "Produkter",
      component: ProductView,
      meta: {
        auth: true
      }
    },
    {
      path: "/logga-in",
      name: "Logga in",
      component: LoginView
    },
    {
      path: "/logga-ut",
      name: "Logga ut",
      component: LogoutView
    },
  ],
})

router.beforeEach(async (to, from, next) => {
  if(to.meta.auth) {
    // kontrollera autentisering
    try {
      const res = await fetch("http://localhost:5000/users/validate", {
        credentials: "include"
      })

      if(res.ok) {
        next()
      } else {
        next("/logga-in")
      }
      
    } catch (error) {
      console.log(error)
      next("/logga-in")
    }
  } else {
    next()
  }
})


export default router
