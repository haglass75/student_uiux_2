import { createRouter, createWebHistory } from "vue-router";
import HomeVue from "@/views/Home.vue";
import LoginVue from "@/views/Login.vue";
import SignupVue from "@/views/Signup.vue";
import ReserveVue from "@/views/Reserve.vue";
import ConfirmVue from "@/views/Confirm.vue";
import ReviewVue from "@/views/Review.vue";
const routes = [
    {path: "/" , component : HomeVue},
    {path: "/login" , component : LoginVue},
    {path: "/signup" , component : SignupVue},
    {path: "/reser" , component : ReserveVue},
    {path: "/confirm" , component : ConfirmVue},
    {path: "/review" , component : ReviewVue},
];
export default createRouter({
  history: createWebHistory(),
  routes,
});
