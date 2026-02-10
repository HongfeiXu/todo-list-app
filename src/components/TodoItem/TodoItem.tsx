import { useState, useRef, useEffect } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useTodos } from '@/hooks/useTodos';
import { formatDate, isOverdue } from '@/utils/helpers';
import type { Todo } from '@/types/todo';
import styles from './TodoItem.module.css';

interface TodoItemProps {
  todo: Todo;
}

export function TodoItem({ todo }: TodoItemProps) {
  const { dispatch } = useTodos();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const editRef = useRef<HTMLInputElement>(null);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: todo.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : undefined,
  };

  useEffect(() => {
    if (isEditing && editRef.current) {
      editRef.current.focus();
      editRef.current.select();
    }
  }, [isEditing]);

  function startEdit() {
    setEditText(todo.text);
    setIsEditing(true);
  }

  function saveEdit() {
    const trimmed = editText.trim();
    if (trimmed && trimmed !== todo.text) {
      dispatch({ type: 'EDIT_TODO', payload: { id: todo.id, text: trimmed } });
    }
    setIsEditing(false);
  }

  function cancelEdit() {
    setEditText(todo.text);
    setIsEditing(false);
  }

  function handleEditKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') saveEdit();
    if (e.key === 'Escape') cancelEdit();
  }

  const overdue = !todo.completed && isOverdue(todo.dueDate);

  const priorityLabels = { high: '高', medium: '中', low: '低' };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`${styles.todoItem} ${todo.completed ? styles.completed : ''}`}
    >
      <button className={styles.dragHandle} {...attributes} {...listeners} aria-label="拖拽排序">
        ⠿
      </button>

      <label className={styles.checkboxLabel}>
        <input
          type="checkbox"
          className={styles.checkbox}
          checked={todo.completed}
          onChange={() => dispatch({ type: 'TOGGLE_TODO', payload: { id: todo.id } })}
        />
        <span className={styles.checkmark} />
      </label>

      <div className={styles.content}>
        {isEditing ? (
          <input
            ref={editRef}
            className={styles.editInput}
            value={editText}
            onChange={e => setEditText(e.target.value)}
            onBlur={saveEdit}
            onKeyDown={handleEditKeyDown}
          />
        ) : (
          <span className={styles.text} onDoubleClick={startEdit}>
            {todo.text}
          </span>
        )}

        <div className={styles.meta}>
          <span className={`${styles.priorityBadge} ${styles[todo.priority]}`}>
            {priorityLabels[todo.priority]}
          </span>
          {todo.dueDate && (
            <span className={`${styles.dueDate} ${overdue ? styles.overdue : ''}`}>
              {overdue && '⚠ '}{formatDate(todo.dueDate)}
            </span>
          )}
        </div>
      </div>

      <div className={styles.actions}>
        {!isEditing && (
          <button className={styles.actionBtn} onClick={startEdit} aria-label="编辑" title="编辑">
            ✏️
          </button>
        )}
        <button
          className={`${styles.actionBtn} ${styles.deleteBtn}`}
          onClick={() => dispatch({ type: 'DELETE_TODO', payload: { id: todo.id } })}
          aria-label="删除"
          title="删除"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}
