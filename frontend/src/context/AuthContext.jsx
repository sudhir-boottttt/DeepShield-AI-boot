import { createContext, useContext, useMemo, useState } from "react";
import api from "../lib/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("deepshield_token"));
  const [profile, setProfile] = useState(() => {
    const stored = localStorage.getItem("deepshield_profile");
    return stored ? JSON.parse(stored) : null;
  });

  const persist = (response) => {
    localStorage.setItem("deepshield_token", response.access_token);
    const nextProfile = { name: response.name, role: response.role };
    localStorage.setItem("deepshield_profile", JSON.stringify(nextProfile));
    setToken(response.access_token);
    setProfile(nextProfile);
  };

  const value = useMemo(
    () => ({
      token,
      profile,
      isAuthenticated: Boolean(token),
      async login(payload) {
        const { data } = await api.post("/auth/login", payload);
        persist(data);
      },
      async register(payload) {
        const { data } = await api.post("/auth/register", payload);
        persist(data);
      },
      logout() {
        localStorage.removeItem("deepshield_token");
        localStorage.removeItem("deepshield_profile");
        setToken(null);
        setProfile(null);
      },
    }),
    [token, profile],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
