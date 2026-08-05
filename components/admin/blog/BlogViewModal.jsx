"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { parseMarkdown } from "@/lib/markdown";
import { X, Calendar, User, Tag, ExternalLink, Edit3 } from "lucide-react";

export default function BlogViewModal({ blog, onClose, onEdit }) {
  if (!blog) return null;

  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    try {
      return new Date(dateStr).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  const getStatusBadge = (status) => {
    const s = (status || "").toLowerCase();
    switch (s) {
      case "published":
        return "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800";
      case "draft":
        return "bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border-amber-300 dark:border-amber-800";
      case "archived":
        return "bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-300 border-zinc-300 dark:border-zinc-700";
      default:
        return "bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-300";
    }
  };

  const tagsList = Array.isArray(blog.tags)
    ? blog.tags
    : typeof blog.tags === "string"
      ? blog.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
      : [];

  const keyId = blog._id;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div
        className="relative bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden text-zinc-900 dark:text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50">
          <div className="flex items-center gap-3">
            <span
              className={`px-3 py-0.5  font-semibold rounded-full border capitalize ${getStatusBadge(
                blog.status,
              )}`}
            >
              {blog.status || "Draft"}
            </span>
            <span className="px-2.5 py-0.5 font-semibold text-xs rounded-md bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 capitalize">
              {blog.tag}
            </span>
            <span className=" text-zinc-500 dark:text-zinc-400 font-mono">
              ID: {keyId}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
          {/* Article Title */}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-snug">
            {blog.title}
          </h1>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-4  sm: text-zinc-600 dark:text-zinc-400 border-b border-zinc-200 dark:border-zinc-800 pb-4">
            <div className="flex items-center gap-1.5 font-medium">
              <User className="w-4 h-4 text-orange-500" />
              <span>{blog.author || "Soltrix Team"}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-orange-500" />
              <span>{formatDate(blog.publishedAt || blog.createdAt)}</span>
            </div>
          </div>

          {/* Featured Image */}
          {blog.image && (
            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden my-4 border border-zinc-200 dark:border-zinc-800">
              <Image
                src={blog.image}
                alt={blog.title}
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, 600px"
                className="object-cover"
              />
            </div>
          )}

          {/* Excerpt */}
          {blog.excerpt && (
            <div className="p-4 rounded-xl bg-orange-500/5 border border-orange-500/20 text-zinc-700 dark:text-zinc-300 italic  sm:text-base leading-relaxed">
              <strong className="not-italic text-orange-600 dark:text-orange-400 font-bold block mb-1">
                Summary / Excerpt:
              </strong>
              {blog.excerpt}
            </div>
          )}

          {/* Tags */}
          {tagsList.length > 0 && (
            <div className="flex items-center gap-2 flex-wrap">
              <Tag className="w-4 h-4 text-zinc-400" />
              {tagsList.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1  font-medium rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Main Article Content */}
          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
            <h3 className=" font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-4">
              Article Content Preview
            </h3>
            <div
              className="prose dark:prose-invert max-w-none text-zinc-800 dark:text-zinc-200 leading-relaxed  sm:text-base space-y-4"
              dangerouslySetInnerHTML={{
                __html: parseMarkdown(blog.content || "*No content provided.*"),
              }}
            />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="cursor-pointer gap-1.5"
              onClick={() => {
                onClose();
                if (onEdit) onEdit(blog);
              }}
            >
              <Edit3 className="w-4 h-4" />
              Edit Article
            </Button>

            <Button
              variant="default"
              size="sm"
              className="bg-orange-600 hover:bg-orange-700 text-white cursor-pointer gap-1.5"
              asChild
            >
              <Link
                href={`/blog/${keyId}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="w-4 h-4" />
                Open Public Page
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
