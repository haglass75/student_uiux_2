window.onload = function () {
  const form = document.querySelector("#dateForm");
  const log = document.querySelector("#log");
  const allClear = document.querySelector("#allClear");
  let enteries = [];
console.log(enteries);

  // 제출 이벤트
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const date = new Date(document.getElementById("date").value);
    const now = new Date().toLocaleString();
    const status = form.status.value;
    const content =
      document.getElementById("content").value.trim() || "내용없음";
    const entry = { date, now, status, content };
    enteries.push(entry);
    renderEntries();
  });

  // 화면 렌더링 함수
  function renderEntries() {
    log.innerHTML = "";
    enteries.forEach((entry, index) => {
      const p = document.createElement("p");
      p.className = "txt";
      p.innerHTML = `
            <strong>기록날짜: ${entry.date.toLocaleDateString()}</strong> (${
        entry.status
      })<br>
            메모: ${entry.content}<br>
            <small>기록 시간: ${entry.now}</small>
            <button class="del-btn" data-index="${index}">삭제</button>
          `;
      log.append(p);
    });
  }

  // 이벤트 위임으로 개별 삭제 처리
  log.addEventListener("click", function (e) {
    if (e.target.classList.contains("del-btn")) {
      const idx = parseInt(e.target.dataset.index);
      enteries.splice(idx, 1);
      renderEntries();
      console.log(enteries);
    }
  });

  // 전체 삭제
  allClear.addEventListener("click", function () {
    if (enteries.length === 0) {
      alert("삭제할 기록이 없습니다.");
      return;
    }
    if (confirm("모든 기록을 삭제하시겠습니까?")) {
      enteries = [];
      renderEntries();
    }
  });
};
