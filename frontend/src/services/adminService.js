import api from './api';

export const getAdminUsers = async () => {
  const { data } = await api.get('/admin/users');
  return data;
};

export const deleteAdminUser = async (userId) => {
  const { data } = await api.delete(`/admin/users/${userId}`);
  return data;
};

export const getAdminTasks = async () => {
  const { data } = await api.get('/admin/tasks');
  return data;
};

export const deleteAdminTask = async (taskId) => {
  const { data } = await api.delete(`/admin/tasks/${taskId}`);
  return data;
};

export const getAdminStats = async () => {
  const { data } = await api.get('/admin/stats');
  return data;
};
