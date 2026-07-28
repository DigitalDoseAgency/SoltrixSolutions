import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { adminLoginAction } from "@/actions/auth/login";
import { adminLogoutAction } from "@/actions/auth/logout";

/**
 * ZUSTAND ADMIN SESSION STORE
 *
 * Manages admin user state, authentication status, and session actions (login, logout)
 * Persisted in browser localStorage.
 */
export const useAdminStore = create(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      /**
       * Manually set user state
       */
      setUser: (user) =>
        set({
          user,
          isAuthenticated: !!user,
        }),

      /**
       * Update current logged in user details
       */
      updateUser: (userData) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : userData,
        })),

      /**
       * Login action using adminLoginAction Server Action
       *
       * @param {string|Object|FormData} email - Email address or payload object
       * @param {string} [password] - Password if first param is email string
       * @returns {Promise<{success: boolean, admin?: Object, error?: string}>}
       */
      login: async (email, password) => {
        set({ isLoading: true });
        try {
          const response = await adminLoginAction(email, password);

          if (response?.success && response.admin) {
            set({
              user: response.admin,
              isAuthenticated: true,
              isLoading: false,
            });
            return { success: true, admin: response.admin, message: response.message };
          } else {
            set({ isLoading: false });
            return {
              success: false,
              error: response?.error || "Invalid credentials.",
            };
          }
        } catch (error) {
          set({ isLoading: false });
          return {
            success: false,
            error: error.message || "An unexpected error occurred during login.",
          };
        }
      },

      /**
       * Logout action using adminLogoutAction Server Action
       */
      logout: async () => {
        set({ isLoading: true });
        try {
          await adminLogoutAction();
        } catch (error) {
          console.error("Logout action error:", error);
        } finally {
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
          });
        }
      },
    }),
    {
      name: "admin_session_storage",
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.isAuthenticated = !!state.user;
          state.isLoading = false;
        }
      },
    }
  )
);

export default useAdminStore;
