import Column from './Column';
import tasksData from '../data/tasks';
import { TaskStatus } from '../constants/taskStatus';

function Board() {
  // Filter/group tasks based on their status
  const todoTasks = tasksData.filter(task => task.status === TaskStatus.TODO);
  const progressTasks = tasksData.filter(task => task.status === TaskStatus.PROGRESS);
  const doneTasks = tasksData.filter(task => task.status === TaskStatus.DONE);

  return (
    <main className="board-container">
      <div className="board-grid">
        <Column title="To Do" tasks={todoTasks} />
        <Column title="In Progress" tasks={progressTasks} />
        <Column title="Done" tasks={doneTasks} />
      </div>
    </main>
  );
}

export default Board;
