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

export interface ChartDataItem {
  name: string;
  value: number;
  color: string;
}

export interface CourseProgressProps {
  courses: Course[];
  isLoading?: boolean;
}

export interface StudyTimeTrackerProps {
  isLoading?: boolean;
}

export interface CompletionChartProps {
  courses: Course[];
  isLoading?: boolean;
}

export interface TaskListProps {
  tasks: Task[];
  isLoading?: boolean;
}

export interface ProgressBarProps {
  progress: number;
  max?: number;
  showLabel?: boolean;
  label?: string;
}

export interface LoadingProps {
  message?: string;
  variant?: 'spinner' | 'skeleton';
}
