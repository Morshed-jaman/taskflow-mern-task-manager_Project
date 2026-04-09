export const TASK_STATUS_OPTIONS = ['Pending', 'In Progress', 'Completed'];
export const TASK_PRIORITY_OPTIONS = ['Low', 'Medium', 'High'];
export const TASK_CATEGORY_OPTIONS = ['Work', 'Study', 'Personal', 'Other'];

export const TASK_SORT_OPTIONS = [
  { value: 'createdAt', label: 'Created Date' },
  { value: 'dueDate', label: 'Due Date' },
  { value: 'priority', label: 'Priority' },
];

const priorityScore = {
  Low: 1,
  Medium: 2,
  High: 3,
};

export const getInitials = (name = '') => name.trim().charAt(0).toUpperCase() || '?';

export const isTaskOverdue = (task) => {
  if (!task?.dueDate || task?.status === 'Completed') {
    return false;
  }

  return new Date(task.dueDate) < new Date();
};

export const normalizeTaskPayload = (taskData) => ({
  ...taskData,
  dueDate: taskData.dueDate || null,
  tags: Array.isArray(taskData.tags)
    ? taskData.tags
    : String(taskData.tags || '')
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean),
});

export const getTaskStats = (tasks = []) => {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.status === 'Completed').length;
  const pendingTasks = tasks.filter((task) => task.status === 'Pending').length;
  const inProgressTasks = tasks.filter((task) => task.status === 'In Progress').length;
  const overdueTasks = tasks.filter((task) => isTaskOverdue(task)).length;
  const completionPercentage = totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return {
    totalTasks,
    completedTasks,
    pendingTasks,
    inProgressTasks,
    overdueTasks,
    completionPercentage,
  };
};

export const getStatusChartData = (tasks = []) => [
  { name: 'Pending', value: tasks.filter((task) => task.status === 'Pending').length },
  { name: 'In Progress', value: tasks.filter((task) => task.status === 'In Progress').length },
  { name: 'Completed', value: tasks.filter((task) => task.status === 'Completed').length },
];

export const getPriorityChartData = (tasks = []) => [
  { name: 'Low', value: tasks.filter((task) => task.priority === 'Low').length },
  { name: 'Medium', value: tasks.filter((task) => task.priority === 'Medium').length },
  { name: 'High', value: tasks.filter((task) => task.priority === 'High').length },
];

export const sortTasksByRecent = (tasks = []) =>
  [...tasks].sort((firstTask, secondTask) => new Date(secondTask.createdAt) - new Date(firstTask.createdAt));

export const sortTasksByPriority = (tasks = [], order = 'desc') =>
  [...tasks].sort((firstTask, secondTask) => {
    const firstScore = priorityScore[firstTask.priority] || 0;
    const secondScore = priorityScore[secondTask.priority] || 0;
    return order === 'asc' ? firstScore - secondScore : secondScore - firstScore;
  });

export const getErrorMessage = (error) =>
  error?.response?.data?.message || error?.message || 'Something went wrong';
