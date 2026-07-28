import mongoose from "mongoose";

// Purge cached CompanyDetails model in Next.js development server for clean schema re-compilation
if (mongoose.models && mongoose.models.CompanyDetails) {
  delete mongoose.models.CompanyDetails;
}

const companyDetailsSchema = new mongoose.Schema(
  {
    supportEmail: { type: String },
    phoneNumber: { type: String },
    address1: { type: String },
    address2: { type: String },
    linkedinUrl: { type: String },
    twitterUrl: { type: String },
    facebookUrl: { type: String },
    instagramUrl: { type: String },
    youtubeUrl: { type: String },
    team: [
      {
        name: { type: String },
        role: { type: String },
        bio: { type: String },
        image: { type: String },
      },
    ],
  },
  { timestamps: true, strict: false }
);

const CompanyDetails =
  mongoose.models.CompanyDetails ||
  mongoose.model("CompanyDetails", companyDetailsSchema);

export default CompanyDetails;
