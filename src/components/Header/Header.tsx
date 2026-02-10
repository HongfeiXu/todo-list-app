import { useTodos } from '@/hooks/useTodos';
import { ThemeToggle } from '@/components/ThemeToggle/ThemeToggle';
import styles from './Header.module.css';

export function Header() {
  const { stats } = useTodos();

  return (
    <header className={styles.header}>
      <div className={styles.titleRow}>
        <h1 className={styles.title}>Todo List</h1>
        <ThemeToggle />
      </div>
      <div className={styles.stats}>
        <span className={styles.statItem}>
          共 <strong>{stats.total}</strong> 项
        </span>
        <span className={styles.divider}>·</span>
        <span className={styles.statItem}>
          已完成 <strong>{stats.completed}</strong>
        </span>
        <span className={styles.divider}>·</span>
        <span className={styles.statItem}>
          进行中 <strong>{stats.active}</strong>
        </span>
      </div>
      {stats.total > 0 && (
        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{ width: `${stats.total === 0 ? 0 : (stats.completed / stats.total) * 100}%` }}
          />
        </div>
      )}
    </header>
  );
}
