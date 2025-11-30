import React, { createContext, useState, useContext, useEffect } from 'react';
import { users } from '../data/mockData';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('currentUser');
    if (stored) setCurrentUser(JSON.parse(stored));
    const storedFav = localStorage.getItem('favorites');
    if (storedFav) setFavorites(JSON.parse(storedFav));
  }, []);

  const login = (email, password) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      const userCopy = { ...user };
      delete userCopy.password;
      setCurrentUser(userCopy);
      localStorage.setItem('currentUser', JSON.stringify(userCopy));
      return { success: true };
    }
    return { success: false, message: 'Invalid credentials' };
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };

  const registerForEvent = (eventId) => {
    if (currentUser) {
      const updated = { 
        ...currentUser, 
        registeredEvents: [...(currentUser.registeredEvents || []), eventId] 
      };
      setCurrentUser(updated);
      localStorage.setItem('currentUser', JSON.stringify(updated));
      return true;
    }
    return false;
  };

  const addToFavorites = (confId) => {
    const newFavorites = favorites.includes(confId)
      ? favorites.filter(id => id !== confId)
      : [...favorites, confId];
    setFavorites(newFavorites);
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
  };

  return (
    <AuthContext.Provider value={{ 
      currentUser, 
      login, 
      logout, 
      registerForEvent,
      favorites,
      addToFavorites
    }}>
      {children}
    </AuthContext.Provider>
  );
};
