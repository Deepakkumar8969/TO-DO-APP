import React, { useState } from 'react';

function TaskForm({ onSave, onCancel }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('Medium');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) return alert('Task title is required');

    const task = {
      id: Date.now(),
      title,
      description,
      dueDate,
      priority,
      completed: false,
    };

    onSave(task);
  };

  return (
    <div className="popup">
      <div className="popup-inner">
        <h2>Add Task</h2>
        <form onSubmit={handleSubmit}>
          <input placeholder="Task Title *" value={title} onChange={e => setTitle(e.target.value)} />
          <textarea placeholder="Description (optional)" value={description} onChange={e => setDescription(e.target.value)} />
          <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} />
          <select value={priority} onChange={e => setPriority(e.target.value)}>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
          <div className="form-actions">
            <button type="submit">Save</button>
            <button type="button" className="cancel-btn" onClick={onCancel}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskForm;
