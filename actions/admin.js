"use server";

import dbConnect from "@/db/mongodb";
import Admin from "@/models/admin";
import { revalidatePath } from "next/cache";
import bcrypt from "bcrypt";

// Helper to extract value from FormData or plain JS object
function getValue(data, key) {
  if (!data) return null;
  if (data instanceof FormData) {
    return data.get(key);
  }
  return data[key] !== undefined ? data[key] : null;
}

/**
 * CREATE ADMIN
 */
export async function createAdminAction(data) {
  try {
    await dbConnect();

    const name = getValue(data, "name");
    const email = getValue(data, "email");
    const number = getValue(data, "number") || getValue(data, "phoneNumber") || "";
    const password = getValue(data, "password");

    if (!name || !email || !password) {
      return { success: false, error: "Name, email, and password are required fields." };
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingAdmin = await Admin.findOne({ email: normalizedEmail });
    if (existingAdmin) {
      return { success: false, error: "An admin account with this email address already exists." };
    }

    // Hash password with bcrypt (salt rounds: 10)
    const hashedPassword = await bcrypt.hash(password, 10);

    const newAdmin = await Admin.create({
      name,
      email: normalizedEmail,
      number,
      password: hashedPassword,
      role: "admin",
    });

    revalidatePath("/admin/settings");
    revalidatePath("/admin");

    const sanitizedAdmin = newAdmin.toObject();
    delete sanitizedAdmin.password;

    return { success: true, admin: JSON.parse(JSON.stringify(sanitizedAdmin)) };
  } catch (error) {
    console.error("Error creating admin:", error);
    if (error.code === 11000) {
      return { success: false, error: "An admin account with this email address already exists." };
    }
    return { success: false, error: error?.message || "Failed to create admin account." };
  }
}

/**
 * UPDATE ADMIN
 */
export async function updateAdminAction(arg1, arg2) {
  try {
    await dbConnect();

    let targetId = "";
    let payload = {};

    if (typeof arg1 === "string" || typeof arg1 === "number") {
      targetId = String(arg1);
      payload = arg2 || {};
    } else if (arg1 && typeof arg1 === "object") {
      payload = arg1;
      targetId = getValue(payload, "id") || getValue(payload, "_id") || String(arg2 || "");
    }

    if (!targetId) {
      return { success: false, error: "Admin account ID is required for update." };
    }

    const name = getValue(payload, "name");
    const email = getValue(payload, "email");
    const number = getValue(payload, "number");
    const password = getValue(payload, "password");
    const oldPassword = getValue(payload, "oldPassword");

    const existingAdminDoc = await Admin.findById(targetId);
    if (!existingAdminDoc) {
      return { success: false, error: "Admin account not found." };
    }

    const updateData = {};
    if (name) updateData.name = name;

    if (email) {
      const normalizedEmail = email.trim().toLowerCase();

      // Check email uniqueness if email is changed
      const existing = await Admin.findOne({
        email: normalizedEmail,
        _id: { $ne: targetId },
      });

      if (existing) {
        return { success: false, error: "Another admin account with this email address already exists." };
      }

      updateData.email = normalizedEmail;
    }

    if (number !== null && number !== undefined) updateData.number = number;

    if (password && typeof password === "string" && password.trim() !== "") {
      if (!oldPassword || typeof oldPassword !== "string" || oldPassword.trim() === "") {
        return { success: false, error: "Current (old) password is required to update password." };
      }

      let isOldPasswordValid = false;
      if (existingAdminDoc.password) {
        if (
          existingAdminDoc.password.startsWith("$2a$") ||
          existingAdminDoc.password.startsWith("$2b$") ||
          existingAdminDoc.password.startsWith("$2y$")
        ) {
          isOldPasswordValid = await bcrypt.compare(oldPassword, existingAdminDoc.password);
        } else {
          isOldPasswordValid = existingAdminDoc.password === oldPassword;
        }
      }

      if (!isOldPasswordValid) {
        return { success: false, error: "Current (old) password does not match." };
      }

      updateData.password = await bcrypt.hash(password, 10);
    }

    const updatedAdmin = await Admin.findByIdAndUpdate(
      targetId,
      { $set: updateData },
      { new: true, runValidators: true }
    )
      .select("-password")
      .lean();

    if (!updatedAdmin) {
      return { success: false, error: "Admin account not found." };
    }

    revalidatePath("/admin/settings");
    revalidatePath("/admin");

    return { success: true, admin: JSON.parse(JSON.stringify(sanitizedAdmin(updatedAdmin))) };
  } catch (error) {
    console.error("Error updating admin:", error);
    if (error.code === 11000) {
      return { success: false, error: "Another admin account with this email address already exists." };
    }
    return { success: false, error: error?.message || "Failed to update admin account." };
  }
}

// Helper to sanitize admin object
function sanitizedAdmin(doc) {
  if (!doc) return doc;
  const copy = { ...doc };
  delete copy.password;
  return copy;
}

/**
 * DELETE ADMIN
 */
export async function deleteAdminAction(id) {
  try {
    await dbConnect();

    const targetId = typeof id === "object" ? getValue(id, "id") || getValue(id, "_id") : id;

    const deletedAdmin = await Admin.findByIdAndDelete(targetId);
    if (!deletedAdmin) {
      return { success: false, error: "Admin account not found." };
    }

    revalidatePath("/admin/settings");
    revalidatePath("/admin");

    return { success: true };
  } catch (error) {
    console.error("Error deleting admin:", error);
    return { success: false, error: error?.message || "Failed to delete admin." };
  }
}

/**
 * READ SINGLE ADMIN
 */
export async function getAdminAction(id) {
  try {
    await dbConnect();

    const admin = await Admin.findById(id).select("-password").lean();
    if (!admin) {
      return { success: false, error: "Admin account not found." };
    }

    return { success: true, admin: JSON.parse(JSON.stringify(admin)) };
  } catch (error) {
    console.error("Error fetching admin:", error);
    return { success: false, error: error?.message || "Failed to fetch admin." };
  }
}

/**
 * READ ALL ADMINS
 */
export async function getAllAdminsAction() {
  try {
    await dbConnect();

    const admins = await Admin.find().select("-password").sort({ createdAt: -1 }).lean();
    return { success: true, admins: JSON.parse(JSON.stringify(admins)) };
  } catch (error) {
    console.error("Error fetching all admins:", error);
    return { success: false, error: error?.message || "Failed to fetch admins." };
  }
}


