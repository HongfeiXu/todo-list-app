import { useTodos } from '@/hooks/useTodos';
import type { FilterStatus } from '@/types/todo';
import styles from './FilterBar.module.css';

const filters: { value: FilterStatus; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'active', label: '进行中' },
  { value: 'completed', label: '已完成' },
];

export function FilterBar() {
  const { state, dispatch } = useTodos();

  return (
    <div className={styles.filterBar}>
      {filters.map(f => (
        <button
          key={f.value}
          className={`${styles.filterBtn} ${state.filter === f.value ? styles.active : ''}`}
          onClick={() => dispatch({ type: 'SET_FILTER', payload: { filter: f.value } })}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
