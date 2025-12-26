import { useParams } from "react-router-dom";
import { Card } from "./ProductList";
import Hello from "./Hello";
export default function User() {
  const { name, age, city } = useParams();
  return (
    <>
      <Card>
        <h1>유저 페이지</h1>
        <p>
          {city}사는 {name}님 환영합니다.{" "}
        </p>
        <p>{age}살 입니다. </p>
      </Card>
      <Hello name="길동" age={30} city="서울" />
    </>
  );
}
