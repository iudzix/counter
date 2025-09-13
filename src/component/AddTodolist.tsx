import React, { useState } from "react";
import { useTodoListStore } from "../store/TodoList ";

const AddTodolist: React.FC = () => {
  const [title, setTitle] = useState("");
  const { addList } = useTodoListStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      addList(title);
      setTitle("");
    }
  };

  return (
    <div>
        <h2>Add Todo List</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add new todo list"
        />
        <button type="submit">Add</button>
      </form>
    </div>
  );
};

export default AddTodolist;