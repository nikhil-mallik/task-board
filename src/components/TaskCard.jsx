import { TaskStatus } from '../constants/taskStatus';

function TaskCard({ title, description, status }) {
  // Translate status to a friendly display name
  const statusDisplay = {
    [TaskStatus.TODO]: 'To Do',
    [TaskStatus.PROGRESS]: 'In Progress',
    [TaskStatus.DONE]: 'Done'
  };

  return (
    <article className="task-card">
      <h3 className="task-title">{title}</h3>
      <p className="task-description">{description}</p>
      <div className="task-footer">
        <span className={`status-badge status-${status}`}>
          {statusDisplay[status] || status}
        </span>
      </div>
    </article>
  );
}

export default TaskCard;
