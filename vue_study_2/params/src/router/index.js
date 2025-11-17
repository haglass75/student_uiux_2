import { createRouter, createWebHistory } from "vue-router";
import HomeVue from "@/views/Home.vue";
import ProductVue from "@/views/Product.vue";
import UserVue from "@/views/User.vue";
import PostVue from "@/views/Post.vue";
const routes = [
  { path: "/", component: HomeVue },

  { path: "/product/:id", component: ProductVue },
  { path: "/user/:username", component: UserVue },
  { path: "/post/:postId", component: PostVue },
];
const router = createRouter({
  history: createWebHistory(),
  routes,
});
export default router;
