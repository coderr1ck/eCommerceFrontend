import { createContext, useContext, useEffect } from 'react';
import { useAuthActions } from '../hooks/useAuth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const auth = useAuthActions();

  // Check auth status on mount
  // 401 refresh is handled globally by axios interceptor
  useEffect(() => {
    const checkAuth = async () => {
      try {
        await auth.fetchUser();
      } catch {
        // Not authenticated or session expired
        auth.setUser(null);
      }
    };
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider value={auth}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
