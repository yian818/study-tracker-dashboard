import React from 'react';
import { Course } from '../data/mockData';

interface CourseProgressProps {
  courses: Course[];
}

const CourseProgress: React.FC<CourseProgressProps> = ({ courses }) => {
  return (
    <div className="card">
      <h2>课程进度</h2>
      {courses.map((course) => (
        <div key={course.id} style={{ marginBottom: '1.5rem' }}>
          <div className="progress-text">
            <span>{course.name}</span>
            <span>{course.progress}%</span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${course.progress}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default CourseProgress;