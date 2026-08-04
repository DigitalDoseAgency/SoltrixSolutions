import mongoose from "mongoose";

// Purge cached JobApplication model in Next.js development server for clean schema re-compilation
if (mongoose.models && mongoose.models.JobApplication) {
  delete mongoose.models.JobApplication;
}

const jobApplicationSchema = new mongoose.Schema(
  {
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
    },
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    gender: { type: String, required: true },
    dateOfBirth: { type: String, required: true },
    noticePeriod: { type: String, required: true },
    linkedin: { type: String, default: "" },
    coverLetter: { type: String, default: "" },
    resumeName: { type: String, required: true },
    resumeData: { type: String }, // Base64 file representation or URL
    status: {
      type: String,
      default: "Pending",
      enum: ["Pending", "Shortlisted", "Rejected", "Hired"],
    },
  },
  { timestamps: true, strict: false }
);

const JobApplication =
  mongoose.models.JobApplication ||
  mongoose.model("JobApplication", jobApplicationSchema);

export default JobApplication;
