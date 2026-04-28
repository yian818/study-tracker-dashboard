import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Course } from '../data/mockData';

interface CompletionChartProps {
  courses: Course[];
}

const CompletionChart: React.FC<CompletionChartProps> = ({ courses }) => {
  const totalCourses = courses.length;
  const completedCourses = courses.filter(course => course.progress === 100).length;
  const inProgressCourses = totalCourses - completedCourses;

  const data = [
    {
      name: '已完成',
      value: completedCourses,
      color: '#6366f1'
    },
    {
      name: '进行中',
      value: inProgressCourses,
      color: '#8b5cf6'
    }
  ];

  const overallCompletion = courses.reduce((sum, course) => sum + course.progress, 0) / totalCourses;

  return (
    <div className="card">
      <h2>完成率统计</h2>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div style={{ textAlign: 'center', marginTop: '1rem' }}>
        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#6366f1' }}>
          {Math.round(overallCompletion)}%
        </div>
        <div style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
          总体完成率
        </div>
      </div>
    </div>
  );
};

export default CompletionChart;