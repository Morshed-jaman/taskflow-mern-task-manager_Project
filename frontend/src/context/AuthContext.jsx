import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  changePassword as changePasswordRequest,
  getCurrentUser,
  loginUser,
  registerUser,
  updateProfile as updateProfileRequest,
} from '../services/authService';

const AuthContext = createContext(null);

const TOKEN_KEY = 'taskflow_token';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      const token = localStorage.getItem(TOKEN_KEY);

      if (!token) {
        setAuthLoading(false);
        return;
      }

      try {
        const response = await getCurrentUser();
        setUser(response.user);
      } catch (error) {
        localStorage.removeItem(TOKEN_KEY);
        setUser(null);
      } finally {
        setAuthLoading(false);
      }
    };

    initializeAuth();
  }, []);

  useEffect(() => {
    const handleUnauthorized = () => {
      localStorage.removeItem(TOKEN_KEY);
      setUser(null);
    };

    window.addEventListener('taskflow:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('taskflow:unauthorized', handleUnauthorized);
  }, []);

  const saveSession = (token, currentUser) => {
    localStorage.setItem(TOKEN_KEY, token);
    setUser(currentUser);
  };

  const login = async (credentials) => {
    const response = await loginUser(credentials);
    saveSession(response.token, response.user);
    return response;
  };

  const register = async (formData) => {
    const response = await registerUser(formData);
    saveSession(response.token, response.user);
    return response;
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  };

  const refreshUser = async () => {
    const response = await getCurrentUser();
    setUser(response.user);
    return response.user;
  };

  const updateProfile = async (profileData) => {
    const response = await updateProfileRequest(profileData);
    setUser(response.user);
    return response;
  };

  const changePassword = async (passwordData) => {
    return changePasswordRequest(passwordData);
  };

  const value = useMemo(
    () => ({
      user,
      setUser,
      authLoading,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role === 'admin',
      login,
      register,
      logout,
      refreshUser,
      updateProfile,
      changePassword,
    }),
    [user, authLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
};
