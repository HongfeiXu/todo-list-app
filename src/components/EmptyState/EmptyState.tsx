import { useTodos } from '@/hooks/useTodos';
import styles from './EmptyState.module.css';

export function EmptyState() {
  const { state } = useTodos();

  const hasSearch = state.searchQuery.trim() !== '';
  const hasFilter = state.filter !== 'all';

  let message: string;
  let sub: string;

  if (state.todos.length === 0) {
    message = '暂无任务';
    sub = '点击上方「添加」开始创建你的第一个任务';
  } else if (hasSearch) {
    message = '未找到匹配的任务';
    sub = '试试其他搜索关键词';
  } else if (hasFilter) {
    message = state.filter === 'active' ? '没有进行中的任务' : '没有已完成的任务';
    sub = '切换筛选条件查看其他任务';
  } else {
    message = '暂无任务';
    sub = '';
  }

  return (
    <div className={styles.empty}>
      <div className={styles.icon}>📝</div>
      <p className={styles.message}>{message}</p>
      {sub && <p className={styles.sub}>{sub}</p>}
    </div>
  );
}
