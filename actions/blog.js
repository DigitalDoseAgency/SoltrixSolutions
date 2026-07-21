"use server";

import dbConnect from "@/db/mongodb";
import Blog from "@/models/blog";
import { revalidatePath } from "next/cache";

// Helper to extract value from FormData or plain JS object
function getValue(data, key) {
  if (data instanceof FormData) {
    return data.get(key);
  }
  return data ? data[key] : null;
}

// Helper to parse tags from string or array
function parseTags(tagsInput) {
  if (Array.isArray(tagsInput)) return tagsInput;
  if (typeof tagsInput === "string" && tagsInput.trim()) {
    return tagsInput.split(",").map((t) => t.trim()).filter(Boolean);
  }
  return [];
}

export async function createBlogAction(data) {
  try {
    await dbConnect();

    const title = getValue(data, "title");
    const excerpt = getValue(data, "excerpt");
    const content = getValue(data, "content");
    const image = getValue(data, "image");
    const author = getValue(data, "author");
    const rawTags = getValue(data, "tags");
    const status = getValue(data, "status") || "draft";
    const publishedAt = getValue(data, "publishedAt") || (status === "published" ? new Date() : null);

    const tags = parseTags(rawTags);

    const newBlog = await Blog.create({
      title,
      excerpt,
      content,
      image,
      author,
      tags,
      status,
      publishedAt,
    });

    revalidatePath("/blog");
    revalidatePath("/admin/blog");

    return { success: true, blog: JSON.parse(JSON.stringify(newBlog)) };
  } catch (error) {
    console.error("Error creating blog:", error);
    return { success: false, error: error.message };
  }
}

export async function updateBlogAction(id, data) {
  try {
    await dbConnect();

    const title = getValue(data, "title");
    const excerpt = getValue(data, "excerpt");
    const content = getValue(data, "content");
    const image = getValue(data, "image");
    const author = getValue(data, "author");
    const rawTags = getValue(data, "tags");
    const status = getValue(data, "status");
    const publishedAt = getValue(data, "publishedAt");

    const updateData = {};
    if (title !== null && title !== undefined) updateData.title = title;
    if (excerpt !== null && excerpt !== undefined) updateData.excerpt = excerpt;
    if (content !== null && content !== undefined) updateData.content = content;
    if (image !== null && image !== undefined) updateData.image = image;
    if (author !== null && author !== undefined) updateData.author = author;
    if (rawTags !== null && rawTags !== undefined) updateData.tags = parseTags(rawTags);
    if (status !== null && status !== undefined) updateData.status = status;
    if (publishedAt !== null && publishedAt !== undefined) updateData.publishedAt = publishedAt;

    const updatedBlog = await Blog.findByIdAndUpdate(id, updateData, { new: true }).lean();

    if (!updatedBlog) {
      return { success: false, error: "Blog post not found" };
    }

    revalidatePath("/blog");
    revalidatePath(`/blog/${id}`);
    revalidatePath("/admin/blog");

    return { success: true, blog: JSON.parse(JSON.stringify(updatedBlog)) };
  } catch (error) {
    console.error("Error updating blog:", error);
    return { success: false, error: error.message };
  }
}

export async function deleteBlogAction(id) {
  try {
    await dbConnect();

    const deletedBlog = await Blog.findByIdAndDelete(id);
    if (!deletedBlog) {
      return { success: false, error: "Blog post not found" };
    }

    revalidatePath("/blog");
    revalidatePath("/admin/blog");

    return { success: true };
  } catch (error) {
    console.error("Error deleting blog:", error);
    return { success: false, error: error.message };
  }
}

export async function getBlogAction(id) {
  try {
    await dbConnect();

    const blog = await Blog.findById(id).lean();
    if (!blog) {
      return { success: false, error: "Blog post not found" };
    }

    return { success: true, blog: JSON.parse(JSON.stringify(blog)) };
  } catch (error) {
    console.error("Error fetching blog:", error);
    return { success: false, error: error.message };
  }
}

export async function getAllBlogsAction() {
  try {
    await dbConnect();

    const blogs = await Blog.find().sort({ createdAt: -1 }).lean();
    return { success: true, blogs: JSON.parse(JSON.stringify(blogs)) };
  } catch (error) {
    console.error("Error fetching all blogs:", error);
    return { success: false, error: error.message };
  }
}

export async function getPublishedBlogsAction() {
  try {
    await dbConnect();

    const blogs = await Blog.find({ status: "published" }).sort({ createdAt: -1 }).lean();
    return { success: true, blogs: JSON.parse(JSON.stringify(blogs)) };
  } catch (error) {
    console.error("Error fetching published blogs:", error);
    return { success: false, error: error.message };
  }
}