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

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastMessage {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
}

export type RequestStatus = 'idle' | 'loading' | 'success' | 'error';

export interface RequestState<T> {
  data: T | null;
  status: RequestStatus;
  error: Error | null;
}

export interface CourseProgressProps {
  courses: Course[];
  isLoading?: boolean;
  error?: Error | null;
}

export interface StudyTimeTrackerProps {
  isLoading?: boolean;
}

export interface CompletionChartProps {
  courses: Course[];
  isLoading?: boolean;
  error?: Error | null;
}

export interface TaskListProps {
  tasks: Task[];
  isLoading?: boolean;
  error?: Error | null;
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

export interface ErrorStateProps {
  error: Error | string;
  onRetry?: () => void;
  title?: string;
}

export interface ToastProps {
  toast: ToastMessage;
  onClose: (id: string) => void;
}

export interface UseDebounceOptions {
  leading?: boolean;
  trailing?: boolean;
}

export interface UseAsyncOptions<T> {
  initialData?: T;
  enabled?: boolean;
  retry?: number;
  retryDelay?: number;
  onSuccess?: (data: T) => void;
  onError?: (error: Error) => void;
}
