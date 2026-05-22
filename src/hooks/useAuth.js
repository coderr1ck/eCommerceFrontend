import { useState, useCallback } from 'react';
import { login as loginApi, logout as logoutApi, getMe, getGoogleAuthUrl } from '../services/api';

export function useAuthActions() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const isAuthenticated = !!user;
  const role = user?.role || null;

  console.log(user,isLoading,error,isAuthenticated);
  const fetchUser = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const userData = await getMe();
      setUser(userData);
      return userData;
    } catch (err) {
      setUser(null);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = useCallback(async (email, password) => {
    try {
      setIsLoading(true);
      setError(null);
      await loginApi({ email, password });
      const userData = await fetchUser();
      return userData;
    } catch (err) {
      const message = err.response?.data?.message || 'Login failed';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchUser]);

  const loginWithGoogle = useCallback(() => {
    window.location.href = getGoogleAuthUrl();
  }, []);

  const logout = useCallback(async () => {
    try {
      setIsLoading(true);
      await logoutApi();
      setUser(null);
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    role,
    login,
    loginWithGoogle,
    logout,
    fetchUser,
    clearError,
    setUser,
  };
}
