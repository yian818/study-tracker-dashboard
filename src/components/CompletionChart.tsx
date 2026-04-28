import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { CompletionChartProps, ChartDataItem } from '../types';

const CompletionChart: React.FC<CompletionChartProps> = ({ courses, isLoading = false }) => {
  if (isLoading) {
    return (
      <div className="card">
        <div className="skeleton-title" />
        <div className="skeleton-chart" />
      </div>
    );
  }

  if (!courses || courses.length === 0) {
    return (
      <div className="card">
        <h2>完成率统计</h2>
        <div className="empty-state">
          暂无课程数据
        </div>
      </div>
    );
  }

  const totalCourses = courses.length;
  const completedCourses = courses.filter(course => course.progress === 100).length;
  const inProgressCourses = totalCourses - completedCourses;

  const data: ChartDataItem[] = [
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

  const overallCompletion = totalCourses > 0 
    ? courses.reduce((sum, course) => sum + course.progress, 0) / totalCourses 
    : 0;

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
              nameKey="name"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value: number, name: string) => [`${value} 门课程`, name]}
              contentStyle={{ backgroundColor: 'rgba(30, 30, 30, 0.95)', border: 'none', borderRadius: '8px' }}
            />
            <Legend 
              verticalAlign="bottom"
              height={36}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="completion-summary">
        <div className="completion-percentage">
          {Math.round(overallCompletion)}%
        </div>
        <div className="completion-label">
          总体完成率
        </div>
      </div>
    </div>
  );
};

export default CompletionChart;
