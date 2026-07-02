import TaskCard from './TaskCard';
import { COLUMN_TITLES, EMPTY_COLUMN_MESSAGES } from '../constants/appConstants';

function Column({ title, tasks, onMoveTask, onDeleteTask, onEditTask }) {
  const getEmptyMessage = () => {
    if (title === COLUMN_TITLES.TODO) return EMPTY_COLUMN_MESSAGES.TODO;
    if (title === COLUMN_TITLES.PROGRESS) return EMPTY_COLUMN_MESSAGES.PROGRESS;
    if (title === COLUMN_TITLES.DONE) return EMPTY_COLUMN_MESSAGES.DONE;
    return EMPTY_COLUMN_MESSAGES.DEFAULT;
  };

  return (
    <section className="board-column">
      <div className="column-header">
        <h2 className="column-title">{title}</h2>
        <span className="task-count">{tasks.length}</span>
      </div>
      <div className="column-tasks">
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
    </section>
  );
}

export default Column;
