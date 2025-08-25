import React, { createContext, useState } from "react";
import axios from "axios";

// Create context
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Load token and username from localStorage on app start
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("token");
    const username = localStorage.getItem("username");
    return token ? { token, username } : null;
  });

  // Login function
  const login = async (email, password) => {
    try {
      const res = await axios.post("http://localhost:8080/api/auth/login", { email, password });
      const { token, username } = res.data;

      // Save token and username
      localStorage.setItem("token", token);
      localStorage.setItem("username", username);
      setUser({ token, username });

      return { token, username }; // return for navigation
    } catch (err) {
      throw err; // let the Login component handle error
    }
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
