import { useState, useEffect } from "react";

export default function useAuth() {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);

  const savedToken = localStorage.getItem("token");
  const savedUser = localStorage.getItem("user");
  useEffect(() => {

    if (savedToken) setToken(savedToken);
    if (savedUser) setUser(JSON.parse(savedUser));
  }, [token]);

  const login = (token, user) => {
    console.log(token, user, "login function called");
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
    setToken(token);
    setUser(user);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
  };

  return { token, user, login, logout };
}
