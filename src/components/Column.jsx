// Column component that represents one kanban status and hosts sortable task cards.
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import TaskCard from './TaskCard';
import { COLUMN_TITLES, EMPTY_COLUMN_MESSAGES } from '../constants/appConstants';

function Column({ title, status, tasks, onMoveTask, onDeleteTask, onEditTask }) {
  const getEmptyMessage = () => {
    if (title === COLUMN_TITLES.TODO) return EMPTY_COLUMN_MESSAGES.TODO;
    if (title === COLUMN_TITLES.PROGRESS) return EMPTY_COLUMN_MESSAGES.PROGRESS;
    if (title === COLUMN_TITLES.DONE) return EMPTY_COLUMN_MESSAGES.DONE;
    return EMPTY_COLUMN_MESSAGES.DEFAULT;
  };

  // Make the column a droppable target (using status as the droppable ID)
  const { setNodeRef, isOver } = useDroppable({ id: status });

  // Task IDs for SortableContext
  const taskIds = tasks.map((task) => task.id);

  return (
    <section className={`board-column${isOver ? ' column-drag-over' : ''}`}>
      <div className="column-header">
        <h2 className="column-title">{title}</h2>
        <span className="task-count">{tasks.length}</span>
      </div>
      <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
        <div className="column-tasks" ref={setNodeRef}>
          {tasks.length > 0 ? (
            tasks.map((task) => (
              <TaskCard
                key={task.id}
                id={task.id}
                title={task.title}
                description={task.description}
                status={task.status}
                assignedTo={task.assignedTo}
                onMoveTask={onMoveTask}
                onDeleteTask={onDeleteTask}
                onEditTask={onEditTask}
              />
            ))
          ) : (
            <div className="empty-column-msg">{getEmptyMessage()}</div>
          )}
        </div>
      </SortableContext>
    </section>
  );
}

export default Column;
