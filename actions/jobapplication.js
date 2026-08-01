"use server";

import dbConnect from "@/db/mongodb";
import Job from "@/models/Job";
import JobApplication from "@/models/JobApplication";
import { revalidatePath } from "next/cache";
import fs from "fs";
import path from "path";

/**
 * Submit a job application
 */
export async function submitJobApplicationAction(payload) {
  try {
    await dbConnect();

    const {
      jobId,
      fullName,
      email,
      phone,
      gender,
      dateOfBirth,
      noticePeriod,
      linkedin,
      coverLetter,
      resumeName,
      resumeData,
    } = payload;

    if (!jobId || !fullName || !email || !phone) {
      return {
        success: false,
        error: "Missing required fields (Job ID, Name, Email, Phone).",
      };
    }

    let finalResumePath = resumeData || "";

    // Save resume file locally on server disk if provided in Base64 format
    if (
      resumeData &&
      typeof resumeData === "string" &&
      resumeData.startsWith("data:")
    ) {
      try {
        const commaIndex = resumeData.indexOf(",");
        if (commaIndex !== -1) {
          const rawBase64 = resumeData.substring(commaIndex + 1);
          const cleanBase64 = rawBase64.replace(/\s/g, "");
          const buffer = Buffer.from(cleanBase64, "base64");

          const uploadsDir = path.join(
            process.cwd(),
            "public",
            "uploads",
            "resumes"
          );
          if (!fs.existsSync(uploadsDir)) {
            fs.mkdirSync(uploadsDir, { recursive: true });
          }

          const cleanName = (resumeName || "resume")
            .toLowerCase()
            .replace(/[^a-z0-9._-]/g, "_");
          const timestamp = Date.now();
          const randomId = Math.random().toString(36).substring(2, 7);
          const savedFileName = `${timestamp}_${randomId}_${cleanName}`;
          const fullPath = path.join(uploadsDir, savedFileName);

          await fs.promises.writeFile(fullPath, buffer);
          finalResumePath = `/uploads/resumes/${savedFileName}`;
        }
      } catch (fsErr) {
        console.error(
          "Failed to save resume file locally, falling back to data string:",
          fsErr
        );
      }
    }

    const application = await JobApplication.create({
      job: jobId,
      fullName,
      email,
      phone,
      gender: gender || "Not Specified",
      dateOfBirth: dateOfBirth || "",
      noticePeriod: noticePeriod || "Immediate",
      linkedin: linkedin || "",
      coverLetter: coverLetter || "",
      resumeName: resumeName || "Resume",
      resumeData: finalResumePath,
      status: "Pending",
    });

    revalidatePath("/admin/career/applications");

    return {
      success: true,
      message: "Application submitted successfully!",
      application: JSON.parse(JSON.stringify(application)),
    };
  } catch (error) {
    console.error("MongoDB submitJobApplicationAction error:", error);
    return {
      success: false,
      error: error?.message || "Failed to submit job application.",
    };
  }
}

/**
 * Fetch all job applications for Admin
 */
export async function getAllJobApplicationsAction() {
  try {
    await dbConnect();
    const applications = await JobApplication.find()
      .populate("job")
      .sort({ createdAt: -1 })
      .lean();

    return {
      success: true,
      applications: JSON.parse(JSON.stringify(applications || [])),
    };
  } catch (error) {
    console.error("MongoDB getAllJobApplicationsAction error:", error);
    return {
      success: false,
      error: error?.message || "Failed to fetch job applications.",
      applications: [],
    };
  }
}

export async function updateJobApplicationStatusAction(id, status) {
  try {
    await dbConnect();

    let updateFields = { status, updatedAt: new Date() };

    // Delete stored resume PDF from server disk if status is updated to Rejected
    if (status === "Rejected") {
      const existingApp = await JobApplication.findById(id).lean();
      if (
        existingApp &&
        existingApp.resumeData &&
        typeof existingApp.resumeData === "string" &&
        existingApp.resumeData.startsWith("/uploads/resumes/")
      ) {
        try {
          const filePath = path.join(
            process.cwd(),
            "public",
            existingApp.resumeData
          );
          if (fs.existsSync(filePath)) {
            await fs.promises.unlink(filePath);
          }
        } catch (unlinkErr) {
          console.error("Error removing resume file on rejection:", unlinkErr);
        }
      }
      updateFields.resumeData = "";
    }

    const updated = await JobApplication.findByIdAndUpdate(
      id,
      { $set: updateFields },
      { new: true }
    )
      .populate("job")
      .lean();

    if (!updated) {
      return { success: false, error: "Application not found." };
    }

    revalidatePath("/admin/career/applications");

    return {
      success: true,
      message:
        status === "Rejected"
          ? "Application rejected & candidate resume removed from server disk."
          : `Status updated to ${status}`,
      application: JSON.parse(JSON.stringify(updated)),
    };
  } catch (error) {
    console.error("MongoDB updateJobApplicationStatusAction error:", error);
    return {
      success: false,
      error: error?.message || "Failed to update application status.",
    };
  }
}

/**
 * Delete a job application
 */
export async function deleteJobApplicationAction(id) {
  try {
    await dbConnect();

    const deleted = await JobApplication.findByIdAndDelete(id);
    if (!deleted) {
      return { success: false, error: "Application not found." };
    }

    // Clean up physical file from local server filesystem if stored locally
    if (
      deleted.resumeData &&
      typeof deleted.resumeData === "string" &&
      deleted.resumeData.startsWith("/uploads/resumes/")
    ) {
      try {
        const filePath = path.join(process.cwd(), "public", deleted.resumeData);
        if (fs.existsSync(filePath)) {
          await fs.promises.unlink(filePath);
        }
      } catch (unlinkErr) {
        console.error("Error removing resume file from disk:", unlinkErr);
      }
    }

    revalidatePath("/admin/career/applications");

    return {
      success: true,
      message: "Application deleted successfully!",
    };
  } catch (error) {
    console.error("MongoDB deleteJobApplicationAction error:", error);
    return {
      success: false,
      error: error?.message || "Failed to delete application.",
    };
  }
}

/**
 * Server Action to fetch resume file Data URL for client download
 */
export async function getResumeDownloadAction(resumePath) {
  try {
    if (!resumePath) {
      return { success: false, error: "Resume path is missing." };
    }

    // Direct Data URL or raw Base64
    if (
      resumePath.startsWith("data:") ||
      (!resumePath.startsWith("/") && !resumePath.startsWith("http"))
    ) {
      const dataUrl = resumePath.startsWith("data:")
        ? resumePath
        : `data:application/pdf;base64,${resumePath}`;
      return { success: true, dataUrl };
    }

    // Local filesystem storage
    const safeFilename = path.basename(resumePath);
    const filePath = path.join(
      process.cwd(),
      "public",
      "uploads",
      "resumes",
      safeFilename
    );

    if (!fs.existsSync(filePath)) {
      return { success: false, error: "Resume file not found on server." };
    }

    const fileBuffer = await fs.promises.readFile(filePath);
    const base64Data = fileBuffer.toString("base64");

    const ext = path.extname(safeFilename).toLowerCase();
    let mimeType = "application/pdf";
    if (ext === ".doc") mimeType = "application/msword";
    if (ext === ".docx") {
      mimeType =
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
    }

    const dataUrl = `data:${mimeType};base64,${base64Data}`;
    return { success: true, dataUrl, filename: safeFilename };
  } catch (error) {
    console.error("Error in getResumeDownloadAction:", error);
    return { success: false, error: "Failed to read resume file from server." };
  }
}
