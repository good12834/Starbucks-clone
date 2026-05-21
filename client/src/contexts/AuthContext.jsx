import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [stars, setStars] = useState(0);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      fetch('/api/v1/auth/me', {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then(async (res) => {
          if (!res.ok) throw new Error('Unauthorized');
          return res.json();
        })
        .then((data) => {
          if (data.id) {
            setUser({ name: data.name, email: data.email });
            setStars(data.stars || 0);
          }
        })
        .catch(() => localStorage.removeItem('token'));
    }
  }, []);

  const register = async (name, email, password) => {
    const res = await fetch('/api/v1/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await res.json();
    if (res.ok) {
      localStorage.setItem('token', data.token);
      setUser({ name: data.user.name, email: data.user.email });
      setStars(data.user.stars || 0);
      return { success: true };
    }
    return { success: false, error: data.error };
  };

  const login = async (email, password) => {
    const res = await fetch('/api/v1/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (res.ok) {
      localStorage.setItem('token', data.token);
      setUser({ name: data.user.name, email: data.user.email });
      setStars(data.user.stars || 0);
      return { success: true };
    }
    return { success: false, error: data.error };
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setStars(0);
  };

  return (
    <AuthContext.Provider value={{ user, stars, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
