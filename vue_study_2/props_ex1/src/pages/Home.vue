<template>
  <div>
    <!-- 상품 카드 -->
    <h2>상품 카드</h2>
    <!-- 자식 컴포넌트 호출 -->
    <div class="wrap">
      <ProductCard name="노트북" :price="11500" />
      <ProductCard name="냉장고" :price="515000" />
      <ProductCard name="TV" :price="301500" />
      <ProductCard name="전자렌지" :price="41500" />
    </div>
    <!-- 버튼 -->
    <h2>버튼</h2>
    <div class="wrap">
      <ButtonBox label="로그인" color="#4caf50" />
      <ButtonBox label="회원가입" color="#2196f3" />
      <ButtonBox label="취소" color="#f44336" />
    </div>
    <!-- 상품 카드 이미지-->
    <h2>상품 카드 이미지</h2>
    <div class="wrap">
      <ProductCardImg img="/images/img-1.png" name="이어폰" desc="튼튼하고 성능 좋아요~" />
      <ProductCardImg img="/images/img-2.png" name="이어폰" desc="성능 좋아요~" />
      <ProductCardImg img="/images/img-3.png" name="이어폰" desc="이쁘고 성능 좋아요~" />
      <ProductCardImg img="/images/img-4.png" name="이어폰" desc="가성비가 좋아요~" />
    </div>
    <!-- 베너 -->
    <div>
      <Banner title="여기는 배너입니다." bg="/images/business01.png" />
      <Banner title="여기는 배너입니다." bg="/images/business02.png" />
      <Banner title="여기는 배너입니다." bg="/images/business03.png" />
    </div>
    <!-- 상품 리스드 -->
    <h2>상품 리스트</h2>
    <div>
      <ProductList :proudcts="items" />
    </div>
    <!-- 상품리스트 emit -->
    <h2>상품리스트 emit</h2>
    <div class="content">
      <div class="wrap">
        <Product_emit
          v-for="item in items1"
          :key="item.id"
          :img="item.img"
          :alt="item.name"
          :name="item.name"
          :price="item.price"
          @selected="handleSelected" />
      </div>
      <div>
        <p>선택한 상품 : {{ selectedProduct.name }}</p>
        <img :src="selectedProduct.img" :alt="selectedProduct.name" />
        <p>선택한 상품 가격 : {{ selectedProduct.price }}</p>
      </div>
    </div>
  </div>
</template>
<script setup>
import Banner from "@/components/Banner.vue";
import ButtonBox from "@/components/ButtonBox.vue";
import Product_emit from "@/components/Product_emit.vue";
import ProductCard from "@/components/ProductCard.vue";
import ProductCardImg from "@/components/ProductCardImg.vue";
import ProductList from "@/components/ProductList.vue";
import { ref } from "vue";
// 상품리스트 더미 데이터
const items = [
  {
    id: 1,
    name: "노트북",
    price: 1500000,
    img: "/images/img-1.png",
  },
  {
    id: 2,
    name: "헤드폰",
    price: 200000,
    img: "/images/img-2.png",
  },
  {
    id: 3,
    name: "스마트폰",
    price: 1000000,
    img: "/images/img-3.png",
  },
  {
    id: 3,
    name: "스마트폰",
    price: 1000000,
    img: "/images/img-4.png",
  },
  {
    id: 1,
    name: "노트북",
    price: 1500000,
    img: "/images/img-1.png",
  },
];
const items1 = [
  {
    id: 1,
    name: "노트북",
    price: 1500000,
    img: "/public/images/img-1.png",
  },
  {
    id: 2,
    name: "헤드폰",
    price: 200000,
    img: "/images/img-2.png",
  },
  {
    id: 3,
    name: "스마트폰",
    price: 1000000,
    img: "/images/img-3.png",
  },
  {
    id: 3,
    name: "스마트폰",
    price: 1000000,
    img: "/images/img-4.png",
  },
  {
    id: 1,
    name: "노트북",
    price: 1500000,
    img: "/images/img-1.png",
  },
];
const selectedProduct = ref("");
const handleSelected = (product) => {
  //   console.log(name);
  selectedProduct.value = product;
};
</script>

<style scoped>
.wrap {
  display: flex;
  gap: 10px;
  margin: 20px auto;
  background-color: antiquewhite;
}
.wrap div {
  flex: 1;
}
.content{
    display: flex;
    gap: 20px;
    justify-content: space-between;
}
.content .wrap{
    margin: 0;
}
</style>
