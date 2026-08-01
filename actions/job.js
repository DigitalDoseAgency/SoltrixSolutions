"use server";

import dbConnect from "@/db/mongodb";
import Job from "@/models/Job";
import { revalidatePath } from "next/cache";

/**
 * Fetch all jobs from MongoDB (seeds default jobs if collection is empty)
 */
export async function getAllJobsAction() {
  try {
    await dbConnect();
    const jobs = await Job.find().sort({ createdAt: -1 }).lean();
    return { success: true, jobs: JSON.parse(JSON.stringify(jobs || [])) };
  } catch (error) {
    console.error("MongoDB getAllJobsAction error:", error);
    return {
      success: false,
      error: error?.message || "Failed to fetch job postings from database.",
      jobs: [],
    };
  }
}

/**
 * Fetch a single job by ID
 */
export async function getJobByIdAction(id) {
  try {
    await dbConnect();
    const mongoose = (await import("mongoose")).default;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return { success: false, error: "Invalid job ID format." };
    }
    const job = await Job.findById(id).lean();
    if (!job) {
      return { success: false, error: "Job posting not found." };
    }
    return { success: true, job: JSON.parse(JSON.stringify(job)) };
  } catch (error) {
    console.error("MongoDB getJobByIdAction error:", error);
    return { success: false, error: "Failed to fetch job details." };
  }
}

/**
 * Create a new job opening
 */
export async function createJobAction(payload) {
  try {
    await dbConnect();

    const {
      title,
      department,
      location,
      experience,
      type,
      salary,
      postedDate,
      skills,
      description,
      status,
    } = payload;

    if (!title || !department || !location) {
      return {
        success: false,
        error: "Title, Department, and Location are required.",
      };
    }

    const newJob = await Job.create({
      title,
      department,
      location,
      experience: experience || "Mid-Level",
      type: type || "Full-time",
      salary: salary || "",
      postedDate: postedDate || "Just posted",
      skills: Array.isArray(skills)
        ? skills
        : (skills || "").split(",").map((s) => s.trim()).filter(Boolean),
      description: description || "",
      status: status || "active",
    });

    revalidatePath("/admin/career");
    revalidatePath("/career");

    return {
      success: true,
      message: "Job posting created successfully!",
      job: JSON.parse(JSON.stringify(newJob)),
    };
  } catch (error) {
    console.error("MongoDB createJobAction error:", error);
    return {
      success: false,
      error: error?.message || "Failed to create job posting.",
    };
  }
}

/**
 * Update an existing job opening
 */
export async function updateJobAction(id, payload) {
  try {
    await dbConnect();

    const skillsArray = Array.isArray(payload.skills)
      ? payload.skills
      : (payload.skills || "").split(",").map((s) => s.trim()).filter(Boolean);

    const updateData = {
      ...payload,
      skills: skillsArray,
      updatedAt: new Date(),
    };

    const updatedJob = await Job.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true }
    ).lean();

    if (!updatedJob) {
      return { success: false, error: "Job posting not found for update." };
    }

    revalidatePath("/admin/career");
    revalidatePath("/career");

    return {
      success: true,
      message: "Job posting updated successfully!",
      job: JSON.parse(JSON.stringify(updatedJob)),
    };
  } catch (error) {
    console.error("MongoDB updateJobAction error:", error);
    return {
      success: false,
      error: error?.message || "Failed to update job posting.",
    };
  }
}

/**
 * Delete a job opening
 */
export async function deleteJobAction(id) {
  try {
    await dbConnect();
    const deletedJob = await Job.findByIdAndDelete(id);
    if (!deletedJob) {
      return { success: false, error: "Job posting not found." };
    }

    revalidatePath("/admin/career");
    revalidatePath("/career");

    return {
      success: true,
      message: "Job posting deleted successfully!",
    };
  } catch (error) {
    console.error("MongoDB deleteJobAction error:", error);
    return {
      success: false,
      error: error?.message || "Failed to delete job posting.",
    };
  }
}
