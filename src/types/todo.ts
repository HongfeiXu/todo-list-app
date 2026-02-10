export type Priority = 'high' | 'medium' | 'low';

export type FilterStatus = 'all' | 'active' | 'completed';

export type Theme = 'light' | 'dark';

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  priority: Priority;
  dueDate: string | null;
  createdAt: number;
  order: number;
}

export type TodoAction =
  | { type: 'ADD_TODO'; payload: { text: string; priority: Priority; dueDate: string | null } }
  | { type: 'DELETE_TODO'; payload: { id: string } }
  | { type: 'TOGGLE_TODO'; payload: { id: string } }
  | { type: 'EDIT_TODO'; payload: { id: string; text: string } }
  | { type: 'REORDER_TODOS'; payload: { activeId: string; overId: string } }
  | { type: 'SET_FILTER'; payload: { filter: FilterStatus } }
  | { type: 'SET_SEARCH'; payload: { query: string } }
  | { type: 'LOAD_TODOS'; payload: { todos: Todo[] } };

export interface TodoState {
  todos: Todo[];
  filter: FilterStatus;
  searchQuery: string;
}

export interface TodoContextValue {
  state: TodoState;
  dispatch: React.Dispatch<TodoAction>;
  filteredTodos: Todo[];
  stats: {
    total: number;
    completed: number;
    active: number;
  };
}

export interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}
