"use server";

import { cookies } from "next/headers";

/**
 * ADMIN LOGOUT SERVER ACTION
 * Clears the admin_session cookie.
 *
 * @returns {Promise<{success: boolean, message?: string, error?: string}>}
 */
export async function adminLogoutAction() {
  try {
    const cookieStore = await cookies();
    cookieStore.delete("admin_session");
    return {
      success: true,
      message: "Logged out successfully.",
    };
  } catch (error) {
    console.error("Error during admin logout action:", error);
    return {
      success: false,
      error: error.message || "An unexpected error occurred during logout.",
    };
  }
}

export async function adminLogout() {
  return adminLogoutAction();
}
