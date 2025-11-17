<template>
  <div>
    <h2>상품 목록</h2>
    <div v-for="(item, index) in products" :key="index">
      <!-- <p>1.피자 -12,000 원</p> -->
      <p>{{ index + 1 }}.{{ item.name }} - {{ item.price.toLocaleString()}} 원</p>
    </div>
  </div>
</template>
<script setup>
import { ref } from "vue";
const products = ref([
  { name: "피자", price: 12000 },
  { name: "햄버거", price: 8000 },
  { name: "콜라", price: 2000 },
]);
</script>

<style scoped></style>
