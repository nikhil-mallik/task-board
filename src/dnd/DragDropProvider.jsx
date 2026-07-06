// Drag-and-drop provider that manages task movement, reordering, and overlay behavior.
import { useState, useCallback } from 'react';
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  closestCorners
} from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { TASK_STATUS } from '../constants/appConstants';
import { getTasksByStatus, recalculateOrder, findTaskContainer } from './sortableUtils';
import TaskCard from '../components/TaskCard';

/**
 * Wraps the board columns with DndContext and manages all drag-and-drop logic.
 * Renders a DragOverlay for smooth visual feedback during drags.
 */
function DragDropProvider({ tasks, reorderTasks, onMoveTask, onDeleteTask, onEditTask, children }) {
  const [activeId, setActiveId] = useState(null);

  // Activation distance prevents accidental drags on click
  const pointerSensor = useSensor(PointerSensor, {
    activationConstraint: { distance: 8 }
  });
  const touchSensor = useSensor(TouchSensor, {
    activationConstraint: { delay: 200, tolerance: 5 }
  });
  const sensors = useSensors(pointerSensor, touchSensor);

  const handleDragStart = useCallback((event) => {
    setActiveId(event.active.id);
  }, []);

  const handleDragOver = useCallback(
    (event) => {
      const { active, over } = event;
      if (!over) return;

      const activeTaskId = active.id;
      const overId = over.id;

      // Determine source and destination containers
      const activeContainer = findTaskContainer(tasks, activeTaskId);

      // overId could be a task ID or a column status (droppable container)
      const isOverColumn = Object.values(TASK_STATUS).includes(overId);
      const overContainer = isOverColumn ? overId : findTaskContainer(tasks, overId);

      if (!activeContainer || !overContainer || activeContainer === overContainer) return;

      // Cross-column move: update the task's status and recalculate orders
      const sourceTasks = getTasksByStatus(tasks, activeContainer).filter((t) => t.id !== activeTaskId);
      const destTasks = getTasksByStatus(tasks, overContainer);
      const activeTask = tasks.find((t) => t.id === activeTaskId);

      // Find insertion index
      let insertIndex = destTasks.length;
      if (!isOverColumn) {
        const overIndex = destTasks.findIndex((t) => t.id === overId);
        if (overIndex !== -1) insertIndex = overIndex;
      }

      const updatedDest = [...destTasks];
      updatedDest.splice(insertIndex, 0, { ...activeTask, status: overContainer });

      // Rebuild tasks array with recalculated orders
      const otherTasks = tasks.filter((t) => t.status !== activeContainer && t.status !== overContainer);
      const reordered = [...otherTasks, ...recalculateOrder(sourceTasks), ...recalculateOrder(updatedDest)];

      reorderTasks(reordered);
    },
    [tasks, reorderTasks]
  );

  const handleDragEnd = useCallback(
    (event) => {
      const { active, over } = event;
      setActiveId(null);

      if (!over || active.id === over.id) return;

      const activeContainer = findTaskContainer(tasks, active.id);
      const isOverColumn = Object.values(TASK_STATUS).includes(over.id);
      const overContainer = isOverColumn ? over.id : findTaskContainer(tasks, over.id);

      if (!activeContainer || !overContainer) return;

      // Same-column reorder
      if (activeContainer === overContainer && !isOverColumn) {
        const columnTasks = getTasksByStatus(tasks, activeContainer);
        const oldIndex = columnTasks.findIndex((t) => t.id === active.id);
        const newIndex = columnTasks.findIndex((t) => t.id === over.id);

        if (oldIndex !== -1 && newIndex !== -1 && oldIndex !== newIndex) {
          const reordered = arrayMove(columnTasks, oldIndex, newIndex);
          const otherTasks = tasks.filter((t) => t.status !== activeContainer);
          reorderTasks([...otherTasks, ...recalculateOrder(reordered)]);
        }
      }
    },
    [tasks, reorderTasks]
  );

  const activeTask = activeId ? tasks.find((t) => t.id === activeId) : null;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      {children}
      <DragOverlay dropAnimation={{ duration: 200, easing: 'ease' }}>
        {activeTask ? (
          <div className="drag-overlay-card">
            <TaskCard
              id={activeTask.id}
              title={activeTask.title}
              description={activeTask.description}
              status={activeTask.status}
              assignedTo={activeTask.assignedTo}
              onMoveTask={onMoveTask}
              onDeleteTask={onDeleteTask}
              onEditTask={onEditTask}
            />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}

export default DragDropProvider;
