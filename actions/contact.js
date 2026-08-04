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
    let subject = "";
    let message = "";

    if (data instanceof FormData) {
      name = data.get("name");
      email = data.get("email");
      phone = data.get("phone");
      subject = data.get("subject");
      message = data.get("message");
    } else if (data && typeof data === "object") {
      name =
        data.name ||
        (data.firstName
          ? `${data.firstName} ${data.lastName || ""}`.trim()
          : "");
      email = data.email;
      phone = data.phone;
      subject = data.subject;
      message = data.message;
    }

    if (!name || !email) {
      return { success: false, error: "Name and email are required." };
    }

    const newContact = await Contact.create({
      name,
      email,
      phone,
      tag: "ContactUs",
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

/**
 * Server action to create a Contact entry specifically from CTA form submission
 */
export async function createCTAContactAction(data) {
  try {
    await dbConnect();

    let name = "";
    let email = "";
    let company = "";

    if (data instanceof FormData) {
      name = data.get("name");
      email = data.get("email");
      company = data.get("company");
    } else if (data && typeof data === "object") {
      name = data.name;
      email = data.email;
      company = data.company;
    }

    if (!name || !email) {
      return { success: false, error: "Name and email are required." };
    }

    const newContact = await Contact.create({
      name,
      email,
      company,
      tag: "CTAForm",
      status: "unread",
    });

    revalidatePath("/admin/queries");
    revalidatePath("/admin");

    return { success: true, contact: JSON.parse(JSON.stringify(newContact)) };
  } catch (error) {
    console.error("Error creating CTA contact query:", error);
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
      { new: true },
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

/**
 * Server action to create a Contact entry specifically from Demo Request form submission
 */
export async function createDemoRequestAction(data) {
  try {
    await dbConnect();

    let firstName = "";
    let lastName = "";
    let email = "";
    let company = "";
    let phone = "";
    let comments = "";

    if (data instanceof FormData) {
      firstName = data.get("firstName") || "";
      lastName = data.get("lastName") || "";
      email = data.get("email") || "";
      company = data.get("company") || "";
      phone = data.get("phone") || "";
      comments = data.get("comments") || "";
    } else if (data && typeof data === "object") {
      firstName = data.firstName || "";
      lastName = data.lastName || "";
      email = data.email || "";
      company = data.company || "";
      phone = data.phone || "";
      comments = data.comments || "";
    }

    const name = `${firstName} ${lastName}`.trim();

    if (!firstName || !email) {
      return { success: false, error: "First name and email are required." };
    }

    const newContact = await Contact.create({
      name: name || "Anonymous Demo Request",
      email,
      phone,
      company,
      tag: "DemoRequest",
      subject: "Request for Product Demo",
      message: comments,
      status: "unread",
    });

    revalidatePath("/admin/queries");
    revalidatePath("/admin");

    return { success: true, contact: JSON.parse(JSON.stringify(newContact)) };
  } catch (error) {
    console.error("Error creating demo request:", error);
    return { success: false, error: error.message };
  }
}
