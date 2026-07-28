"use server";

import dbConnect from "@/db/mongodb";
import CompanyDetails from "@/models/CompanyDetails";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { revalidatePath } from "next/cache";

// Helper to extract value from FormData or plain JS object
function getValue(data, key) {
  if (!data) return null;
  if (data instanceof FormData) {
    return data.get(key);
  }
  return data[key] !== undefined ? data[key] : null;
}

/**
 * Fetch Company Details from MongoDB
 */
export async function getCompanyDetailsAction() {
  try {
    await dbConnect();
    const doc = await CompanyDetails.findOne().lean();
    if (!doc) {
      return { success: true, data: null };
    }
    return { success: true, data: JSON.parse(JSON.stringify(doc)) };
  } catch (error) {
    console.error("MongoDB CompanyDetails fetch error:", error);
    return {
      success: false,
      error: error?.message || "Failed to fetch company details from database.",
    };
  }
}

/**
 * Save / Update Company Details in MongoDB
 */
export async function saveCompanyDetailsAction(payload) {
  try {
    await dbConnect();

    // If payload contains team array, process Cloudinary uploads for any team member images
    if (payload && Array.isArray(payload.team)) {
      const processedTeam = await Promise.all(
        payload.team.map(async (member) => {
          let imageUrl = member.image || "";
          if (member.image) {
            imageUrl = await uploadToCloudinary(member.image, "team_members");
          }
          return {
            ...member,
            image: imageUrl,
          };
        }),
      );
      payload.team = processedTeam;
    }

    const updateData = {
      ...payload,
      updatedAt: new Date(),
    };

    const doc = await CompanyDetails.findOneAndUpdate(
      {},
      { $set: updateData },
      { new: true, upsert: true, runValidators: true },
    ).lean();

    revalidatePath("/admin/company-details");
    revalidatePath("/about");
    revalidatePath("/contact");
    revalidatePath("/");

    return {
      success: true,
      message: "Company details saved successfully to MongoDB!",
      data: JSON.parse(JSON.stringify(doc)),
    };
  } catch (error) {
    console.error("MongoDB CompanyDetails save error:", error);
    return {
      success: false,
      error: error?.message || "Failed to save company details to database.",
    };
  }
}

/**
 * ADD TEAM MEMBER WITH CLOUDINARY IMAGE UPLOAD
 * Supports FormData as well as plain JavaScript objects.
 */
export async function addTeamMemberAction(data) {
  try {
    await dbConnect();

    const name = getValue(data, "name");
    const role = getValue(data, "role");
    const bio = getValue(data, "bio");
    const rawImage =
      getValue(data, "image") ||
      getValue(data, "file") ||
      getValue(data, "avatar");

    if (!name && !role) {
      return {
        success: false,
        error: "Team member name and role are required.",
      };
    }

    // Upload image to Cloudinary folder 'team_members'
    let imageUrl = "";
    if (rawImage) {
      imageUrl = await uploadToCloudinary(rawImage, "team_members");
    }

    const newMember = {
      name: name || "",
      role: role || "",
      bio: bio || "",
      image: imageUrl || "",
    };

    const doc = await CompanyDetails.findOneAndUpdate(
      {},
      { $push: { team: newMember } },
      { new: true, upsert: true, runValidators: true },
    ).lean();

    revalidatePath("/admin/company-details");
    revalidatePath("/about");
    revalidatePath("/");

    return {
      success: true,
      message: "Team member added successfully with Cloudinary image!",
      member: newMember,
      data: JSON.parse(JSON.stringify(doc)),
    };
  } catch (error) {
    console.error("Error adding team member to Cloudinary & MongoDB:", error);
    return {
      success: false,
      error: error?.message || "Failed to add team member.",
    };
  }
}

/**
 * DELETE TEAM MEMBER BY ID OR INDEX
 */
export async function deleteTeamMemberAction(memberId) {
  try {
    await dbConnect();

    const doc = await CompanyDetails.findOneAndUpdate(
      {},
      { $pull: { team: { _id: memberId } } },
      { new: true },
    ).lean();

    revalidatePath("/admin/company-details");
    revalidatePath("/about");
    revalidatePath("/");

    return {
      success: true,
      message: "Team member deleted successfully!",
      data: JSON.parse(JSON.stringify(doc)),
    };
  } catch (error) {
    console.error("Error deleting team member:", error);
    return {
      success: false,
      error: error?.message || "Failed to delete team member.",
    };
  }
}

export async function getAllTeamMembersAction() {
  try {
    await dbConnect();
    const doc = await CompanyDetails.findOne().lean();
    if (!doc) {
      return { success: true, data: [] };
    }
    return { success: true, data: JSON.parse(JSON.stringify(doc.team || [])) };
  } catch (error) {
    console.error("Error fetching team members:", error);
    return {
      success: false,
      error: error?.message || "Failed to fetch team members.",
    };
  }
}
