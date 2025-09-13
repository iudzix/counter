import React from "react";
import { useTodoListStore } from "../store/TodoList ";

const ShowTodolist: React.FC = () => {
    const { todos, toggleList } = useTodoListStore();

    return (
        <div>
            {todos.length > 0 && <h2>Status of Todo Lists</h2>}
            <ul>
                {todos.map((todo) => (
                    <li key={todo.id} style={{ textDecoration: todo.completed ? "line-through" : "none" }}>
                        <span>{todo.text}</span>
                        <button onClick={() => toggleList(todo.id)}>
                            {todo.completed ? "Mark as Incomplete" : "Mark as Completed"}
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ShowTodolist;