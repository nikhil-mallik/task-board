/* eslint-disable react-refresh/only-export-components */
// Board container that renders the task form and the three kanban columns.
import Column from './Column';
import TaskForm from './TaskForm';
import FilterPanel from './FilterPanel';
import DragDropProvider from '../dnd/DragDropProvider.jsx';
import withLogger from '../hoc/withLogger.jsx';
import { TASK_STATUS, COLUMN_TITLES, ERROR_MESSAGES } from '../constants/appConstants';
import { getTasksByStatus } from '../dnd/sortableUtils';

function Board({
  tasks,
  onAddTask,
  onMoveTask,
  onDeleteTask,
  onUpdateTask,
  reorderTasks,
  editingTask,
  setEditingTask,
  userError,
  filterUser,
  onFilterChange
}) {
  // Filter tasks by selected user if a filter is active
  const filteredTasks = filterUser ? tasks.filter((task) => task.assignedTo === filterUser) : tasks;

  // Sort tasks by order within each column
  const todoTasks = getTasksByStatus(filteredTasks, TASK_STATUS.TODO);
  const progressTasks = getTasksByStatus(filteredTasks, TASK_STATUS.PROGRESS);
  const doneTasks = getTasksByStatus(filteredTasks, TASK_STATUS.DONE);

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

      {/* Filter Panel (Left) and Task Creation / Edit Form (Right) */}
      <div className="board-controls">
        <FilterPanel selectedUser={filterUser} onFilterChange={onFilterChange} />
        <TaskForm
          key={editingTask ? editingTask.id : 'new'}
          onAddTask={onAddTask}
          editingTask={editingTask}
          onUpdateTask={onUpdateTask}
          onCancel={() => setEditingTask(null)}
        />
      </div>

      {/* Columns Grid wrapped with DnD Provider */}
      <DragDropProvider
        tasks={filteredTasks}
        reorderTasks={reorderTasks}
        onMoveTask={onMoveTask}
        onDeleteTask={onDeleteTask}
        onEditTask={setEditingTask}
      >
        <div className="board-grid">
          <Column
            title={COLUMN_TITLES.TODO}
            status={TASK_STATUS.TODO}
            tasks={todoTasks}
            onMoveTask={onMoveTask}
            onDeleteTask={onDeleteTask}
            onEditTask={setEditingTask}
          />
          <Column
            title={COLUMN_TITLES.PROGRESS}
            status={TASK_STATUS.PROGRESS}
            tasks={progressTasks}
            onMoveTask={onMoveTask}
            onDeleteTask={onDeleteTask}
            onEditTask={setEditingTask}
          />
          <Column
            title={COLUMN_TITLES.DONE}
            status={TASK_STATUS.DONE}
            tasks={doneTasks}
            onMoveTask={onMoveTask}
            onDeleteTask={onDeleteTask}
          />
        </div>
      </DragDropProvider>
    </main>
  );
}

export default withLogger(Board);
