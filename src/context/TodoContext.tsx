import { createContext, useReducer, useEffect, useMemo, type ReactNode } from 'react';
import { arrayMove } from '@dnd-kit/sortable';
import type { Todo, TodoAction, TodoState, TodoContextValue } from '@/types/todo';
import { loadFromStorage, saveToStorage } from '@/utils/storage';
import { generateId } from '@/utils/helpers';

const STORAGE_KEY = 'todo-app-todos';

const initialState: TodoState = {
  todos: [],
  filter: 'all',
  searchQuery: '',
};

function todoReducer(state: TodoState, action: TodoAction): TodoState {
  switch (action.type) {
    case 'ADD_TODO': {
      const newTodo: Todo = {
        id: generateId(),
        text: action.payload.text,
        completed: false,
        priority: action.payload.priority,
        dueDate: action.payload.dueDate || null,
        createdAt: Date.now(),
        order: state.todos.length,
      };
      return { ...state, todos: [...state.todos, newTodo] };
    }
    case 'DELETE_TODO':
      return { ...state, todos: state.todos.filter(t => t.id !== action.payload.id) };
    case 'TOGGLE_TODO':
      return {
        ...state,
        todos: state.todos.map(t =>
          t.id === action.payload.id ? { ...t, completed: !t.completed } : t
        ),
      };
    case 'EDIT_TODO':
      return {
        ...state,
        todos: state.todos.map(t =>
          t.id === action.payload.id ? { ...t, text: action.payload.text } : t
        ),
      };
    case 'REORDER_TODOS': {
      const { activeId, overId } = action.payload;
      const oldIndex = state.todos.findIndex(t => t.id === activeId);
      const newIndex = state.todos.findIndex(t => t.id === overId);
      if (oldIndex === -1 || newIndex === -1) return state;
      const reordered = arrayMove(state.todos, oldIndex, newIndex).map((t, i) => ({ ...t, order: i }));
      return { ...state, todos: reordered };
    }
    case 'SET_FILTER':
      return { ...state, filter: action.payload.filter };
    case 'SET_SEARCH':
      return { ...state, searchQuery: action.payload.query };
    case 'LOAD_TODOS':
      return { ...state, todos: action.payload.todos };
    default:
      return state;
  }
}

export const TodoContext = createContext<TodoContextValue | null>(null);

export function TodoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = loadFromStorage<Todo[]>(STORAGE_KEY, []);
    if (stored.length > 0) {
      dispatch({ type: 'LOAD_TODOS', payload: { todos: stored } });
    }
  }, []);

  // Save to localStorage on every change
  useEffect(() => {
    saveToStorage(STORAGE_KEY, state.todos);
  }, [state.todos]);

  const filteredTodos = useMemo(() => {
    let result = [...state.todos].sort((a, b) => a.order - b.order);

    if (state.searchQuery.trim()) {
      const query = state.searchQuery.toLowerCase();
      result = result.filter(t => t.text.toLowerCase().includes(query));
    }

    if (state.filter === 'active') {
      result = result.filter(t => !t.completed);
    } else if (state.filter === 'completed') {
      result = result.filter(t => t.completed);
    }

    return result;
  }, [state.todos, state.filter, state.searchQuery]);

  const stats = useMemo(() => ({
    total: state.todos.length,
    completed: state.todos.filter(t => t.completed).length,
    active: state.todos.filter(t => !t.completed).length,
  }), [state.todos]);

  return (
    <TodoContext.Provider value={{ state, dispatch, filteredTodos, stats }}>
      {children}
    </TodoContext.Provider>
  );
}
