"use client";

import { useState } from "react";
import { createTodo, deleteTodo, findTodos, updateTodo } from "./client";

type Todo = { _id: string; title: string; completed: boolean };

export default function Todos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  // on your own
  const [title, setTitle] = useState("Linda todo");

  return (
    <div id="wd-lab6-todos">
      <h3>Lab 6 todos (Mongoose CRUD)</h3>
      <button
        type="button"
        id="wd-lab6-find-todos"
        className="me-2 rounded bg-blue-600 px-3 py-1 text-sm text-white"
        onClick={async () => setTodos(await findTodos())}
      >
        Find all
      </button>
      <button
        type="button"
        id="wd-lab6-find-completed"
        className="me-2 rounded bg-blue-600 px-3 py-1 text-sm text-white"
        onClick={async () => setTodos(await findTodos(true))}
      >
        Find completed
      </button>
      <button
        type="button"
        id="wd-lab6-create-todo"
        className="rounded bg-green-600 px-3 py-1 text-sm text-white"
        onClick={async () => {
          await createTodo({ title: "Learn Mongoose", completed: false });
          setTodos(await findTodos());
        }}
      >
        Create
      </button>
      {/* on your own */}
      <div className="mt-3 flex flex-wrap gap-2">
        <input
          id="wd-lab6-todo-title"
          className="rounded border border-neutral-300 px-2 py-1"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button
          type="button"
          id="wd-lab6-create-named-todo"
          className="rounded bg-green-700 px-3 py-1 text-sm text-white"
          onClick={async () => {
            await createTodo({ title, completed: false });
            setTodos(await findTodos());
          }}
        >
          Add my todo
        </button>
      </div>
      <ul className="mt-3">
        {todos.map((todo) => (
          <li key={todo._id} className="mb-1">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={async () => {
                await updateTodo({ ...todo, completed: !todo.completed });
                setTodos(await findTodos());
              }}
            />{" "}
            {todo.title}{" "}
            <button
              type="button"
              className="text-red-600"
              onClick={async () => {
                await deleteTodo(todo._id);
                setTodos(await findTodos());
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
      <hr />
    </div>
  );
}
