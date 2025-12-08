import type { FC } from "react";
import type{ ITodo } from "../Types/ITodo";
import TodoItem from "./TodoItem";

type Props = {
  todos: ITodo[];
  toggle: (id: number) => void;
  remove: (id: number) => void;
};

const TodoList: FC<Props> = ({ todos, toggle, remove }) => {
  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={() => toggle(todo.id)}
          onDelete={() => remove(todo.id)}
        />
      ))}
    </ul>
  );
};

export default TodoList;
