import type { FC } from "react";
import type { ITodo } from "../Types/ITodo";

type Props = {
  todo: ITodo;
  onToggle: () => void;
  onDelete: () => void;
};

const TodoItem: FC<Props> = ({ todo, onToggle, onDelete }) => {
  return (
    <li className={`todo-item ${todo.isDone ? "done" : ""}`}>
      <div className="todo-left">
        <input type="checkbox" checked={todo.isDone} onChange={onToggle} />
        <span>{todo.title}</span>
      </div>

      <button className="delete-btn" onClick={onDelete}>
        X
      </button>
    </li>
  );
};

export default TodoItem;
