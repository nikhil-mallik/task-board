import { TASK_STATUS, COLUMN_TITLES, BUTTON_LABELS, CARD_LABELS } from '../constants/appConstants';

function TaskCard({ id, title, description, status, assignedTo, onMoveTask, onDeleteTask, onEditTask }) {
  const statusLower = (status || TASK_STATUS.TODO).toLowerCase();

  const statusDisplay = {
    [TASK_STATUS.TODO]: COLUMN_TITLES.TODO,
    [TASK_STATUS.PROGRESS]: COLUMN_TITLES.PROGRESS,
    [TASK_STATUS.DONE]: COLUMN_TITLES.DONE
  };

  const handleCardClick = () => {
    if (statusLower === TASK_STATUS.DONE) return;
    if (onEditTask) {
      onEditTask({ id, title, description, status, assignedTo });
    }
  };

  return (
    <article
      className="task-card"
      onClick={handleCardClick}
      style={{ cursor: onEditTask && statusLower !== TASK_STATUS.DONE ? 'pointer' : 'default' }}
    >
      <h3 className="task-title">{title}</h3>
      <p className="task-description">{description}</p>

      {/* Dynamic Assignee display */}
      {assignedTo && (
        <div className="task-assignee">
          <span className="assignee-label">{CARD_LABELS.ASSIGNED_PREFIX}</span>
          <span className="assignee-value">{assignedTo}</span>
        </div>
      )}

      <div className="task-footer">
        <span className={`status-badge status-${statusLower}`}>{statusDisplay[statusLower] || statusLower}</span>

        <div className="card-actions">
          {statusLower === TASK_STATUS.TODO && (
            <button
              type="button"
              className="btn-action btn-progress"
              onClick={(e) => {
                e.stopPropagation(); // Prevent opening the edit form on action click
                onMoveTask(id, TASK_STATUS.PROGRESS);
              }}
              aria-label={BUTTON_LABELS.MOVE_TO_PROGRESS}
            >
              {BUTTON_LABELS.MOVE_TO_PROGRESS}
            </button>
          )}

          {statusLower === TASK_STATUS.PROGRESS && (
            <button
              type="button"
              className="btn-action btn-done"
              onClick={(e) => {
                e.stopPropagation(); // Prevent opening the edit form on action click
                onMoveTask(id, TASK_STATUS.DONE);
              }}
              aria-label={BUTTON_LABELS.MARK_AS_DONE}
            >
              {BUTTON_LABELS.MARK_AS_DONE}
            </button>
          )}

          <button
            type="button"
            className="btn-action btn-delete"
            onClick={(e) => {
              e.stopPropagation(); // Prevent opening the edit form on action click
              onDeleteTask(id);
            }}
            aria-label={BUTTON_LABELS.DELETE}
          >
            {BUTTON_LABELS.DELETE}
          </button>
        </div>
      </div>
    </article>
  );
}

export default TaskCard;
