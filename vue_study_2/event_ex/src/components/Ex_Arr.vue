<template>
  <div>
    <h1>배열 조작 예제</h1>
    <p>현재 배열 : {{ items }}</p>
    <div class="btn-wrap">
      <button @click="addItem">push() - 추가</button>
      <button @click="removeLastItem">pop() - 마지막 제거</button>
      <button @click="removeFirstItem">shift() - 첫번째 제거</button>
      <button @click="removeAndItem">unshift() - 첫번째 추가</button>
      <button @click="removeAndAddItem">splice() - 요소 변경</button>
      <button @click="sortItems">sort() - 정렬</button>
      <button @click="reverseItems">reverse() - 역순 정렬</button>
      <button @click="filterItems">filter() - "a" 포함된 요소만</button>
      <button @click="concatItems">concat() - 새로운 배열과 결합</button>
      <button @click="sliceItems">slice() - 인덱스 1~2 요소 추출</button>
    </div>
  </div>
</template>
<script setup>
import { ref } from "vue";
const items = ref(["Apple", "Banana", "Cherry", "Orange", "Grapes"]);
// push()
const addItem = () => {
  items.value.push("Pineapple");
};
// pop()
const removeLastItem = () => {
  items.value.pop(); // 배열의 마지막 제거
};
// shift()
const removeFirstItem = () => {
  items.value.shift();
};
//unshift()
const removeAndItem = () => {
  items.value.unshift("Mango");
};
// splice()
const removeAndAddItem = () => {
  items.value.splice(1, 2, "Kiwi"); // (index,delete갯수 , 추가아이템)
};
// sort()
const sortItems = () => {
  items.value.sort();
};
// reverse()
const reverseItems = () => {
  items.value.reverse();
};
// filter()- "a" 포함된 배열만
const filterItems = () => {
  items.value = items.value.filter((item) => {
    // console.log(item);
    return item.includes("a");
  });
};
// contact()
const concatItems = () => {
  items.value = items.value.concat(["Strowberry", "Blueberry"]);
};
// slice()- 1 부터 3 전까지 잘라서 온다
const sliceItems = ()=>{
  items.value = items.value.slice(1,3) //잘라낼 범위 시작과 끝 위치
}
</script>
<style scoped></style>
