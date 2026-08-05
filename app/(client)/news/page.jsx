import React from "react";
import { getPublishedCaseStudiesAction } from "@/actions/blog";
import NewsListClient from "@/components/client/news/NewsListClient";

export const metadata = {
  title: "Case Studies & News | Soltrix Solutions",
  description: "Explore enterprise ServiceNow transformations, case studies, and engineering success stories from Soltrix Solutions.",
};

export const dynamic = "force-dynamic";

export default async function NewsPage() {
  let formattedCaseStudies = [];

  try {
    const res = await getPublishedCaseStudiesAction();
    if (res?.success && Array.isArray(res.blogs)) {
      formattedCaseStudies = res.blogs.map((b) => {
        const dateFormatted = b.publishedAt || b.createdAt
          ? new Date(b.publishedAt || b.createdAt).toLocaleDateString("en-US", {
              month: "short",
              day: "2-digit",
              year: "numeric",
            })
          : "Recent";
        const tagsList = Array.isArray(b.tags) ? b.tags : [];

        return {
          id: String(b._id || b.id),
          title: b.title,
          excerpt: b.excerpt || "",
          tags: tagsList,
          date: dateFormatted,
          author: b.author || "Soltrix Team",
          image: b.image || "",
        };
      });
    }
  } catch (err) {
    console.error("Error loading published case studies on server:", err);
  }

  return <NewsListClient initialCaseStudies={formattedCaseStudies} />;
}
