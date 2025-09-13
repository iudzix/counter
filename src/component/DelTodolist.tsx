import React from "react";
import { useTodoListStore } from "../store/TodoList ";

const DelTodolist: React.FC = () => {
    const { todos, removeList } = useTodoListStore();

    return (
        <div>
            {todos.length > 0 && <h2>Todo Lists</h2>}
            <ul>
                {todos.map((todo) => (
                    <li key={todo.id}>
                        <span>{todo.text}</span>
                        <button onClick={() => removeList(todo.id)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default DelTodolist;