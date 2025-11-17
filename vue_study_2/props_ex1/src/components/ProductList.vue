<template>
  <div class="list">
    <div v-for="item in proudcts" :key="item.id" class="card">
      <img :src="item.img" :alt="item.name" />
      <h3>{{ item.name }}</h3>
      <p>{{ item.price.toLocaleString() }}원</p>
    </div>
  </div>
</template>
<script setup>
const props = defineProps(["proudcts"]);
</script>

<style scoped>
.list {
  display: flex;
  gap: 12px;
}
.card {
  /* width: 150px; */
  flex: 1;
  text-align: center;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 10px;
}
.card img {
  width: 100%;
  border-radius: 6px;
}
</style>
