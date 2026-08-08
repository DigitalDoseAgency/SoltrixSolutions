"use server";

import dbConnect from "@/db/mongodb";
import CMS from "@/models/CMS";
import { uploadToCloudinary, deleteFromCloudinary } from "@/lib/cloudinary";
import { revalidatePath } from "next/cache";

/**
 * UPLOAD IMAGE TO CLOUDINARY FOR CMS
 */
export async function uploadCMSImageAction(
  imageInput,
  folder = "homepage_hero",
) {
  try {
    if (!imageInput) {
      return { success: false, error: "No image input provided." };
    }
    const url = await uploadToCloudinary(imageInput, folder);
    if (!url) {
      return { success: false, error: "Failed to upload image to Cloudinary." };
    }
    return { success: true, url };
  } catch (error) {
    console.error("Cloudinary upload action error:", error);
    return {
      success: false,
      error: error?.message || "Failed to upload image to Cloudinary.",
    };
  }
}

/**
 * DELETE IMAGE FROM CLOUDINARY FOR CMS
 */
export async function deleteCMSImageAction(imageUrl) {
  try {
    if (!imageUrl) {
      return { success: false, error: "No image URL provided." };
    }
    const result = await deleteFromCloudinary(imageUrl);
    return { success: true, result };
  } catch (error) {
    console.error("Cloudinary delete action error:", error);
    return {
      success: false,
      error: error?.message || "Failed to delete image from Cloudinary.",
    };
  }
}

/**
 * FETCH FULL CMS SETTINGS
 */
export async function getCMSDataAction() {
  try {
    await dbConnect();
    const doc = await CMS.findOne({ key: "cms_settings" }).lean();
    if (!doc) {
      return { success: true, data: null };
    }
    const plainData = JSON.parse(JSON.stringify(doc));
    return { success: true, data: plainData };
  } catch (error) {
    console.error("MongoDB CMS fetch error:", error);
    return {
      success: false,
      error: error?.message || "Failed to load CMS settings from database.",
    };
  }
}

/**
 * FETCH HOME PAGE CMS DATA
 */
export async function getHomePageCMSAction() {
  try {
    await dbConnect();
    const doc = await CMS.findOne({ key: "cms_settings" })
      .select(
        "heroSlides solutionsData ceoBadgeTitle ceoQuoteTitle ceoMessage feedbacks",
      )
      .lean();
    if (!doc) {
      return { success: true, data: null };
    }
    return { success: true, data: JSON.parse(JSON.stringify(doc)) };
  } catch (error) {
    console.error("MongoDB HomePage CMS fetch error:", error);
    return {
      success: false,
      error: error?.message || "Failed to load Home Page CMS.",
    };
  }
}

/**
 * FETCH ABOUT PAGE CMS DATA
 */
export async function getAboutPageCMSAction() {
  try {
    await dbConnect();
    const doc = await CMS.findOne({ key: "cms_settings" })
      .select(
        "aboutHeroHeading aboutHeroSubheading aboutTitle aboutParagraph1 aboutParagraph2 missionSteps missionText visionText coreValues",
      )
      .lean();
    if (!doc) {
      return { success: true, data: null };
    }
    return { success: true, data: JSON.parse(JSON.stringify(doc)) };
  } catch (error) {
    console.error("MongoDB AboutPage CMS fetch error:", error);
    return {
      success: false,
      error: error?.message || "Failed to load About Page CMS.",
    };
  }
}

/**
 * FETCH SERVICES PAGE CMS DATA
 */
export async function getServicesPageCMSAction() {
  try {
    await dbConnect();
    const doc = await CMS.findOne({ key: "cms_settings" })
      .select("servicesCMSData")
      .lean();
    if (!doc) {
      return { success: true, data: {} };
    }
    const data = JSON.parse(JSON.stringify(doc.servicesCMSData || {}));
    if (data && typeof data === "object") {
      Object.keys(data).forEach((key) => {
        if (data[key]?.hero) {
          delete data[key].hero.tag;
        }
        delete data[key]?.badge;
        delete data[key]?.tag;
      });
    }
    return {
      success: true,
      data,
    };
  } catch (error) {
    console.error("MongoDB ServicesPage CMS fetch error:", error);
    return {
      success: false,
      error: error?.message || "Failed to load Services Page CMS.",
    };
  }
}

function sanitizeSolutionsCMSData(data) {
  if (!data || typeof data !== "object") return {};
  const cleaned = {};
  Object.keys(data).forEach((key) => {
    const item = data[key];
    if (!item) return;
    cleaned[key] = {
      slides: (item.slides || []).map((s) => ({
        title: s.title || s.heading || "",
        description: s.description || s.desc || "",
      })),
      steps: (item.steps || []).map((s) => ({
        title: s.title || s.label || s.stepTitle || "",
        description: s.description || s.desc || "",
        image: s.image || "",
      })),
      section3Cards: (item.section3Cards || item.detailedRows || []).map(
        (c) => ({
          title: c.title || "",
          description: c.description || c.desc || "",
          tag: c.tag || "",
          image: c.image || "",
        }),
      ),
      tabs: (item.tabs || []).map((t) => ({
        title: t.title || t.menuName || "",
        description: t.description || t.desc || "",
      })),
    };
  });
  return cleaned;
}

