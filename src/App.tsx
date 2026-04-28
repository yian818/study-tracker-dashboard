import React, { useState, useEffect, useCallback, useMemo } from 'react';
import CourseProgress from './components/CourseProgress';
import StudyTimeTracker from './components/StudyTimeTracker';
import CompletionChart from './components/CompletionChart';
import TaskList from './components/TaskList';
import ErrorState from './components/ErrorState';
import Toast from './components/Toast';
import { courses, tasks } from './data/mockData';
import { Course, Task, ToastMessage } from './types';
import { useAsync, useLoadingStabilizer, useDebounceCallback } from './hooks';
import { fetchData, generateId } from './utils';

function App() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [globalLoading, setGlobalLoading] = useState(true);
  const [dataError, setDataError] = useState<Error | null>(null);

  const addToast = useCallback((message: string, type: ToastMessage['type'] = 'info') => {
    const newToast: ToastMessage = {
      id: generateId(),
      type,
      message,
      duration: 4000
    };
    setToasts(prev => [...prev, newToast]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  }, []);

  const {
    data: coursesData,
    isLoading: coursesLoading,
    error: coursesError,
    refetch: refetchCourses
  } = useAsync<Course[]>(
    useCallback(() => fetchData(courses, { delay: 800 }), []),
    {
      onSuccess: () => {
        addToast('课程数据加载成功', 'success');
      },
      onError: (error) => {
        setDataError(error);
        addToast(`课程数据加载失败: ${error.message}`, 'error');
      }
    }
  );

  const {
    data: tasksData,
    isLoading: tasksLoading,
    error: tasksError,
    refetch: refetchTasks
  } = useAsync<Task[]>(
    useCallback(() => fetchData(tasks, { delay: 1000 }), []),
    {
      onSuccess: () => {
        addToast('任务数据加载成功', 'success');
      },
      onError: (error) => {
        setDataError(prev => prev || error);
        addToast(`任务数据加载失败: ${error.message}`, 'error');
      }
    }
  );

  const stabilizedCoursesLoading = useLoadingStabilizer(coursesLoading, 600);
  const stabilizedTasksLoading = useLoadingStabilizer(tasksLoading, 600);

  useEffect(() => {
    const timer = setTimeout(() => {
      setGlobalLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleRetryAll = useDebounceCallback(() => {
    setDataError(null);
    setToasts([]);
    refetchCourses();
    refetchTasks();
    addToast('正在重新加载数据...', 'info');
  }, 500);

  const hasError = coursesError || tasksError;
  const isAnyLoading = stabilizedCoursesLoading || stabilizedTasksLoading;

  const stats = useMemo(() => {
    if (!coursesData) return null;
    
    const totalCourses = coursesData.length;
    const completedCourses = coursesData.filter(c => c.progress === 100).length;
    const avgProgress = totalCourses > 0 
      ? coursesData.reduce((sum, c) => sum + c.progress, 0) / totalCourses 
      : 0;

    return {
      totalCourses,
      completedCourses,
      avgProgress: Math.round(avgProgress)
    };
  }, [coursesData]);

  if (globalLoading) {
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
        {stats && (
          <div className="stats-summary">
            <span className="stat-item">
              <span className="stat-value">{stats.totalCourses}</span>
              <span className="stat-label">课程总数</span>
            </span>
            <span className="stat-separator">|</span>
            <span className="stat-item">
              <span className="stat-value">{stats.completedCourses}</span>
              <span className="stat-label">已完成</span>
            </span>
            <span className="stat-separator">|</span>
            <span className="stat-item">
              <span className="stat-value">{stats.avgProgress}%</span>
              <span className="stat-label">平均进度</span>
            </span>
          </div>
        )}
      </header>

      {hasError && (
        <div className="global-error-bar">
          <span className="error-bar-icon">⚠️</span>
          <span className="error-bar-message">
            部分数据加载失败: {coursesError?.message || tasksError?.message}
          </span>
          <button className="error-bar-retry" onClick={handleRetryAll}>
            重试
          </button>
        </div>
      )}

      <div className="dashboard">
        {coursesError ? (
          <ErrorState 
            error={coursesError} 
            onRetry={refetchCourses}
            title="课程数据加载失败"
          />
        ) : (
          <CourseProgress 
            courses={coursesData || []} 
            isLoading={stabilizedCoursesLoading}
          />
        )}

        <StudyTimeTracker isLoading={stabilizedCoursesLoading} />

        {coursesError ? (
          <ErrorState 
            error={coursesError} 
            onRetry={refetchCourses}
            title="图表数据加载失败"
          />
        ) : (
          <CompletionChart 
            courses={coursesData || []} 
            isLoading={stabilizedCoursesLoading}
          />
        )}

        {tasksError ? (
          <ErrorState 
            error={tasksError} 
            onRetry={refetchTasks}
            title="任务数据加载失败"
          />
        ) : (
          <TaskList 
            tasks={tasksData || []} 
            isLoading={stabilizedTasksLoading}
          />
        )}
      </div>

      <footer className="dashboard-footer">
        <p>© 2026 学习进度追踪系统 | 数据仅供演示</p>
      </footer>

      {toasts.length > 0 && (
        <div className="toast-container" role="region" aria-label="通知">
          {toasts.map(toast => (
            <Toast key={toast.id} toast={toast} onClose={removeToast} />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
