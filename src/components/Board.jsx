/* eslint-disable react-refresh/only-export-components */
import Column from './Column';
import TaskForm from './TaskForm';
import withLogger from '../hoc/withLogger.jsx';
import { TASK_STATUS, COLUMN_TITLES, ERROR_MESSAGES } from '../constants/appConstants';

function Board({ tasks, onAddTask, onMoveTask, onDeleteTask, onUpdateTask, editingTask, setEditingTask, userError }) {
  // Filter/group tasks dynamically based on status props
  const todoTasks = tasks.filter((task) => task.status === TASK_STATUS.TODO);
  const progressTasks = tasks.filter((task) => task.status === TASK_STATUS.PROGRESS);
  const doneTasks = tasks.filter((task) => task.status === TASK_STATUS.DONE);

  return (
    <main className="board-container">
      {/* Dynamic API User Loading Failure Banner */}
      {userError && (
        <div className="user-error-banner" role="alert">
          <svg className="error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
          <span>{ERROR_MESSAGES.REGISTRY_CONNECT_ERROR}</span>
        </div>
      )}

      {/* Task Creation / Edit Form */}
      <TaskForm
        key={editingTask ? editingTask.id : 'new'}
        onAddTask={onAddTask}
        editingTask={editingTask}
        onUpdateTask={onUpdateTask}
        onCancel={() => setEditingTask(null)}
      />

      {/* Columns Grid */}
      <div className="board-grid">
        <Column
          title={COLUMN_TITLES.TODO}
          tasks={todoTasks}
          onMoveTask={onMoveTask}
          onDeleteTask={onDeleteTask}
          onEditTask={setEditingTask}
        />
        <Column
          title={COLUMN_TITLES.PROGRESS}
          tasks={progressTasks}
          onMoveTask={onMoveTask}
          onDeleteTask={onDeleteTask}
          onEditTask={setEditingTask}
        />
        <Column title={COLUMN_TITLES.DONE} tasks={doneTasks} onMoveTask={onMoveTask} onDeleteTask={onDeleteTask} />
      </div>
    </main>
  );
}

export default withLogger(Board);
