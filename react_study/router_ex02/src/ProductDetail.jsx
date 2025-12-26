import { useNavigate, useParams } from "react-router-dom";
import { Card,DetaileBtn } from "./ProductList";
export default function ProductDetail() {
  const { id } = useParams();
  const navigator = useNavigate();
  const products = [
    { id: 1, name: "사과", price: 1000, desc: "맛있는 사과" },
    { id: 2, name: "바나나", price: 2000, desc: "달콤한 바나나" },
    { id: 3, name: "딸기", price: 3000, desc: "새콤달콤 딸기" },
  ];
  //   클릭한 상품 찾기
  const product = products.find((item) => item.id === Number(id));
  return (
    <>
      <h1>상품 상세보기</h1>
      {product ? (
        <Card>
          <h2>{product.name}</h2>
          <p>가격:{product.price.toLocaleString()}원</p>
          <p>설명:{product.desc}</p>
          {/* 뒤로가기 */}
          <DetaileBtn>상세보기</DetaileBtn>
          <DetaileBtn onClick={() => navigator(-1)}>뒤로가기</DetaileBtn>
        </Card>
      ) : (
        <p>상품이 없습니다.</p>
      )}
    </>
  );
}
