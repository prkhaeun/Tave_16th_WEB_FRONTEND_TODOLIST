import { useState, useEffect, type FormEvent, type ChangeEvent } from "react";
import type { TTodo } from "../types/todo";

const Todo = () => {
  const [todos, setTodos] = useState<TTodo[]>([]);
  const [doneTodos, setDoneTodos] = useState<TTodo[]>([]);
  const [input, setInput] = useState<string>("");
  const [editId, setEditId] = useState<number | null>(null);
  const [editText, setEditText] = useState<string>("");

  useEffect(() => {
    const storedTodos = localStorage.getItem("todos");
    const storedDoneTodos = localStorage.getItem("doneTodos");

    if (storedTodos) {
      try {
        const parsedTodos = JSON.parse(storedTodos);
        if (Array.isArray(parsedTodos) && parsedTodos.length > 0) {
          setTodos(parsedTodos);
          console.log("불러온 todos:", parsedTodos);
        }
      } catch (e) {
        console.error("todos 파싱 오류:", e);
      }
    }
    if (storedDoneTodos) {
      setDoneTodos(JSON.parse(storedDoneTodos));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem("doneTodos", JSON.stringify(doneTodos));
  }, [doneTodos]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const text = input.trim();

    if (text) {
      const newTodo: TTodo = {
        id: Date.now(),
        text,
      };
      const updatedTodos = [...todos, newTodo];
      setTodos(updatedTodos);
      setInput("");
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const completeTodo = (todo: TTodo) => {
    setTodos((prevTodos) => prevTodos.filter((t) => t.id !== todo.id));
    setDoneTodos((prevDoneTodos) => [...prevDoneTodos, todo]);
  };

  const deleteTodo = (todo: TTodo) => {
    setDoneTodos((prevDoneTodos) =>
      prevDoneTodos.filter((t) => t.id !== todo.id)
    );
  };

  const startEdit = (todo: TTodo) => {
    setEditId(todo.id);
    setEditText(todo.text);
  };

  const handleEditChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEditText(e.target.value);
  };

  const saveEdit = (id: number) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, text: editText } : todo
      )
    );
    setEditId(null);
    setEditText("");
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditText("");
  };

  return (
    <div className="todo-container">
      <h1 className="todo-container__header">BAKA TODO</h1>
      <form onSubmit={handleSubmit} className="todo-container__form">
        <input
          value={input}
          onChange={handleChange}
          className="todo-container__input"
          placeholder="할 일을 입력해주세요."
          required
        />
        <button type="submit" className="todo-container__button">
          추가
        </button>
      </form>
      <div className="render-container">
        <div className="render-container__section">
          <h2 className="render-container__title">할 일</h2>
          <ul id="todo-list" className="render-container__list">
            {todos.map((todo) => (
              <li key={todo.id} className="render-container__item">
                {editId === todo.id ? (
                  <>
                    <input
                      value={editText}
                      onChange={handleEditChange}
                      className="render-container__input"
                    />
                    <button
                      onClick={() => saveEdit(todo.id)}
                      className="render-container__item-button"
                      style={{ backgroundColor: "#007bff" }}
                    >
                      저장
                    </button>
                    <button
                      onClick={cancelEdit}
                      className="render-container__item-button"
                      style={{ backgroundColor: "#6c757d" }}
                    >
                      취소
                    </button>
                  </>
                ) : (
                  <>
                    <span className="render-container__item-text">
                      {todo.text}
                    </span>
                    <button
                      onClick={() => completeTodo(todo)}
                      style={{ backgroundColor: "#28a745" }}
                      className="render-container__item-button"
                    >
                      완료
                    </button>
                    <button
                      onClick={() => startEdit(todo)}
                      style={{ backgroundColor: "#ffc107" }}
                      className="render-container__item-button"
                    >
                      수정
                    </button>
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className="render-container__section">
          <h2 className="render-container__title">완료</h2>
          <ul id="completed-list" className="render-container__list">
            {doneTodos.map((todo) => (
              <li key={todo.id} className="render-container__item">
                <span className="render-container__item-text">{todo.text}</span>
                <button
                  onClick={() => deleteTodo(todo)}
                  style={{ backgroundColor: "#dc3545" }}
                  className="render-container__item-button"
                >
                  삭제
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Todo;
