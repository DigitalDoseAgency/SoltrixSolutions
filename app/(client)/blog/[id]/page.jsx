"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  BookOpen,
  Share2,
  ChevronRight,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { parseMarkdown } from "@/lib/markdown";
import { getBlogAction, getPublishedBlogsAction } from "@/actions/blog";

export default function BlogPostPage() {
  const params = useParams();
  const rawId = params?.id;

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPost() {
      if (!rawId) return;
      setLoading(true);
      try {
        // Try fetching single blog by ID
        const res = await getBlogAction(rawId);
        if (res?.success && res.blog) {
          const b = res.blog;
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

          setPost({
            id: b._id || b.id,
            title: b.title,
            excerpt: b.excerpt || "",
            content: b.content || "",
            category: category,
            date: dateFormatted,
            readTime: "5 min read",
            author: b.author || "Soltrix Team",
            authorInitials: initials,
            gradient: "from-cyan-500 to-emerald-500",
            image: b.image || "",
          });
        } else {
          // Fallback to fetch all published blogs if string ID vs numeric mismatch
          const allRes = await getPublishedBlogsAction();
          if (allRes?.success && allRes.blogs?.length > 0) {
            const found = allRes.blogs.find(
              (b) => String(b._id) === String(rawId) || String(b.id) === String(rawId)
            ) || allRes.blogs[0];

            const initials = found.author
              ? found.author.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
              : "ST";
            const dateFormatted = found.publishedAt || found.createdAt
              ? new Date(found.publishedAt || found.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "2-digit",
                  year: "numeric",
                })
              : "Recent";
            const tagsList = Array.isArray(found.tags) ? found.tags : [];
            const category = tagsList[0] || "ServiceNow";

            setPost({
              id: found._id || found.id,
              title: found.title,
              excerpt: found.excerpt || "",
              content: found.content || "",
              category: category,
              date: dateFormatted,
              readTime: "5 min read",
              author: found.author || "Soltrix Team",
              authorInitials: initials,
              gradient: "from-cyan-500 to-emerald-500",
              image: found.image || "",
            });
          }
        }
      } catch (err) {
        console.error("Error fetching blog post details:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchPost();
  }, [rawId]);

  if (loading) {
    return (
      <div className="flex-1 bg-white dark:bg-zinc-950 min-h-screen flex flex-col items-center justify-center gap-3 text-zinc-500">
        <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
        <p className="text-sm font-semibold">Loading article details...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="flex-1 bg-white dark:bg-zinc-950 min-h-screen flex flex-col items-center justify-center p-8 text-center">
        <BookOpen className="w-12 h-12 text-zinc-300 dark:text-zinc-700 mb-4" />
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">Article Not Found</h2>
        <p className="text-zinc-500 mb-6 max-w-md">
          The requested article could not be located in the database.
        </p>
        <Link href="/blog">
          <Button className="bg-orange-600 hover:bg-orange-700 text-white rounded-full px-6">
            Back to All Articles
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-white dark:bg-zinc-950 overflow-hidden font-sans">
      <section className="relative pt-32 pb-20 bg-gradient-to-b from-zinc-50 via-white to-white dark:from-zinc-950 dark:via-zinc-950 dark:to-zinc-950 border-b border-zinc-150 dark:border-zinc-900">
        
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808007_1px,transparent_1px),linear-gradient(to_bottom,#80808007_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)]" />

        <div className="mx-auto max-w-4xl px-6 relative z-10">
          
          {/* Back button */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-zinc-450 hover:text-orange-500 transition-colors mb-8 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Blog</span>
          </Link>

          {/* Category Badge */}
          <div className="flex items-center gap-3.5 mb-6">
            <span className="px-3.5 py-1 rounded-full font-black uppercase tracking-wider bg-orange-100/80 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300">
              {post.category}
            </span>
            <div className="flex items-center gap-1.5 text-zinc-450 dark:text-zinc-500 font-semibold">
              <Calendar className="h-3.5 w-3.5" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-1.5 text-zinc-450 dark:text-zinc-500 font-semibold">
              <Clock className="h-3.5 w-3.5" />
              <span>{post.readTime}</span>
            </div>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl font-black text-zinc-900 dark:text-white uppercase leading-tight tracking-tight mb-8">
            {post.title}
          </h1>

          {/* Author Block Header */}
          <div className="flex items-center justify-between border-y border-zinc-200/50 dark:border-zinc-800/80 py-6 mb-12">
            <div className="flex items-center gap-3">
              <div className={`h-11 w-11 rounded-xl bg-gradient-to-tr ${post.gradient} flex items-center justify-center text-white text-base font-bold shadow-md`}>
                {post.authorInitials}
              </div>
              <div>
                <h5 className="font-bold text-zinc-900 dark:text-white leading-none">{post.author}</h5>
                <p className="text-zinc-450 mt-1">Lead Architect / Advisor</p>
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              className="rounded-xl gap-1.5 font-bold uppercase tracking-wider bg-white/40 dark:bg-zinc-950/40 border-zinc-200 dark:border-zinc-800 hover:scale-105 transition-all cursor-pointer"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>Share</span>
            </Button>
          </div>

          {/* Editorial Cover Image */}
          <div className="relative w-full aspect-[21/9] rounded-[32px] overflow-hidden mb-12 border border-zinc-200/50 dark:border-zinc-800/50 shadow-lg bg-zinc-100 dark:bg-zinc-900">
            {post.image ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            ) : (
              <>
                <div className={`absolute inset-0 bg-gradient-to-tr ${post.gradient} opacity-90`} />
                <div className="absolute inset-0 flex items-center justify-center text-white/5 select-none z-1">
                  <BookOpen className="h-44 w-44" />
                </div>
              </>
            )}
          </div>

          {/* Main Article Content (Markdown formatted) */}
          <div
            className="prose prose-zinc dark:prose-invert max-w-none prose-headings:font-black prose-headings:uppercase prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-p:text-zinc-655 dark:prose-p:text-zinc-350 prose-p:leading-relaxed prose-p:mb-6 prose-blockquote:border-l-4 prose-blockquote:border-orange-500 prose-blockquote:pl-6 prose-blockquote:italic prose-blockquote:font-semibold prose-blockquote:my-8 text-zinc-850 dark:text-zinc-200"
            dangerouslySetInnerHTML={{ __html: parseMarkdown(post.content) }}
          />

          {/* Bottom Call to action back to blog */}
          <div className="mt-16 pt-8 border-t border-zinc-200/50 dark:border-zinc-800/80 text-center flex flex-col items-center">
            <span className="uppercase tracking-widest font-black text-orange-500 dark:text-orange-400 block mb-4">
              Continue Reading
            </span>
            <Link href="/blog">
              <Button
                size="lg"
                className="bg-zinc-950 text-white hover:bg-zinc-900 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100 rounded-full px-8 py-5.5 font-bold uppercase tracking-wider shadow-lg hover:scale-105 transition-all duration-200 gap-1.5 cursor-pointer"
              >
                <span>View More Articles</span>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
