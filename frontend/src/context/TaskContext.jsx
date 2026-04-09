import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import {
  createTask as createTaskRequest,
  deleteTask as deleteTaskRequest,
  getTaskById as getTaskByIdRequest,
  getTasks as getTasksRequest,
  updateTask as updateTaskRequest,
} from '../services/taskService';

const TaskContext = createContext(null);

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [taskLoading, setTaskLoading] = useState(false);

  const fetchTasks = useCallback(async (params = {}) => {
    setTaskLoading(true);
    try {
      const response = await getTasksRequest(params);
      setTasks(response.tasks);
      return response;
    } finally {
      setTaskLoading(false);
    }
  }, []);

  const fetchTaskById = useCallback(async (taskId) => {
    const response = await getTaskByIdRequest(taskId);
    return response.task;
  }, []);

  const createTask = useCallback(async (taskData) => {
    const response = await createTaskRequest(taskData);
    setTasks((currentTasks) => [response.task, ...currentTasks]);
    return response;
  }, []);

  const updateTask = useCallback(async (taskId, taskData) => {
    const response = await updateTaskRequest(taskId, taskData);
    setTasks((currentTasks) =>
      currentTasks.map((task) => (task._id === taskId ? response.task : task))
    );
    return response;
  }, []);

  const deleteTask = useCallback(async (taskId) => {
    const response = await deleteTaskRequest(taskId);
    setTasks((currentTasks) => currentTasks.filter((task) => task._id !== taskId));
    return response;
  }, []);

  const value = useMemo(
    () => ({
      tasks,
      setTasks,
      taskLoading,
      fetchTasks,
      fetchTaskById,
      createTask,
      updateTask,
      deleteTask,
    }),
    [tasks, taskLoading]
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

export const useTasks = () => {
  const context = useContext(TaskContext);

  if (!context) {
    throw new Error('useTasks must be used inside TaskProvider');
  }

  return context;
};
