import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";

// AuthContext holds the logged-in user (or null) and exposes login/register/logout
// so any component in the tree can read auth state without prop-drilling.
const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On first load, check localStorage for a saved token and re-validate it
  // against the backend so a page refresh doesn't log the user out.
  useEffect(() => {
    const restoreSession = async () => {
      const token = localStorage.getItem("bookhaven_token");
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const res = await api.get("/auth/me");
        setUser(res.data.user);
      } catch {
        localStorage.removeItem("bookhaven_token");
        localStorage.removeItem("bookhaven_user");
      } finally {
        setLoading(false);
      }
    };
    restoreSession();
  }, []);

  const login = async (email, password) => {
    const res = await api.post("/auth/login", { email, password });
    localStorage.setItem("bookhaven_token", res.data.token);
    localStorage.setItem("bookhaven_user", JSON.stringify(res.data.user));
    setUser(res.data.user);
    return res.data.user;
  };

  const register = async (formData) => {
    const res = await api.post("/auth/register", formData);
    localStorage.setItem("bookhaven_token", res.data.token);
    localStorage.setItem("bookhaven_user", JSON.stringify(res.data.user));
    setUser(res.data.user);
    return res.data.user;
  };

  const logout = () => {
    localStorage.removeItem("bookhaven_token");
    localStorage.removeItem("bookhaven_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook so components just call useAuth() instead of importing useContext + AuthContext everywhere.
export const useAuth = () => useContext(AuthContext);
