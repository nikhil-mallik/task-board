import { useState, useEffect } from 'react';
import initialTasks from '../data/tasks';
import { TASK_STATUS, LOCAL_STORAGE_KEYS } from '../constants/appConstants';

/**
 * Normalizes stored tasks so the UI always receives a consistent shape.
 * This keeps status values lowercase and preserves a clean assignee string.
 */
function normalizeTask(task) {
  return {
    ...task,
    status: (task.status || TASK_STATUS.TODO).toLowerCase(),
    assignedTo: typeof task.assignedTo === 'string' ? task.assignedTo.trim() : '',
    order: task.order ?? 0
  };
}

/**
 * Assigns order values to tasks that don't have them.
 * Groups tasks by status and assigns sequential order within each group.
 */
function migrateTaskOrder(tasks) {
  const counters = {};
  return tasks.map((task) => {
    if (task.order !== undefined && task.order !== null) return task;
    const status = task.status || TASK_STATUS.TODO;
    counters[status] = counters[status] || 0;
    const order = counters[status];
    counters[status] += 1;
    return { ...task, order };
  });
}

/**
 * Custom hook for managing the board's task state, persistence, and task actions.
 */
function useTasks() {
  // Initialize tasks from localStorage when available, otherwise seed them from the default data.
  const [tasks, setTasks] = useState(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEYS.TASKS);
      if (stored) {
        const parsed = JSON.parse(stored);
        const normalized = parsed.map(normalizeTask);
        const migrated = migrateTaskOrder(normalized);
        console.log('[useTasks] Fetched tasks:', migrated);
        return migrated;
      } else {
        // Normalize initial tasks before saving to localStorage
        const normalized = initialTasks.map(normalizeTask);
        const migrated = migrateTaskOrder(normalized);
        localStorage.setItem(LOCAL_STORAGE_KEYS.TASKS, JSON.stringify(migrated));
        console.log('[useTasks] Initialized and saved default tasks to localStorage:', migrated);
        return migrated;
      }
    } catch (e) {
      console.error('Error parsing/saving tasks from localStorage', e);
    }
    return initialTasks.map(normalizeTask);
  });

  // Keep the browser storage in sync whenever the task list changes.
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  }, [tasks]);

  // Create a new task and place it at the end of the To Do column by default.
  const addTask = (title, description, assignedTo = '') => {
    const maxOrder = tasks
      .filter((t) => t.status === TASK_STATUS.TODO)
      .reduce((max, t) => Math.max(max, t.order ?? 0), -1);

    const newTask = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      status: TASK_STATUS.TODO,
      assignedTo: assignedTo.trim(),
      order: maxOrder + 1
    };
    console.log('[useTasks] Inserting new task:', newTask);
    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  // Update an existing task while trimming text fields for consistent storage.
  const updateTask = (id, updatedFields) => {
    const trimmedFields = {};
    if (updatedFields.title !== undefined) trimmedFields.title = updatedFields.title.trim();
    if (updatedFields.description !== undefined) trimmedFields.description = updatedFields.description.trim();
    if (updatedFields.assignedTo !== undefined) trimmedFields.assignedTo = updatedFields.assignedTo.trim();

    console.log(`[useTasks] Updating task ID: ${id} with:`, { ...updatedFields, ...trimmedFields });
    setTasks((prevTasks) =>
      prevTasks.map((task) => (task.id === id ? { ...task, ...updatedFields, ...trimmedFields } : task))
    );
  };

  // Remove a task from the board by its unique id.
  const deleteTask = (id) => {
    console.log(`[useTasks] Deleting task ID: ${id}`);
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  // Move a task to a new status and place it at the end of that column.
  const moveTask = (id, nextStatus) => {
    console.log(`[useTasks] Moving task ID: ${id} to status: ${nextStatus}`);
    setTasks((prevTasks) => {
      const maxOrder = prevTasks
        .filter((t) => t.status === nextStatus)
        .reduce((max, t) => Math.max(max, t.order ?? 0), -1);

      return prevTasks.map((task) => (task.id === id ? { ...task, status: nextStatus, order: maxOrder + 1 } : task));
    });
  };

  // Replace the task list after drag-and-drop reordering.
  const reorderTasks = (reorderedTasks) => {
    console.log('[useTasks] Reordering tasks via drag-and-drop');
    setTasks(reorderedTasks);
  };

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
    reorderTasks
  };
}

export default useTasks;
