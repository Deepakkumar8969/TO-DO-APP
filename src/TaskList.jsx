import React from 'react';
import TaskItem from './TaskItem';

function TaskList({ title, tasks, onDelete, onToggleComplete }) {
  if (!tasks.length) return null;

  return (
    <div className="task-list">
      <h2>{title}</h2>
      {tasks.map(task => (
        <TaskItem key={task.id} task={task} onDelete={onDelete} onToggleComplete={onToggleComplete} />
      ))}
    </div>
  );
}

export default TaskList;
