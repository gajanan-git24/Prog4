import React, { useState } from 'react';

export default function TodoFunction() {
  // Initialize with the tasks shown in the reference image
  const [tasks, setTasks] = useState([
    { id: 1, text: 'React', completed: false },
    { id: 2, text: 'MI', completed: false }
  ]);
  const [inputText, setInputText] = useState('');

  // Handle adding a new task
  const addTask = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    
    const newTask = {
      id: Date.now(),
      text: inputText.trim(),
      completed: false
    };
    
    setTasks([...tasks, newTask]);
    setInputText('');
  };

  // Handle deleting a task
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Handle toggling completion status of a task
  const toggleComplete = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  return (
    <div className="todo-container">
      <div className="todo-card">
        <h1 className="todo-title">To-Do List</h1>
        
        <form onSubmit={addTask} className="todo-form">
          <input
            type="text"
            className="todo-input"
            placeholder="Enter a task..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
          <button type="submit" className="todo-add-btn">Add</button>
        </form>

        <div className="todo-list">
          {tasks.map(task => (
            <div key={task.id} className="todo-item">
              <span 
                className={`todo-text ${task.completed ? 'completed' : 'pending'}`}
                onClick={() => toggleComplete(task.id)}
                title="Click to toggle status (Completed / Pending)"
              >
                <span className="task-content">{task.text}</span>
                <span className={`status-tag ${task.completed ? 'tag-completed' : 'tag-pending'}`}>
                  {task.completed ? 'Completed' : 'Pending'}
                </span>
              </span>
              <button 
                type="button"
                className="todo-delete-btn"
                onClick={() => deleteTask(task.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
