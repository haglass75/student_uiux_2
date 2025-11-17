import Map_locationVue from "@/views/Map_location.vue";
import Map_markerVue from "@/views/Map_marker.vue";
import MapViewVue from "@/views/MapView.vue";
import { createRouter, createWebHistory } from "vue-router";

const routes = [
  { path: "/", component: MapViewVue },
  { path: "/marker", component: Map_markerVue },
  { path: "/location", component: Map_locationVue },
];
const router = createRouter({
  history: createWebHistory(),
  routes,
});
export default router;
