// window.onload = function(){
//     alert("a")
// }
// window.addEventListener("load" ,function(){
// 모든 이미지 HTML 문서 동영상등 모든 리소스가 로드된 후 실행
// })
window.addEventListener("DOMContentLoaded", function () {
  // HTML문서 완료후 실행 (이미지 영상 기다리 않음)
  const btn = this.document.getElementById("btn");
  const inputField = this.document.querySelector(".inputField");
  const addValue = this.document.querySelector("#addValue");
  const result = this.document.querySelector("#result");
  const allClear = this.document.querySelector("#allClear");
  inputField.addEventListener("submit", function (e) {
    e.preventDefault();
    const todoValue = addValue.value.trim();
    // console.log(todoValue);
    // 입력창에 내용을 입력하지 않을때
    if (todoValue === "") {
      alert("내용을 입력하세요!");
      return; // 함수 종료
    }
    // li만들기
    const list = document.createElement("li");
    console.log(list);
    list.innerHTML = `
    ${todoValue} <button class="del-btn">X</button>
    `;
    result.append(list);
    // 입력된 내용 빈 문자열 만들기
    addValue.value = "";
    // 입력창 포커스
    addValue.focus();
    // 삭제하기
    const delBtn = list.querySelector(".del-btn");
    delBtn.addEventListener("click", function () {
      list.remove();
    });
    // li클릭시 완료 기능
    list.addEventListener("click", function () {
      // list.classList.toggle("completed")
      if (list.classList.contains("completed")) {
        list.remove();
      } else {
        list.classList.add("completed");
      }
    });
  });
//   전체 삭제
allClear.addEventListener("click" , function(){
    // 정확하게 빈 상태인지를 판단 불가능
    // result.innerHTML = "" => X 사용하지 말자
    // 자식 요소 존재 여부로 확인
    if(result.children.length === 0){
        alert("삭제할 목록이 없습니다.")
    }else{
        result.innerHTML = ""
    }

})
});
