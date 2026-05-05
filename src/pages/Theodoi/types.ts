export type TaskStatus = 'todo' | 'doing' | 'done';
export type TaskPriority = 'Cao' | 'Trung bình' | 'Thấp';

export interface Task {
  id: string;
  name: string;
  description?: string;
  deadline?: string;
  priority: TaskPriority;
  status: TaskStatus;
  tags?: string[];
}

export const STATUS_LIST: TaskStatus[] = ['todo', 'doing', 'done'];

export const STATUS_LABEL: Record<TaskStatus, string> = {
  todo: 'Cần làm',
  doing: 'Đang làm',
  done: 'Hoàn thành',
};

export const STATUS_COLOR: Record<TaskStatus, string> = {
  todo: '#1890ff',
  doing: '#faad14',
  done: '#52c41a',
};

export const PRIORITY_COLOR: Record<TaskPriority, string> = {
  Cao: 'red',
  'Trung bình': 'orange',
  Thấp: 'green',
};

export const STORAGE_KEY = 'theodoi_tasks_v2';
