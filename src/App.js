import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TaskForm from './components/Taskform';
import TaskList from './components/TaskList';
import './App.css';

const API_URL = 'http://localhost:5000/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await axios.get(API_URL);
      setTasks(response.data);
      setLoading(false);
      setError(null);
    } catch (error) {
      console.error('Error fetching tasks:', error);
      setError('Could not connect to server. Make sure backend is running on port 5000');
      setLoading(false);
    }
  };

  const addTask = async (taskData) => {
    try {
      const response = await axios.post(API_URL, taskData);
      setTasks([response.data, ...tasks]);
    } catch (error) {
      console.error('Error adding task:', error);
      alert('Failed to add task. Please try again.');
    }
  };

  const updateTask = async (id, updates) => {
    try {
      const response = await axios.patch(`${API_URL}/${id}`, updates);
      setTasks(tasks.map(task => task._id === id ? response.data : task));
    } catch (error) {
      console.error('Error updating task:', error);
      alert('Failed to update task. Please try again.');
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTasks(tasks.filter(task => task._id !== id));
    } catch (error) {
      console.error('Error deleting task:', error);
      alert('Failed to delete task. Please try again.');
    }
  };

  const toggleComplete = async (id, completed) => {
    await updateTask(id, { completed: !completed });
  };

  const addPomodoroSession = async (id, duration) => {
    await updateTask(id, {
      pomodoroSession: {
        duration,
        completedAt: new Date()
      }
    });
  };

  if (loading) {
    return (
      <div className="App">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading tasks...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="App">
        <div className="error">
          <h2>⚠️ Connection Error</h2>
          <p>{error}</p>
          <button onClick={fetchTasks} className="retry-btn">
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <header className="app-header">
        <h1>🍅 Task & Pomodoro Manager</h1>
        <p className="tagline">Stay focused, get things done!</p>
      </header>
      <div className="container">
        <TaskForm onAddTask={addTask} />
        <TaskList
          tasks={tasks}
          onToggleComplete={toggleComplete}
          onDeleteTask={deleteTask}
          onUpdateTask={updateTask}
          onAddPomodoroSession={addPomodoroSession}
        />
      </div>
    </div>
  );
}

export default App;