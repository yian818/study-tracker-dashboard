import React, { useState } from 'react';
import { Task } from '../data/mockData';

interface TaskListProps {
  tasks: Task[];
}

const TaskList: React.FC<TaskListProps> = ({ tasks }) => {
  const [taskList, setTaskList] = useState<Task[]>(tasks);

  const toggleTask = (id: string) => {
    setTaskList(taskList.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const completedTasks = taskList.filter(task => task.completed).length;
  const totalTasks = taskList.length;
  const completionRate = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <div className="card">
      <h2>任务清单</h2>
      <div className="progress-text" style={{ marginBottom: '1rem' }}>
        <span>完成率</span>
        <span>{Math.round(completionRate)}%</span>
      </div>
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${completionRate}%` }}
        />
      </div>
      <ul className="task-list">
        {taskList.map((task) => (
          <li 
            key={task.id} 
            className={`task-item ${task.completed ? 'completed' : ''}`}
          >
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
            />
            <div>
              <div>{task.title}</div>
              <div style={{ fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.6)' }}>
                截止日期: {task.dueDate}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;