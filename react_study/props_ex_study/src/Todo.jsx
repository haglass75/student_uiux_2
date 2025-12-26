import { useState } from "react";

function Todo() {
  const [task, setTask] = useState("");
  const [taskList, setTaskList] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");
  const [showOnlyDone, setShowOnlyDone] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  // 새 할 일 추가 정보 출력
  function handleAdd() {
    if (task.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: task,
      date: new Date().toLocaleString(),
      done: false,
    };

    setTaskList([...taskList, newTask]);
    console.log("🆕 추가된 할 일:", newTask);
    setTask("");
  }
  // 완료 여부 토글 ID 출력
  function toggleDone(id) {
    setTaskList(taskList.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
    console.log("✅ 상태 변경:", id);
  }
  // 삭제된 할 일 ID 출력
  function handleDelete(id) {
    setTaskList(taskList.filter((t) => t.id !== id));
    console.log("🗑 삭제된 할 일:", id);
  }
  // 수정 시작한 항목의 ID, 기존 텍스트 출력
  function handleEditStart(id, currentText) {
    setEditId(id);
    setEditText(currentText);
    console.log("✏️ 수정 시작:", id, currentText);
  }
  // 수정 저장된 ID와 텍스트 출력
  function handleEditSave(id) {
    if (editText.trim() === "") return;
// ...t란 
    setTaskList(taskList.map((t) => (t.id === id ? { ...t, text: editText } : t)));
    console.log("💾 수정 저장:", id, editText);
    setEditId(null);
    setEditText("");
  }
  // 삭제된 항목 전체 출력
  function deleteSelected() {
    setTaskList(taskList.filter((t) => !t.done));
  }
  // function deleteSelected() {
  //   const remaining = taskList.filter((t) => !t.done);
  //   const deleted = taskList.filter((t) => t.done);
  //   setTaskList(remaining);
  //   console.log("✅ 선택 삭제된 항목:", deleted);
  // }
  // 전체 삭제 로그
  function deleteAll() {
    if (window.confirm("정말 전체 삭제할까요?")) {
      console.log("🧹 전체 삭제됨:", taskList);
      setTaskList([]);
    }
  }
  // 전체 완료/미완료 상태 전환 로그
  function toggleAllDone() {
    // 배열의 모든 요소가 주어진 조건을 만족하는지 검사할 때 사용
    // array.every((element, index, array) => 조건식)
    // 모든 요소가 조건을 만족하면 → true
    // 하나라도 조건을 만족하지 않으면 → false
    // 모든 할 일이 완료 상태인지 확인하는 코드입니다.
    // taskList 배열의 모든 항목(t)이 t.done === true 인지 검사하며,
    // 모두 true이면 allDone은 true가 되고, 하나라도 false이면 allDone은 false가 됩니다.
    const allDone = taskList.every((t) => t.done);
    // ...t, done: !allDone => 기존 항목의 모든 속성을 유지하면서 done 속성을 반대로 변경
    setTaskList(taskList.map((t) => ({ ...t, done: !allDone })));
    console.log(allDone);
  }
  // showOnlyDone이 true이면 완료된 할 일만 필터링해서 보여주고,
  // false이면 전체 할 일을 그대로 보여주는 코드입니다.
  // 즉, '완료만 보기' 기능을 위한 조건부 필터링입니다.
  const filteredList = showOnlyDone ? taskList.filter((t) => t.done) : taskList;
  console.log(filteredList);

  const themeStyle = {
    backgroundColor: darkMode ? "#222" : "#f4f4f4",
    color: darkMode ? "white" : "black",
    minHeight: "100vh",
    padding: "40px 20px",
    fontFamily: "sans-serif",
  };

  return (
    <div style={themeStyle}>
      <div
        style={{
          textAlign: "center",
          maxWidth: "500px",
          margin: "auto",
        }}>
        <h1>📋 할 일 관리</h1>

        <input
          type="text"
          placeholder="할 일을 입력하세요"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          style={{
            padding: "10px",
            fontSize: "16px",
            width: "70%",
            background: darkMode ? "#333" : "white",
            color: darkMode ? "white" : "black",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
        <button
          onClick={handleAdd}
          style={{
            padding: "10px",
            marginLeft: "10px",
            borderRadius: "4px",
            cursor: "pointer",
          }}>
          추가
        </button>

        {/* 🔘 기능 버튼들 */}
        <div style={{ marginTop: "20px" }}>
          <button onClick={deleteSelected}>✅ 선택만 삭제</button>
          <button onClick={deleteAll} style={{ marginLeft: "5px" }}>
            🗑 전체 삭제
          </button>
          <button onClick={toggleAllDone} style={{ marginLeft: "5px" }}>
            🔄 모두 {taskList.every((t) => t.done) ? "미완료" : "완료"}
          </button>
          <button onClick={() => setShowOnlyDone(!showOnlyDone)} style={{ marginLeft: "5px" }}>
            {showOnlyDone ? "📃 전체 보기" : "✅ 완료만 보기"}
          </button>
          <button onClick={() => setDarkMode(!darkMode)} style={{ marginLeft: "5px" }}>
            {darkMode ? "☀️ 라이트 모드" : "🌙 다크 모드"}
          </button>
        </div>

        <ul
          style={{
            listStyle: "none",
            padding: 0,
            marginTop: "20px",
            textAlign: "left",
          }}>
          {filteredList.map(({ id, text, date, done }) => (
            <li
              key={id}
              style={{
                marginBottom: "12px",
                background: done ? "#d4edda" : "#f8d7da",
                padding: "10px",
                borderRadius: "5px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}>
              <div>
                <input type="checkbox" checked={done} onChange={() => toggleDone(id)} style={{ marginRight: "10px" }} />

                {editId === id ? (
                  <>
                    <input
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      style={{
                        padding: "5px",
                        fontSize: "14px",
                        width: "70%",
                      }}
                    />
                    <button
                      onClick={() => handleEditSave(id)}
                      style={{
                        marginLeft: "5px",
                        padding: "5px 8px",
                        backgroundColor: "green",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                      }}>
                      저장
                    </button>
                  </>
                ) : (
                  <>
                    <strong
                      style={{
                        textDecoration: done ? "line-through" : "none",
                      }}>
                      {text}
                    </strong>
                    <br />
                    <small style={{ color: "#666" }}>{date}</small>
                  </>
                )}
              </div>

              <div>
                {editId !== id && (
                  <button
                    onClick={() => handleEditStart(id, text)}
                    style={{
                      background: "orange",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      padding: "5px 8px",
                      cursor: "pointer",
                      marginRight: "5px",
                    }}>
                    수정
                  </button>
                )}

                <button
                  onClick={() => handleDelete(id)}
                  style={{
                    background: "red",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    padding: "5px 8px",
                    cursor: "pointer",
                  }}>
                  삭제
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Todo;
