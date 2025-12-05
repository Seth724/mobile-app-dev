export enum Priority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high'
}

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  priority: Priority;
  dueDate?: Date;
  createdAt: Date;
}

export interface CreateTodoRequest {
  text: string;
  priority: Priority;
  dueDate?: Date;
}

export interface UpdateTodoRequest {
  text?: string;
  completed?: boolean;
  priority?: Priority;
  dueDate?: Date;
}

export interface TodoFilter {
  priority?: Priority;
  completed?: boolean;
  search?: string;
}

export const getPriorityColor = (priority: Priority): string => {
  switch (priority) {
    case Priority.HIGH:
      return '#FF5722';
    case Priority.MEDIUM:
      return '#FF9800';
    case Priority.LOW:
      return '#4CAF50';
    default:
      return '#9E9E9E';
  }
};

export const getPriorityLabel = (priority: Priority): string => {
  switch (priority) {
    case Priority.HIGH:
      return 'High';
    case Priority.MEDIUM:
      return 'Medium';
    case Priority.LOW:
      return 'Low';
    default:
      return 'None';
  }
};

export const sortTodosByPriority = (todos: Todo[]): Todo[] => {
  const priorityOrder = { [Priority.HIGH]: 3, [Priority.MEDIUM]: 2, [Priority.LOW]: 1 };
  return [...todos].sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
};