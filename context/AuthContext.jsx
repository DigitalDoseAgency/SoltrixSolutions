"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAdminStore } from "@/stores/admin-store";

const AuthContext = createContext({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  login: async () => {},
  logout: () => {},
});

export function AuthProvider({ children }) {
  const store = useAdminStore();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = async () => {
    await store.logout();
    router.push("/admin/login");
  };

  const value = {
    user: store.user,
    isAuthenticated: store.isAuthenticated,
    isLoading: !mounted || store.isLoading,
    login: store.login,
    logout: handleLogout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const store = useAdminStore();
  const router = useRouter();

  const handleLogout = async () => {
    await store.logout();
    router.push("/admin/login");
  };

  return {
    user: store.user,
    isAuthenticated: store.isAuthenticated,
    isLoading: store.isLoading,
    login: store.login,
    logout: handleLogout,
  };
}
