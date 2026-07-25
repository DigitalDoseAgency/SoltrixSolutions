"use server";

import dbConnect from "@/db/mongodb";
import Admin from "@/models/admin";
import { revalidatePath } from "next/cache";
import bcrypt from "bcrypt";

// Helper to extract value from FormData or plain JS object
function getValue(data, key) {
  if (data instanceof FormData) {
    return data.get(key);
  }
  return data ? data[key] : null;
}

/**
 * CREATE ADMIN
 */
export async function createAdminAction(data) {
  try {
    await dbConnect();

    const username = getValue(data, "username");
    const password = getValue(data, "password");

    if (!username || !password) {
      return { success: false, error: "Username and password are required" };
    }

    const existingAdmin = await Admin.findOne({ username });
    if (existingAdmin) {
      return { success: false, error: "Username already exists" };
    }

    // Hash the password with bcrypt (salt rounds: 10)
    const hashedPassword = await bcrypt.hash(password, 10);

    const newAdmin = await Admin.create({
      username,
      password: hashedPassword,
    });

    revalidatePath("/admin");

    const sanitizedAdmin = newAdmin.toObject();
    delete sanitizedAdmin.password;

    return { success: true, admin: JSON.parse(JSON.stringify(sanitizedAdmin)) };
  } catch (error) {
    console.error("Error creating admin:", error);
    return { success: false, error: error.message };
  }
}

/**
 * UPDATE ADMIN
 */
export async function updateAdminAction(id, data) {
  try {
    await dbConnect();

    const username = getValue(data, "username");
    const password = getValue(data, "password");

    const updateData = {};
    if (username) updateData.username = username;
    if (password) {
      updateData.password = await bcrypt.hash(password, 10);
    }

    const updatedAdmin = await Admin.findByIdAndUpdate(id, updateData, { new: true })
      .select("-password")
      .lean();

    if (!updatedAdmin) {
      return { success: false, error: "Admin not found" };
    }

    revalidatePath("/admin");

    return { success: true, admin: JSON.parse(JSON.stringify(updatedAdmin)) };
  } catch (error) {
    console.error("Error updating admin:", error);
    return { success: false, error: error.message };
  }
}

/**
 * DELETE ADMIN
 */
export async function deleteAdminAction(id) {
  try {
    await dbConnect();

    const deletedAdmin = await Admin.findByIdAndDelete(id);
    if (!deletedAdmin) {
      return { success: false, error: "Admin not found" };
    }

    revalidatePath("/admin");

    return { success: true };
  } catch (error) {
    console.error("Error deleting admin:", error);
    return { success: false, error: error.message };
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
      return { success: false, error: "Admin not found" };
    }

    return { success: true, admin: JSON.parse(JSON.stringify(admin)) };
  } catch (error) {
    console.error("Error fetching admin:", error);
    return { success: false, error: error.message };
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
    return { success: false, error: error.message };
  }
}
