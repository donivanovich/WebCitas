import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { login, register } from '../services/authService';
import { getProfile } from '../services/userService';
import { AuthContext } from './useAuth';

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem('token')));

  useEffect(() => {
    if (!token) {
      return;
    }

    let active = true;

    getProfile()
      .then((profile) => {
        if (active) {
          setUser(profile);
        }
      })
      .catch(() => {
        if (active) {
          localStorage.removeItem('token');
          setToken(null);
          setUser(null);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [token]);

  useEffect(() => {
    function handleExpired() {
      setToken(null);
      setUser(null);
      setLoading(false);
      toast.error('Tu sesión ha caducado. Inicia sesión de nuevo.', {
        id: 'session-expired',
      });
    }

    window.addEventListener('auth:expired', handleExpired);
    return () => window.removeEventListener('auth:expired', handleExpired);
  }, []);

  async function loginUser(username, password) {
    const data = await login(username, password);
    localStorage.setItem('token', data.access_token);
    setLoading(true);
    setToken(data.access_token);
  }

  async function registerUser(userData) {
    return register(userData);
  }

  function logout() {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    setLoading(false);
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        loading,
        isAuthenticated: Boolean(token),
        loginUser,
        registerUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
