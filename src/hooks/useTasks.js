import { useState, useEffect } from 'react';
import initialTasks from '../data/tasks';
import { TASK_STATUS, LOCAL_STORAGE_KEYS } from '../constants/appConstants';

function useTasks() {
  const [tasks, setTasks] = useState(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEYS.TASKS);
      if (stored) {
        const parsed = JSON.parse(stored);
        const normalized = parsed.map((task) => ({
          ...task,
          status: (task.status || TASK_STATUS.TODO).toLowerCase()
        }));
        console.log('[useTasks] Fetched tasks:', normalized);
        return normalized;
      } else {
        localStorage.setItem(LOCAL_STORAGE_KEYS.TASKS, JSON.stringify(initialTasks));
        console.log('[useTasks] Initialized and saved default tasks to localStorage:', initialTasks);
        return initialTasks;
      }
    } catch (e) {
      console.error('Error parsing/saving tasks from localStorage', e);
    }
    return initialTasks;
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  }, [tasks]);

  // Add task - defaults status to "todo"
  const addTask = (title, description, assignedTo = '') => {
    const newTask = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      status: TASK_STATUS.TODO,
      assignedTo: assignedTo.trim()
    };
    console.log('[useTasks] Inserting new task:', newTask);
    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  // Update task attributes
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

  // Delete task by filtering out the matching id
  const deleteTask = (id) => {
    console.log(`[useTasks] Deleting task ID: ${id}`);
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  // Move task status
  const moveTask = (id, nextStatus) => {
    console.log(`[useTasks] Moving task ID: ${id} to status: ${nextStatus}`);
    setTasks((prevTasks) => prevTasks.map((task) => (task.id === id ? { ...task, status: nextStatus } : task)));
  };

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    moveTask
  };
}

export default useTasks;
