import mongoose from "mongoose";

const cmsSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "cms_settings",
      unique: true,
    },
    // Home Page CMS
    heroSlides: { type: mongoose.Schema.Types.Mixed, default: [] },
    solutionsData: { type: mongoose.Schema.Types.Mixed, default: [] },
    ceoBadgeTitle: { type: String, default: "" },
    ceoQuoteTitle: { type: String, default: "" },
    ceoMessage: { type: String, default: "" },
    feedbacks: { type: mongoose.Schema.Types.Mixed, default: [] },

    // About Page CMS
    aboutHeroHeading: { type: String, default: "" },
    aboutHeroSubheading: { type: String, default: "" },
    aboutTitle: { type: String, default: "" },
    aboutParagraph1: { type: String, default: "" },
    aboutParagraph2: { type: String, default: "" },
    missionSteps: { type: mongoose.Schema.Types.Mixed, default: [] },
    missionText: { type: String, default: "" },
    visionText: { type: String, default: "" },
    coreValues: { type: mongoose.Schema.Types.Mixed, default: [] },

    // Services Page CMS
    servicesCMSData: { type: mongoose.Schema.Types.Mixed, default: {} },

    // Solutions Page CMS
    solutionsCMSData: { type: mongoose.Schema.Types.Mixed, default: {} },

    // Industries Page CMS
    industriesCMSData: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true, strict: false },
);

const CMS = mongoose.models.CMS || mongoose.model("CMS", cmsSchema);

export default CMS;
