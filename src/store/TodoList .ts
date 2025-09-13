import { create } from "zustand";

export interface Todo {
    id: string;
    text: string;
    completed: boolean;
}

export interface TodoListState {
    todos: Todo[];
    addList: (text: string) => void;
    removeList: (id: string) => void;
    toggleList: (id: string) => void;
}

export const useTodoListStore = create<TodoListState>((set) => ({
    todos: [],

    addList: (text: string) => set((state) => ({
        todos: [
            ...state.todos,
            {
                id: Date.now().toString(),
                text,
                completed: false
            }
        ]
    })),

    removeList: (idToRemove: string) => set((state) => ({
        todos: state.todos.filter((todo) => todo.id !== idToRemove)
    })),

    toggleList: (idToToggle: string) => set((state) => ({
        todos: state.todos.map((todo) =>
            todo.id === idToToggle ? { ...todo, completed: !todo.completed } : todo
        )
    }))
}));