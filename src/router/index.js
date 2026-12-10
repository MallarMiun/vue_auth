import { createRouter, createWebHistory } from "vue-router";
import ProductView from "@/views/ProductView.vue";
import LoginView from "@/views/LoginView.vue";
import LogoutView from "@/views/LogoutView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "Produkter",
      component: ProductView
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
});


export default router;
