// context/FirebaseContext.js
import React, { createContext, useState, useEffect, useMemo } from 'react';
import { 
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from 'firebase/auth';
import { auth } from '../config/firebase';

export const FirebaseContext = createContext({
  user: null,
  initializing: true,
  loading: false,
  login: async () => false,
  register: async () => null,
  logout: async () => {},
});

export const FirebaseProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u ?? null);
      setInitializing(false);
    });
    return unsubscribe;
  }, []);

  const login = async (email, password) => {
    try {
      setLoading(true);
      await signInWithEmailAndPassword(auth, email, password);
      return true;
    } catch (e) {
      console.log('Login error:', e.code, e.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const register = async (email, password) => {
    try {
      setLoading(true);
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      return userCredential.user; // ✅ devolvemos el usuario creado
    } catch (e) {
      console.log('Register error:', e.code, e.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      setLoading(true);
      await signOut(auth);
    } catch (e) {
      console.log('Logout error:', e.code, e.message);
    } finally {
      setLoading(false);
    }
  };

  const value = useMemo(() => ({
    user,
    initializing,
    loading,
    login,
    register,
    logout,
  }), [user, initializing, loading]);

  return (
    <FirebaseContext.Provider value={value}>
      {children}
    </FirebaseContext.Provider>
  );
};
