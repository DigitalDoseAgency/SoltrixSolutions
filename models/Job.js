import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    department: { type: String, required: true },
    location: { type: String, required: true },
    experience: { type: String, required: true },
    type: { type: String, required: true, default: "Full-time" },
    salary: { type: String },
    postedDate: { type: String },
    skills: [{ type: String }],
    description: { type: String },
    status: { type: String, default: "active" }, // 'active' | 'closed'
  },
  { timestamps: true, collection: "jobs" },
);

const Job = mongoose.models.Job || mongoose.model("Job", jobSchema, "jobs");

export default Job;
