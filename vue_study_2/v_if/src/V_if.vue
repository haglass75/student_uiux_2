<template>
  <div class="contents">
    <Ex_1 />
    <Ex_2 />
    <Ex_3 />
    <Ex_4 />
    <Ex_5 />
    <Ex_6 />
    <Ex_7 />
    <Ex_8 />
  </div>
</template>
<script setup>
import Ex_1 from './components/Ex_1.vue';
import Ex_2 from './components/Ex_2.vue';
import Ex_3 from './components/Ex_3.vue';
import Ex_4 from './components/Ex_4.vue';
import Ex_5 from './components/Ex_5.vue';
import Ex_6 from './components/Ex_6.vue';
import Ex_7 from './components/Ex_7.vue';
import Ex_8 from './components/Ex_8.vue';


</script>

<style scoped>
.contents {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
}
.contents div {
  background-color: antiquewhite;
  border-right: 1px solid #808080;
}
</style>
