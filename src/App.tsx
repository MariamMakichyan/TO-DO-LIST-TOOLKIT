import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "./store";
import { addTodo, removeTodo, toggleTodo } from "./Features/TodoSlice";
import Input from "./Components/Input";
import TodoList from "./Components/TodoList";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const todos = useSelector((state: RootState) => state.todos.todos);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!text.trim()) return;
    dispatch(addTodo(text));
    setText("");
  };

  return (
    <>
      <button
        className="theme-btn"
        onClick={() => document.body.classList.toggle("dark")}
      >
        
      </button>
      <div className="app">
        <h1>TO-DO LIST</h1>

        <Input text={text} setText={setText} onAdd={handleAdd} />

        <TodoList
          todos={todos}
          toggle={(id) => dispatch(toggleTodo(id))}
          remove={(id) => dispatch(removeTodo(id))}
        />
      </div>
    </>
  );
}

export default App;
