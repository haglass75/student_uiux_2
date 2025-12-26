import styled from "@emotion/styled";
import { Link } from "react-router-dom";
const size = 10;
const Container = styled.div`
  padding: ${size}px;
  // background: red;
`;
export const Card = styled.div`
  border: 1px solid #ddd;
  border-radius: 10px;
  padding: 15px;
  margin-bottom: 15px;
`;
export const DetaileBtn = styled(Link)`
  display: inline-block;
  margin-top: 10px;
  padding: 8px 12px;
  background: #4f46e5;
  color: white;
  text-decoration: none;
  border-radius: 6px;
`;
export default function ProductList() {
  const products = [
    { id: 1, name: "사과", price: 1000 },
    { id: 2, name: "바나나", price: 2000 },
    { id: 3, name: "딸기", price: 3000 },
  ];
  return (
    <Container>
      <h1>상품목록</h1>
      {products.map((item) => (
        <Card key={item.id}>
          <h3>
            {item.id} : {item.name}
          </h3>
          <p>가격 : {item.price.toLocaleString()}원</p>
          {/* 상품 클릭시 상세페이지 이동 */}
          <DetaileBtn to={`/product/${item.id}`}>상세보기</DetaileBtn>
        </Card>
      ))}
    </Container>
  );
}
