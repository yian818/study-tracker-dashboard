import React from 'react';
import { CourseProgressProps } from '../types';

const CourseProgress: React.FC<CourseProgressProps> = ({ courses, isLoading = false }) => {
  if (isLoading) {
    return (
      <div className="card">
        <div className="skeleton-title" />
        {[1, 2, 3].map((i) => (
          <div key={i} className="skeleton-progress-item">
            <div className="skeleton-progress-header">
              <div className="skeleton-text" />
              <div className="skeleton-text-small" />
            </div>
            <div className="skeleton-progress-bar" />
          </div>
        ))}
      </div>
    );
  }

  if (!courses || courses.length === 0) {
    return (
      <div className="card">
        <h2>课程进度</h2>
        <div className="empty-state">
          暂无课程数据
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>课程进度</h2>
      {courses.map((course) => (
        <div key={course.id} className="course-item">
          <div className="progress-text">
            <span className="course-name">{course.name}</span>
            <span className="course-progress">{course.progress}%</span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${Math.min(Math.max(course.progress, 0), 100)}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default CourseProgress;
