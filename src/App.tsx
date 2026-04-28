import React from 'react'
import CourseProgress from './components/CourseProgress'
import StudyTimeTracker from './components/StudyTimeTracker'
import CompletionChart from './components/CompletionChart'
import TaskList from './components/TaskList'
import { courses, tasks } from './data/mockData'

function App() {
  return (
    <div className="container">
      <h1 style={{ textAlign: 'center', marginBottom: '2rem', color: '#ffffff' }}>学习进度追踪仪表盘</h1>
      <div className="dashboard">
        <CourseProgress courses={courses} />
        <StudyTimeTracker />
        <CompletionChart courses={courses} />
        <TaskList tasks={tasks} />
      </div>
    </div>
  )
}

export default App