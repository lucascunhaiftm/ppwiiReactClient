// src/contexts/AuthContext.jsx
import { createContext, useState, useContext, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // 1. Ao iniciar, tentamos ler se já existe um usuário salvo no "disco" (localStorage)
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("app_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (userData) => {
      // 1. Salvamos no estado do React (memória)
    setUser(userData);

    // 2. Salvamos no localStorage (persistência)
    localStorage.setItem("app_user", JSON.stringify(userData));
  };

  const logout = () => {
    // 4. Limpamos ambos ao sair
    setUser(null);
    localStorage.removeItem("app_user");
  };

  return (
    <AuthContext.Provider
      value={{ user, login, logout, isAuthenticated: !!user }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
