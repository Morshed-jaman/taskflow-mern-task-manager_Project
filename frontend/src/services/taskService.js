import api from './api';

export const getTasks = async (params = {}) => {
  const { data } = await api.get('/tasks', { params });
  return data;
};

export const getTaskById = async (taskId) => {
  const { data } = await api.get(`/tasks/${taskId}`);
  return data;
};

export const createTask = async (taskData) => {
  const { data } = await api.post('/tasks', taskData);
  return data;
};

export const updateTask = async (taskId, taskData) => {
  const { data } = await api.put(`/tasks/${taskId}`, taskData);
  return data;
};

export const deleteTask = async (taskId) => {
  const { data } = await api.delete(`/tasks/${taskId}`);
  return data;
};
