import { createRouter, createWebHistory } from "vue-router";
import HomeVue from "@/pages/Home.vue";
const routes = [
  { path: "/", component: HomeVue, name: "HomeVue" }
];
const router = createRouter({
  history: createWebHistory(),
  routes,
});
export default router;
