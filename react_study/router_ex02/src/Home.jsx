import Child from "./Child";
import Hello from "./Hello";

export default function Home() {
  return (
    <>
      <h1>홈</h1>
      <Child lunch="김밥" drink="콜라" price={2000} /> <br />
      <Child lunch="김뽁" drink="오렌지주스" price={3000} />
      <br />
      <Child lunch="유부초박" price={5000} />
      <br />
      <Child lunch="칼국수" price={3000} /> <br />
      <hr />
      <Hello name="경미" age={30} city="대구" />
    </>
  );
}
