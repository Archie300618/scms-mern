import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api.js';

const AuthCtx = createContext();
export const useAuth = () => useContext(AuthCtx);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user') || 'null'));
  useEffect(() => { user ? localStorage.setItem('user', JSON.stringify(user)) : localStorage.removeItem('user'); }, [user]);

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    setUser(data); return data;
  };
  const signup = async (payload) => {
    const { data } = await api.post('/auth/signup', payload);
    setUser(data); return data;
  };
  const logout = () => setUser(null);

  return <AuthCtx.Provider value={{ user, login, signup, logout }}>{children}</AuthCtx.Provider>;
}
