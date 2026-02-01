import React from 'react';
import TaskItem from './TaskItem';

function TaskList({ tasks, onToggleComplete, onDeleteTask, onUpdateTask, onAddPomodoroSession }) {
  // Separate completed and pending tasks
  const pendingTasks = tasks.filter(task => !task.completed);
  const completedTasks = tasks.filter(task => task.completed);

  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📝</div>
        <h3>No tasks yet!</h3>
        <p>Add your first task to get started with productivity.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {pendingTasks.length > 0 && (
        <div className="task-section">
          <h2 className="section-title">
            📋 Active Tasks ({pendingTasks.length})
          </h2>
          {pendingTasks.map(task => (
            <TaskItem
              key={task._id}
              task={task}
              onToggleComplete={onToggleComplete}
              onDeleteTask={onDeleteTask}
              onUpdateTask={onUpdateTask}
              onAddPomodoroSession={onAddPomodoroSession}
            />
          ))}
        </div>
      )}

      {completedTasks.length > 0 && (
        <div className="task-section">
          <h2 className="section-title">
            ✅ Completed Tasks ({completedTasks.length})
          </h2>
          {completedTasks.map(task => (
            <TaskItem
              key={task._id}
              task={task}
              onToggleComplete={onToggleComplete}
              onDeleteTask={onDeleteTask}
              onUpdateTask={onUpdateTask}
              onAddPomodoroSession={onAddPomodoroSession}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default TaskList;