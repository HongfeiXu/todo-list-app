import { useState, useRef } from 'react';
import { useTodos } from '@/hooks/useTodos';
import styles from './SearchBar.module.css';

export function SearchBar() {
  const { dispatch } = useTodos();
  const [localQuery, setLocalQuery] = useState('');
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    setLocalQuery(value);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      dispatch({ type: 'SET_SEARCH', payload: { query: value } });
    }, 300);
  }

  function handleClear() {
    setLocalQuery('');
    clearTimeout(timerRef.current);
    dispatch({ type: 'SET_SEARCH', payload: { query: '' } });
  }

  return (
    <div className={styles.searchBar}>
      <span className={styles.icon}>🔍</span>
      <input
        className={styles.input}
        type="text"
        placeholder="搜索任务..."
        value={localQuery}
        onChange={handleChange}
      />
      {localQuery && (
        <button className={styles.clearBtn} onClick={handleClear} aria-label="清除搜索">
          ✕
        </button>
      )}
    </div>
  );
}
