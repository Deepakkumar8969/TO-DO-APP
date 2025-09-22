import React from 'react';

function TaskItem({ task, onDelete, onToggleComplete }) {
  const priorityColor = {
    High: 'red',
    Medium: 'goldenrod',
    Low: 'green',
  }[task.priority];

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <input type="checkbox" checked={task.completed} onChange={() => onToggleComplete(task.id)} />
      <div className="task-details">
        <div>
          <strong>{task.title}</strong>
          <p>{task.description}</p>
        </div>
        <div className="task-meta">
          {task.dueDate && <span>📅 {task.dueDate}</span>}
          <span className="priority-dot" style={{ backgroundColor: priorityColor }}></span>
        </div>
      </div>
      <button className="delete-btn" onClick={() => onDelete(task.id)}>🗑</button>
    </div>
  );
}

export default TaskItem;
