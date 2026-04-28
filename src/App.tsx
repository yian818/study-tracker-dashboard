import React, { useState, useEffect } from 'react';
import CourseProgress from './components/CourseProgress';
import StudyTimeTracker from './components/StudyTimeTracker';
import CompletionChart from './components/CompletionChart';
import TaskList from './components/TaskList';
import { courses, tasks } from './data/mockData';
import { Course, Task } from './types';

const useDataLoading = <T,>(data: T, delay = 1000): { data: T; isLoading: boolean } => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadedData, setLoadedData] = useState<T>(data);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      setLoadedData(data);
    }, delay);

    return () => clearTimeout(timer);
  }, [data, delay]);

  return { data: loadedData, isLoading };
};

function App() {
  const { data: loadedCourses, isLoading: coursesLoading } = useDataLoading<Course[]>(courses, 800);
  const { data: loadedTasks, isLoading: tasksLoading } = useDataLoading<Task[]>(tasks, 1200);
  const [showLoading, setShowLoading] = useState<boolean>(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (showLoading) {
    return (
      <div className="container">
        <div className="loading-screen">
          <div className="loading-spinner" />
          <p className="loading-text">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <header className="dashboard-header">
        <h1 className="dashboard-title">学习进度追踪仪表盘</h1>
        <p className="dashboard-subtitle">实时监控您的学习进度和任务完成情况</p>
      </header>
      <div className="dashboard">
        <CourseProgress courses={loadedCourses} isLoading={coursesLoading} />
        <StudyTimeTracker isLoading={coursesLoading} />
        <CompletionChart courses={loadedCourses} isLoading={coursesLoading} />
        <TaskList tasks={loadedTasks} isLoading={tasksLoading} />
      </div>
      <footer className="dashboard-footer">
        <p>© 2026 学习进度追踪系统 | 数据仅供演示</p>
      </footer>
    </div>
  );
}

export default App;
