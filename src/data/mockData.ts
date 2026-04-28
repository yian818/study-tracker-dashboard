export interface Course {
  id: string;
  name: string;
  progress: number;
  totalHours: number;
  completedHours: number;
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  dueDate: string;
}

export const courses: Course[] = [
  {
    id: '1',
    name: 'React 基础',
    progress: 75,
    totalHours: 20,
    completedHours: 15
  },
  {
    id: '2',
    name: 'TypeScript 进阶',
    progress: 45,
    totalHours: 15,
    completedHours: 6.75
  },
  {
    id: '3',
    name: '前端工程化',
    progress: 30,
    totalHours: 12,
    completedHours: 3.6
  },
  {
    id: '4',
    name: '数据结构与算法',
    progress: 60,
    totalHours: 25,
    completedHours: 15
  }
];

export const tasks: Task[] = [
  {
    id: '1',
    title: '完成 React 组件练习',
    completed: true,
    dueDate: '2026-04-25'
  },
  {
    id: '2',
    title: '复习 TypeScript 类型系统',
    completed: false,
    dueDate: '2026-04-30'
  },
  {
    id: '3',
    title: '构建个人项目',
    completed: false,
    dueDate: '2026-05-05'
  },
  {
    id: '4',
    title: '阅读前端技术博客',
    completed: true,
    dueDate: '2026-04-20'
  },
  {
    id: '5',
    title: '准备技术面试',
    completed: false,
    dueDate: '2026-05-10'
  }
];
