import { useState, useEffect, useContext } from 'react';
import Header from './components/Header';
import Board from './components/Board';
import LoadingSpinner from './components/LoadingSpinner';
import useTasks from './hooks/useTasks';
import { UserContext } from './context/UserContext';
import { LOCAL_STORAGE_KEYS, THEME_LABELS } from './constants/appConstants';
import './styles/global.css';

function App() {
  // Retrieve initial theme from localStorage or system settings
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem(LOCAL_STORAGE_KEYS.THEME);
    if (savedTheme === THEME_LABELS.LIGHT || savedTheme === THEME_LABELS.DARK) {
      return savedTheme;
    }
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return systemPrefersDark ? THEME_LABELS.DARK : THEME_LABELS.LIGHT;
  });

  // Apply the theme to the <html> tag and save preference
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(LOCAL_STORAGE_KEYS.THEME, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === THEME_LABELS.DARK ? THEME_LABELS.LIGHT : THEME_LABELS.DARK));
  };

  // Instantiate the custom tasks hook
  const { tasks, addTask, moveTask, deleteTask, updateTask } = useTasks();

  // Track the task currently being edited in the form
  const [editingTask, setEditingTask] = useState(null);

  // Consume users loading state from global context
  const { loading, error } = useContext(UserContext);

  return (
    <>
      {loading && <LoadingSpinner />}
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <Board
        tasks={tasks}
        onAddTask={addTask}
        onMoveTask={moveTask}
        onDeleteTask={deleteTask}
        onUpdateTask={updateTask}
        editingTask={editingTask}
        setEditingTask={setEditingTask}
        userError={error}
      />
    </>
  );
}

export default App;
