import React from "react";
import { getPublishedBlogsAction } from "@/actions/blog";
import BlogListClient from "@/components/client/blog/BlogListClient";

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  let formattedPosts = [];

  try {
    const res = await getPublishedBlogsAction();
    if (res?.success && Array.isArray(res.blogs)) {
      const gradients = [
        "from-orange-500 to-amber-500",
        "from-cyan-500 to-emerald-500",
        "from-blue-500 to-indigo-500",
        "from-purple-500 to-pink-500",
        "from-teal-500 to-emerald-500",
      ];

      formattedPosts = res.blogs.map((b, idx) => {
        const initials = b.author
          ? b.author.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
          : "ST";
        const dateFormatted = b.publishedAt || b.createdAt
          ? new Date(b.publishedAt || b.createdAt).toLocaleDateString("en-US", {
              month: "short",
              day: "2-digit",
              year: "numeric",
            })
          : "Recent";
        const tagsList = Array.isArray(b.tags) ? b.tags : [];
        const category = tagsList[0] || "ServiceNow";

        return {
          id: String(b._id || b.id),
          title: b.title,
          excerpt: b.excerpt || "",
          category: category,
          tags: tagsList,
          date: dateFormatted,
          readTime: "5 min read",
          author: b.author || "Soltrix Team",
          authorInitials: initials,
          gradient: gradients[idx % gradients.length],
          image: b.image || "",
          featured: idx === 0,
        };
      });
    }
  } catch (err) {
    console.error("Error loading published blogs on server:", err);
  }

  return <BlogListClient initialPosts={formattedPosts} />;
}
