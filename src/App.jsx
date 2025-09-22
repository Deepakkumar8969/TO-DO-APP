import React, { useState } from 'react';
import TaskList from './TaskList';
import TaskForm from './TaskForm';
import './styles.css';
import { categorizeTasks } from './utils';

function App() {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const addTask = (task) => {
    setTasks([...tasks, task]);
    setShowForm(false);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const categorized = categorizeTasks(tasks);

  return (
    <div className="app-container">
      <h1>To-Do List</h1>
      <button onClick={() => setShowForm(true)} className="add-task-btn">Add Task</button>
      {showForm && <TaskForm onSave={addTask} onCancel={() => setShowForm(false)} />}

      {['Today', 'Upcoming', 'Overdue', 'Completed'].map(category => (
        <TaskList
          key={category}
          title={category}
          tasks={categorized[category]}
          onDelete={deleteTask}
          onToggleComplete={toggleComplete}
        />
      ))}
    </div>
  );
}

export default App;
