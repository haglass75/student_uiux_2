<template>
  <div class="card" @click="clickCard">
    <img :src="img" :alt="name" />
    <h3>{{ name }}</h3>
    <p>{{ price.toLocaleString() }}원</p>
  </div>
</template>
<script setup>
const props = defineProps(["img", "name", "price"]);
// 부모에게 이벤트 보내기
const emit = defineEmits(["selected"]);
const clickCard = () => {
  emit("selected", { name: props.name, price: props.price, img: props.img }); // 클릭하면 부모에게 상품 이름을 전달
};
</script>

<style scoped></style>