/**
 * FETCH SOLUTIONS PAGE CMS DATA
 */
export async function getSolutionsPageCMSAction() {
  try {
    await dbConnect();
    const doc = await CMS.findOne({ key: "cms_settings" })
      .select("solutionsCMSData")
      .lean();
    if (!doc) {
      return { success: true, data: {} };
    }
    const rawData = JSON.parse(JSON.stringify(doc.solutionsCMSData || {}));
    const data = sanitizeSolutionsCMSData(rawData);
    return {
      success: true,
      data,
    };
  } catch (error) {
    console.error("MongoDB SolutionsPage CMS fetch error:", error);
    return {
      success: false,
      error: error?.message || "Failed to load Solutions Page CMS.",
    };
  }
}

/**
 * FETCH INDUSTRIES PAGE CMS DATA
 */
export async function getIndustriesPageCMSAction() {
  try {
    await dbConnect();
    const doc = await CMS.findOne({ key: "cms_settings" })
      .select("industriesCMSData")
      .lean();
    if (!doc) {
      return { success: true, data: {} };
    }
    return {
      success: true,
      data: JSON.parse(JSON.stringify(doc.industriesCMSData || {})),
    };
  } catch (error) {
    console.error("MongoDB IndustriesPage CMS fetch error:", error);
    return {
      success: false,
      error: error?.message || "Failed to load Industries Page CMS.",
    };
  }
}

/**
 * SAVE / UPDATE CMS SETTINGS
 */
export async function saveCMSAction(prevStateOrPayload, formData) {
  try {
    await dbConnect();

    let payload = {};

    if (formData instanceof FormData) {
      const rawPayload = formData.get("payload");
      if (rawPayload) {
        payload = JSON.parse(rawPayload.toString());
      } else {
        for (const [key, value] of formData.entries()) {
          try {
            payload[key] = JSON.parse(value.toString());
          } catch {
            payload[key] = value;
          }
        }
      }
    } else if (prevStateOrPayload && typeof prevStateOrPayload === "object") {
      payload = prevStateOrPayload;
    }

    // Process heroSlides image uploads to Cloudinary if they are data URLs or raw files
    if (payload && Array.isArray(payload.heroSlides)) {
      payload.heroSlides = await Promise.all(
        payload.heroSlides.map(async (slide) => {
          let imageUrl = slide.image || slide.src || "";
          if (
            imageUrl &&
            (imageUrl.startsWith("data:") || imageUrl.startsWith("blob:"))
          ) {
            imageUrl = await uploadToCloudinary(imageUrl, "homepage_hero");
          }
          return {
            ...slide,
            image: imageUrl,
          };
        }),
      );
    }

    if (
      payload &&
      payload.servicesCMSData &&
      typeof payload.servicesCMSData === "object"
    ) {
      Object.keys(payload.servicesCMSData).forEach((key) => {
        if (payload.servicesCMSData[key]?.hero) {
          delete payload.servicesCMSData[key].hero.tag;
        }
        delete payload.servicesCMSData[key]?.badge;
        delete payload.servicesCMSData[key]?.tag;
      });
    }

    if (
      payload &&
      payload.solutionsCMSData &&
      typeof payload.solutionsCMSData === "object"
    ) {
      for (const key of Object.keys(payload.solutionsCMSData)) {
        const item = payload.solutionsCMSData[key];
        if (item && Array.isArray(item.steps)) {
          item.steps = await Promise.all(
            item.steps.map(async (step) => {
              let imageUrl = step.image || "";
              if (
                imageUrl &&
                (imageUrl.startsWith("data:") || imageUrl.startsWith("blob:"))
              ) {
                imageUrl = await uploadToCloudinary(imageUrl, "solutions_steps");
              }
              return {
                ...step,
                image: imageUrl,
              };
            }),
          );
        }
      }

      payload.solutionsCMSData = sanitizeSolutionsCMSData(
        payload.solutionsCMSData,
      );
    }

    const updateData = {
      ...payload,
      key: "cms_settings",
      updatedAt: new Date(),
    };

    const doc = await CMS.findOneAndUpdate(
      { key: "cms_settings" },
      { $set: updateData },
      { new: true, upsert: true, runValidators: true },
    ).lean();

    revalidatePath("/admin/cms");
    revalidatePath("/");

    return {
      success: true,
      message: "CMS settings saved successfully!",
      data: JSON.parse(JSON.stringify(doc)),
    };
  } catch (error) {
    console.error("MongoDB CMS save error:", error);
    return {
      success: false,
      error: error?.message || "Failed to save CMS settings to database.",
    };
  }
}
