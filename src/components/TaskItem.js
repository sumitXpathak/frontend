import React, { useState } from 'react';
import PomodoroTimer from './PomodoroTimer';

function TaskItem({ task, onToggleComplete, onDeleteTask, onUpdateTask, onAddPomodoroSession }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description);

  const handleSave = () => {
    if (!editTitle.trim()) {
      alert('Task title cannot be empty!');
      return;
    }
    onUpdateTask(task._id, { title: editTitle, description: editDescription });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(task.title);
    setEditDescription(task.description);
    setIsEditing(false);
  };

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-header">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleComplete(task._id, task.completed)}
          className="task-checkbox"
        />
        
        {isEditing ? (
          <div className="edit-form">
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              placeholder="Task title..."
              autoFocus
            />
            <textarea
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              placeholder="Description..."
              rows="2"
            />
            <div className="edit-buttons">
              <button onClick={handleSave} className="save-btn">
                ✓ Save
              </button>
              <button onClick={handleCancel} className="cancel-btn">
                ✕ Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="task-content">
            <h3>{task.title}</h3>
            {task.description && <p className="task-description">{task.description}</p>}
            {task.totalTimeSpent > 0 && (
              <div className="time-spent">
                ⏱️ Total time: {formatTime(task.totalTimeSpent)}
                {task.pomodoroSessions && task.pomodoroSessions.length > 0 && (
                  <span className="session-count">
                    {' '}({task.pomodoroSessions.length} session{task.pomodoroSessions.length !== 1 ? 's' : ''})
                  </span>
                )}
              </div>
            )}
          </div>
        )}
      </div>
      
      {!isEditing && (
        <>
          <PomodoroTimer
            taskId={task._id}
            onSessionComplete={onAddPomodoroSession}
          />
          <div className="task-actions">
            <button onClick={() => setIsEditing(true)} className="edit-btn">
              ✏️ Edit
            </button>
            <button onClick={() => {
              if (window.confirm('Are you sure you want to delete this task?')) {
                onDeleteTask(task._id);
              }
            }} className="delete-btn">
              🗑️ Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default TaskItem;