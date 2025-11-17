<template>
  <div>
    <Child :name="'경미'" :age="20" :shop="'제빙기 청소샵'" @clicked="sayHi" />
    <MyCard :name="'홍길동'" :age="30" @clicked="showMessage" @cancel="showMessage" @submit="showMessage" />
  </div>
</template>
<script setup>
import Child from "./Child.vue";
import MyCard from "./MyCard.vue";
const sayHi = (message) => {
  alert(message);
};
const showMessage = (message) => {
  alert(message);
};
</script>

<style scoped></style>
