import { TASK_STATUS, COLUMN_TITLES } from '../constants/appConstants';

/**
 * Maps a column display title to its corresponding TASK_STATUS key.
 */
export function getColumnStatus(columnTitle) {
  switch (columnTitle) {
    case COLUMN_TITLES.TODO:
      return TASK_STATUS.TODO;
    case COLUMN_TITLES.PROGRESS:
      return TASK_STATUS.PROGRESS;
    case COLUMN_TITLES.DONE:
      return TASK_STATUS.DONE;
    default:
      return columnTitle;
  }
}

/**
 * Filters tasks by status and sorts them by order.
 */
export function getTasksByStatus(tasks, status) {
  return tasks.filter((t) => t.status === status).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

/**
 * Re-indexes the order property for an array of tasks (0, 1, 2, ...).
 */
export function recalculateOrder(tasks) {
  return tasks.map((task, index) => ({ ...task, order: index }));
}

/**
 * Finds which status column a task belongs to by its ID.
 */
export function findTaskContainer(tasks, taskId) {
  const task = tasks.find((t) => t.id === taskId);
  return task ? task.status : null;
}
