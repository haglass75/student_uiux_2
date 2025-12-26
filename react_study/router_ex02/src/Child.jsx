export default function Child({ lunch, drink, price }) {
  return (
    <>
      오늘 도시락은 {lunch}입니다. 음료수는 {drink}마신다 앗싸! {price ? price.toLocaleString() : ""}원 받음
    </>
  );
}
