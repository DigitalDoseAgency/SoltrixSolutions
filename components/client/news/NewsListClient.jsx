"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  Calendar,
  User,
  ArrowRight,
  FileText,
  Sparkles,
  BookOpen,
} from "lucide-react";
import { Input } from "@/components/ui/input";

export default function NewsListClient({ initialCaseStudies }) {
  const [searchQuery, setSearchQuery] = useState("");

  const caseStudies = useMemo(
    () => initialCaseStudies || [],
    [initialCaseStudies],
  );

  // Filtering Logic
  const filteredCaseStudies = useMemo(() => {
    if (!searchQuery.trim()) return caseStudies;
    const query = searchQuery.toLowerCase();
    return caseStudies.filter((item) => {
      return (
        item.title?.toLowerCase().includes(query) ||
        item.excerpt?.toLowerCase().includes(query) ||
        item.author?.toLowerCase().includes(query) ||
        (Array.isArray(item.tags) &&
          item.tags.some((t) => t.toLowerCase().includes(query)))
      );
    });
  }, [caseStudies, searchQuery]);

  return (
    <>
      {/* 1. HERO HEADER SECTION */}
      <section className="relative py-24 pb-6 sm:pt-28 sm:pb-10 lg:pt-36  bg-white dark:bg-zinc-900/50  ">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center flex flex-col items-center">
          {/* Heading & Subtitle */}
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-orange-600 dark:text-white uppercase mb-4">
            News
          </h1>

          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl mb-8 font-normal">
            Explore how Soltrix Solutions empowers enterprise clients through
            ServiceNow transformations, cloud architecture rescues, and digital
            automation.
          </p>

          {/* Search Bar */}
          <div className="w-full max-w-xl relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <Input
              type="text"
              placeholder="Search case studies, keywords, or topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 h-12 bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-xl text-sm focus:ring-2 focus:ring-orange-500 text-zinc-900 dark:text-white"
            />
          </div>
        </div>
      </section>
      {/* 2. CASE STUDIES GRID SECTION */}
      <section className="py-4 sm:py-8 px-6 lg:px-8 mx-auto max-w-7xl">
        {filteredCaseStudies.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredCaseStudies.map((study) => (
              <article
                key={study.id}
                className="group flex flex-col bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800/80 overflow-hidden shadow-sm hover:border-orange-500/40 dark:hover:border-orange-500/40 transition-colors duration-200"
              >
                {/* Image Container */}
                <div className="relative w-full h-48 sm:h-52  overflow-hidden">
                  {study.image ? (
                    <Image
                      src={study.image}
                      alt={study.title}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-orange-500/10 via-zinc-100 to-zinc-200 dark:from-orange-500/10 dark:via-zinc-800 dark:to-zinc-900 text-zinc-400">
                      <FileText className="w-10 h-10 mb-2 opacity-40 text-orange-500" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                        Case Study
                      </span>
                    </div>
                  )}
                  {/* Category Pill Tag */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full bg-orange-500 text-white shadow-sm">
                      Case Study
                    </span>
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Meta Info */}
                    <div className="flex items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400 mb-3">
                      <div className="flex items-center gap-1.5 font-medium">
                        <User className="w-3.5 h-3.5 text-orange-500" />
                        <span>{study.author}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-orange-500" />
                        <span>{study.date}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h2 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-white group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors duration-200 line-clamp-2 mb-2">
                      <Link href={`/blog/${study.id}`}>{study.title}</Link>
                    </h2>

                    {/* Excerpt */}
                    {study.excerpt && (
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-3 leading-relaxed mb-4">
                        {study.excerpt}
                      </p>
                    )}
                  </div>

                  {/* CTA Link */}
                  <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800/60 flex items-center justify-between">
                    <Link
                      href={`/blog/${study.id}`}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 transition-colors"
                    >
                      <span>Read Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-20 text-center bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-8">
            <BookOpen className="w-12 h-12 text-orange-500 mb-4 opacity-60" />
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">
              {searchQuery
                ? "No matching case studies found"
                : "No Case Studies Published Yet"}
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md mb-6">
              {searchQuery
                ? `We couldn't find any case studies matching "${searchQuery}". Try searching with another keyword.`
                : "Our team is actively preparing new enterprise case studies and success stories. Please check back soon!"}
            </p>
            {searchQuery ? (
              <button
                onClick={() => setSearchQuery("")}
                className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider bg-orange-500 hover:bg-orange-600 text-white rounded-xl transition-colors"
              >
                Clear Search Filter
              </button>
            ) : (
              <Link
                href="/contact"
                className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider bg-orange-500 hover:bg-orange-600 text-white rounded-xl transition-colors"
              >
                Contact Soltrix Team
              </Link>
            )}
          </div>
        )}
      </section>
    </>
  );
}
