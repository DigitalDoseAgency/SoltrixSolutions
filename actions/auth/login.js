"use server";

import dbConnect from "@/db/mongodb";
import Admin from "@/models/admin";
import { cookies } from "next/headers";
import bcrypt from "bcrypt";

/**
 * Helper to extract value from FormData or plain JS object
 */
function getValue(data, key) {
  if (data instanceof FormData) {
    return data.get(key);
  }
  return data && typeof data === "object" ? data[key] : null;
}

/**
 * ADMIN LOGIN SERVER ACTION
 *
 * Supports flexible parameter invocation:
 * - adminLoginAction(data) where data is FormData or { username/email, password }
 * - adminLoginAction(usernameOrEmail, password)
 *
 * @param {FormData|Object|string} arg1 - FormData, object payload, or username/email string
 * @param {string} [arg2] - Password string if arg1 is username/email
 * @returns {Promise<{success: boolean, admin?: Object, error?: string, message?: string}>}
 */
export async function adminLoginAction(arg1, arg2) {
  try {
    await dbConnect();

    let usernameOrEmail = "";
    let password = "";

    if (typeof arg1 === "string") {
      usernameOrEmail = arg1;
      password = arg2 || "";
    } else {
      usernameOrEmail =
        getValue(arg1, "username") ||
        getValue(arg1, "email") ||
        getValue(arg1, "identifier") ||
        "";
      password = getValue(arg1, "password") || "";
    }

    usernameOrEmail = String(usernameOrEmail).trim();
    password = String(password);

    if (!usernameOrEmail || !password) {
      return {
        success: false,
        error: "Username/email and password are required.",
      };
    }

    // Query admin by username or email
    const admin = await Admin.findOne({
      $or: [{ username: usernameOrEmail }, { email: usernameOrEmail }],
    });

    if (!admin) {
      return {
        success: false,
        error: "Invalid credentials.",
      };
    }

    // Verify password match using bcrypt (with legacy plain-text fallback)
    let isPasswordValid = false;
    if (admin.password) {
      if (
        admin.password.startsWith("$2a$") ||
        admin.password.startsWith("$2b$") ||
        admin.password.startsWith("$2y$")
      ) {
        isPasswordValid = await bcrypt.compare(password, admin.password);
      } else {
        isPasswordValid = admin.password === password;
      }
    }

    if (!isPasswordValid) {
      return {
        success: false,
        error: "Invalid credentials.",
      };
    }

    // Prepare sanitized admin object without sensitive password hash
    const sanitizedAdmin = admin.toObject();
    delete sanitizedAdmin.password;

    const sessionData = {
      id: sanitizedAdmin._id.toString(),
      username: sanitizedAdmin.username,
      role: "admin",
    };

    // Set secure HTTP-only session cookie
    try {
      const cookieStore = await cookies();
      cookieStore.set("admin_session", JSON.stringify(sessionData), {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: "/",
      });
    } catch (cookieError) {
      console.warn("Could not set admin_session cookie:", cookieError.message);
    }

    return {
      success: true,
      message: "Admin logged in successfully.",
      admin: JSON.parse(JSON.stringify(sanitizedAdmin)),
    };
  } catch (error) {
    console.error("Error during admin login action:", error);
    return {
      success: false,
      error: error.message || "An unexpected error occurred during login.",
    };
  }
}

export async function adminLogin(arg1, arg2) {
  return adminLoginAction(arg1, arg2);
}
