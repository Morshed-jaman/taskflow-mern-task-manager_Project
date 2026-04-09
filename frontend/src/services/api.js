import axios from 'axios';

const TOKEN_KEY = 'taskflow_token';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_KEY);

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const hadStoredToken = Boolean(localStorage.getItem(TOKEN_KEY));

    if (error?.response?.status === 401 && hadStoredToken) {
      localStorage.removeItem(TOKEN_KEY);
      window.dispatchEvent(new Event('taskflow:unauthorized'));
    }

    return Promise.reject(error);
  }
);

export default api;
