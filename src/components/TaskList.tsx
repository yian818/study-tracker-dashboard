import React, { useState, useCallback } from 'react';
import { TaskListProps, Task } from '../types';

const TaskList: React.FC<TaskListProps> = ({ tasks: initialTasks, isLoading = false }) => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const toggleTask = useCallback((id: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }, []);

  if (isLoading) {
    return (
      <div className="card">
        <div className="skeleton-title" />
        <div className="skeleton-progress-header">
          <div className="skeleton-text" />
          <div className="skeleton-text-small" />
        </div>
        <div className="skeleton-progress-bar" />
        {[1, 2, 3].map((i) => (
          <div key={i} className="skeleton-task-item">
            <div className="skeleton-checkbox" />
            <div className="skeleton-task-content">
              <div className="skeleton-text" />
              <div className="skeleton-text-small" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!tasks || tasks.length === 0) {
    return (
      <div className="card">
        <h2>任务清单</h2>
        <div className="empty-state">
          暂无任务数据
        </div>
      </div>
    );
  }

  const completedTasks = tasks.filter((task) => task.completed).length;
  const totalTasks = tasks.length;
  const completionRate = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <div className="card">
      <h2>任务清单</h2>
      <div className="task-progress-header">
        <span className="task-progress-label">完成率</span>
        <span className="task-progress-value">{Math.round(completionRate)}%</span>
      </div>
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${Math.min(Math.max(completionRate, 0), 100)}%` }}
        />
      </div>
      <ul className="task-list">
        {tasks.map((task) => (
          <li
            key={task.id}
            className={`task-item ${task.completed ? 'task-completed' : ''}`}
          >
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
              className="task-checkbox"
              aria-label={task.completed ? '标记为未完成' : '标记为已完成'}
            />
            <div className="task-content">
              <div className="task-title">{task.title}</div>
              <div className="task-due-date">
                截止日期: {task.dueDate}
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="task-footer">
        <span className="task-stats">
          已完成: {completedTasks} / {totalTasks}
        </span>
      </div>
    </div>
  );
};

export default TaskList;
