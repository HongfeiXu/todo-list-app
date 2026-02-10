import { useState } from 'react';
import { useTodos } from '@/hooks/useTodos';
import type { Priority } from '@/types/todo';
import styles from './TodoForm.module.css';

export function TodoForm() {
  const { dispatch } = useTodos();
  const [text, setText] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [showOptions, setShowOptions] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    dispatch({
      type: 'ADD_TODO',
      payload: {
        text: trimmed,
        priority,
        dueDate: dueDate || null,
      },
    });

    setText('');
    setDueDate('');
    setPriority('medium');
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.mainRow}>
        <input
          className={styles.textInput}
          type="text"
          placeholder="添加新任务..."
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <button className={styles.addBtn} type="submit" disabled={!text.trim()}>
          添加
        </button>
      </div>
      <div className={styles.optionsRow}>
        <button
          type="button"
          className={styles.optionsToggle}
          onClick={() => setShowOptions(!showOptions)}
        >
          {showOptions ? '收起选项 ▲' : '更多选项 ▼'}
        </button>
      </div>
      {showOptions && (
        <div className={styles.extraOptions}>
          <div className={styles.optionGroup}>
            <label className={styles.label}>到期日期</label>
            <input
              className={styles.dateInput}
              type="date"
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
            />
          </div>
          <div className={styles.optionGroup}>
            <label className={styles.label}>优先级</label>
            <select
              className={styles.select}
              value={priority}
              onChange={e => setPriority(e.target.value as Priority)}
            >
              <option value="high">高</option>
              <option value="medium">中</option>
              <option value="low">低</option>
            </select>
          </div>
        </div>
      )}
    </form>
  );
}
