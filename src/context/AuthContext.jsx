/*import { createContext, useContext, useState, useMemo } from "react";
import axios from "axios";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = async (email, password) => {
    try {
      const res = await axios.post("http://localhost:5001/api/auth/login", { email, password });
      setUser(res.data);
      return res.data;
    } catch (err) {
      console.error(err);
      alert("Login failed");
      return null;
    }
  };

  const register = async ({ name, email, password, role, identityDocument }) => {
    try {
      const res = await axios.post("http://localhost:5001/api/auth/register", {
        name, email, password, role, identityDocument
      });
      setUser(res.data);
      return res.data;
    } catch (err) {
      console.error(err);
      alert("Registration failed");
      return null;
    }
  };

  const logout = async () => {
    try {
      await axios.post("http://localhost:5001/api/auth/logout");
    } catch (err) {
      console.error(err);
    } finally {
      setUser(null);
    }
  };

  const value = useMemo(() => ({ user, login, register, logout }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
*/

import { createContext, useContext, useState, useEffect, useMemo } from "react";
import axios from "axios";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // On app start, read token & user from localStorage
  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");
    if (token && storedUser) setUser(JSON.parse(storedUser));
  }, []);

  // ---------- LOGIN ----------
  const login = async (email, password) => {
    try {
      const res = await axios.post("http://localhost:5001/api/auth/login", { email, password });
      const { user, token } = res.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      setUser(user); // update context
      return user;
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Login failed");
      return null;
    }
  };

  // ---------- REGISTER ----------
  const register = async ({ name, email, password, role, identityDocument }) => {
    try {
      const res = await axios.post("http://localhost:5001/api/auth/register", {
        name, email, password, role, identityDocument
      });
      const { user, token } = res.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      setUser(user);
      return user;
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Registration failed");
      return null;
    }
  };

  // ---------- LOGOUT ----------
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  const value = useMemo(() => ({ user, login, register, logout }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
