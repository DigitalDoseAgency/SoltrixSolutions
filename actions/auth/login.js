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
 * Authenticates admin users strictly via Email Address and Password
 */
export async function adminLoginAction(arg1, arg2) {
  try {
    await dbConnect();

    let rawEmail = "";
    let password = "";

    if (typeof arg1 === "string") {
      rawEmail = arg1;
      password = arg2 || "";
    } else {
      rawEmail =
        getValue(arg1, "email") ||
        getValue(arg1, "identifier") ||
        "";
      password = getValue(arg1, "password") || "";
    }

    const emailInput = String(rawEmail).trim().toLowerCase();
    password = String(password);

    if (!emailInput || !password) {
      return {
        success: false,
        error: "Email address and password are required.",
      };
    }

    // Query admin strictly by email address
    const admin = await Admin.findOne({ email: emailInput });

    if (!admin) {
      return {
        success: false,
        error: "Invalid email address or password.",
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
        error: "Invalid email address or password.",
      };
    }

    // Prepare sanitized admin object without sensitive password hash
    const sanitizedAdmin = admin.toObject();
    delete sanitizedAdmin.password;

    const sessionData = {
      id: sanitizedAdmin._id.toString(),
      name: sanitizedAdmin.name || "Admin",
      email: sanitizedAdmin.email || "",
      role: sanitizedAdmin.role || "admin",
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
