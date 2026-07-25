"use client";

import { useAdminStore } from "@/stores/admin-store";
import { useRouter } from "next/navigation";

export function useAuth() {
  const user = useAdminStore((state) => state.user);
  const isAuthenticated = useAdminStore((state) => state.isAuthenticated);
  const isLoading = useAdminStore((state) => state.isLoading);
  const login = useAdminStore((state) => state.login);
  const storeLogout = useAdminStore((state) => state.logout);
  const router = useRouter();

  const logout = async () => {
    await storeLogout();
    router.push("/admin/login");
  };

  return {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
  };
}

export default useAuth;
