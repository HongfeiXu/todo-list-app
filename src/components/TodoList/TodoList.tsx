import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
  sortableKeyboardCoordinates,
} from '@dnd-kit/sortable';
import { useTodos } from '@/hooks/useTodos';
import { TodoItem } from '@/components/TodoItem/TodoItem';
import { EmptyState } from '@/components/EmptyState/EmptyState';
import styles from './TodoList.module.css';

export function TodoList() {
  const { filteredTodos, dispatch } = useTodos();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      dispatch({
        type: 'REORDER_TODOS',
        payload: { activeId: String(active.id), overId: String(over.id) },
      });
    }
  }

  if (filteredTodos.length === 0) {
    return <EmptyState />;
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={filteredTodos.map(t => t.id)} strategy={verticalListSortingStrategy}>
        <div className={styles.list}>
          {filteredTodos.map(todo => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
