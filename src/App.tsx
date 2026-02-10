import { ThemeProvider } from '@/context/ThemeContext';
import { TodoProvider } from '@/context/TodoContext';
import { Header } from '@/components/Header/Header';
import { SearchBar } from '@/components/SearchBar/SearchBar';
import { TodoForm } from '@/components/TodoForm/TodoForm';
import { FilterBar } from '@/components/FilterBar/FilterBar';
import { TodoList } from '@/components/TodoList/TodoList';
import styles from './App.module.css';

export default function App() {
  return (
    <ThemeProvider>
      <TodoProvider>
        <div className={styles.app}>
          <div className={styles.container}>
            <Header />
            <TodoForm />
            <SearchBar />
            <FilterBar />
            <TodoList />
          </div>
        </div>
      </TodoProvider>
    </ThemeProvider>
  );
}
