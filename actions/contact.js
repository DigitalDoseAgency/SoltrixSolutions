"use server";

import dbConnect from "@/db/mongodb";
import Contact from "@/models/contact";
import { revalidatePath } from "next/cache";

export async function createContactAction(data) {
  try {
    await dbConnect();

    let name = "";
    let email = "";
    let phone = "";
    let subject = "General Inquiry";
    let message = "";

    if (data instanceof FormData) {
      name = data.get("name") || "";
      email = data.get("email") || "";
      phone = data.get("phone") || "";
      subject = data.get("subject") || "General Inquiry";
      message = data.get("message") || "";
    } else if (data && typeof data === "object") {
      name = data.name || (data.firstName ? `${data.firstName} ${data.lastName || ""}`.trim() : "");
      email = data.email || "";
      phone = data.phone || "";
      subject = data.subject || (data.company ? `Inquiry from ${data.company}` : "General Inquiry");
      message = data.message || (data.company ? `Newsletter / Contact submission from ${data.company}` : "");
    }

    if (!name || !email) {
      return { success: false, error: "Name and email are required." };
    }

    if (!message) {
      message = `Inquiry received for ${subject}.`;
    }

    const newContact = await Contact.create({
      name,
      email,
      phone,
      subject,
      message,
      status: "unread",
    });

    revalidatePath("/admin/queries");
    revalidatePath("/admin");

    return { success: true, contact: JSON.parse(JSON.stringify(newContact)) };
  } catch (error) {
    console.error("Error creating contact query:", error);
    return { success: false, error: error.message };
  }
}

export async function getAllContactsAction() {
  try {
    await dbConnect();

    const queries = await Contact.find().sort({ createdAt: -1 }).lean();
    return { success: true, queries: JSON.parse(JSON.stringify(queries)) };
  } catch (error) {
    console.error("Error fetching contact queries:", error);
    return { success: false, error: error.message };
  }
}

export async function updateContactStatusAction(id, status) {
  try {
    await dbConnect();

    const updated = await Contact.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).lean();

    if (!updated) {
      return { success: false, error: "Contact query not found" };
    }

    revalidatePath("/admin/queries");
    revalidatePath("/admin");

    return { success: true, contact: JSON.parse(JSON.stringify(updated)) };
  } catch (error) {
    console.error("Error updating contact query status:", error);
    return { success: false, error: error.message };
  }
}

export async function deleteContactAction(id) {
  try {
    await dbConnect();

    const deleted = await Contact.findByIdAndDelete(id);
    if (!deleted) {
      return { success: false, error: "Contact query not found" };
    }

    revalidatePath("/admin/queries");
    revalidatePath("/admin");

    return { success: true };
  } catch (error) {
    console.error("Error deleting contact query:", error);
    return { success: false, error: error.message };
  }
}
