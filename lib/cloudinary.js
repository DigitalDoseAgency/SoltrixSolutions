import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

/**
 * Helper to upload an image (Base64 data URL, File object, or URL) to Cloudinary
 */
export async function uploadToCloudinary(imageInput, folder = "blog_covers") {
  if (!imageInput) return "";

  // 1. If it's a Base64 data URL (e.g. data:image/png;base64,...)
  if (typeof imageInput === "string" && imageInput.startsWith("data:")) {
    const uploadResult = await cloudinary.uploader.upload(imageInput, {
      folder,
    });
    return uploadResult.secure_url;
  }

  // 2. If it's a File object from FormData
  if (
    imageInput &&
    typeof imageInput === "object" &&
    typeof imageInput.arrayBuffer === "function" &&
    imageInput.size > 0
  ) {
    const arrayBuffer = await imageInput.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const uploadResult = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        { folder },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      ).end(buffer);
    });
    return uploadResult.secure_url;
  }

  // 3. If it is already an HTTP / HTTPS URL string
  if (typeof imageInput === "string") {
    return imageInput;
  }

  return "";
}

/**
 * Helper to delete an image from Cloudinary given its URL
 */
export async function deleteFromCloudinary(imageUrl) {
  if (!imageUrl || typeof imageUrl !== "string" || !imageUrl.includes("res.cloudinary.com")) {
    return null;
  }

  try {
    const parts = imageUrl.split("/upload/");
    if (parts.length < 2) return null;

    let path = parts[1]; // e.g. "v1721721600/blog_covers/sample.png" or "blog_covers/sample.jpg"

    // Remove version prefix if present (e.g. "v1721721600/")
    path = path.replace(/^v\d+\//, "");

    // Remove file extension (e.g. ".jpg", ".png")
    const publicId = path.replace(/\.[^/.]+$/, "");

    const result = await cloudinary.uploader.destroy(publicId);
    return result;
  } catch (error) {
    console.error("Error deleting image from Cloudinary:", error);
    return null;
  }
}

export default cloudinary;