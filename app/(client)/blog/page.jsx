"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  ArrowRight, 
  Calendar, 
  Clock, 
  Sparkles, 
  Filter, 
  BookOpen,
  ArrowUpRight,
  Loader2
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { getPublishedBlogsAction } from "@/actions/blog";

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch published blogs directly from MongoDB
  useEffect(() => {
    async function fetchBlogs() {
      setLoading(true);
      try {
        const res = await getPublishedBlogsAction();
        if (res?.success) {
          const formatted = (res.blogs || []).map((b, idx) => {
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

            const gradients = [
              "from-orange-500 to-amber-500",
              "from-cyan-500 to-emerald-500",
              "from-blue-500 to-indigo-500",
              "from-purple-500 to-pink-500",
              "from-teal-500 to-emerald-500",
            ];

            return {
              id: b._id || b.id,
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
              featured: idx === 0, // First blog as featured
            };
          });
          setPosts(formatted);
        }
      } catch (err) {
        console.error("Error loading published blogs:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchBlogs();
  }, []);

  // Compute dynamic categories from actual published blogs
  const categories = useMemo(() => {
    const cats = new Set(["All"]);
    posts.forEach((p) => {
      if (p.category) cats.add(p.category);
    });
    return Array.from(cats);
  }, [posts]);

  // Filtering Logic
  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.author.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [posts, searchQuery, selectedCategory]);

  const featuredPost = useMemo(() => {
    return posts.find((post) => post.featured) || posts[0];
  }, [posts]);

  const regularPosts = useMemo(() => {
    if (selectedCategory !== "All" || searchQuery !== "") {
      return filteredPosts;
    }
    return filteredPosts.filter((post) => post.id !== featuredPost?.id);
  }, [filteredPosts, selectedCategory, searchQuery, featuredPost]);

  return (
    <div className="flex-1 bg-white dark:bg-zinc-950 overflow-hidden font-sans">
      
      {/* 1. HERO HEADER SECTION */}
      <section className="relative pt-24 pb-16 bg-gradient-to-b from-zinc-50 via-white to-white dark:from-zinc-950 dark:via-zinc-950 dark:to-zinc-950 border-b border-zinc-150 dark:border-zinc-900">
        
        {/* Animated background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)]" />
        
        {/* Ambient glow blobs */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl dark:bg-orange-500/5 pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl dark:bg-indigo-500/5 pointer-events-none" />

        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
          <motion.div 
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-orange-500/20 bg-orange-500/5 text-orange-600 dark:text-orange-400 font-semibold mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Sparkles className="h-4 w-4" />
            <span>Insights, Trends & Engineering</span>
          </motion.div>

          <motion.h1 
            className="text-4xl sm:text-6xl font-black tracking-tight text-zinc-900 dark:text-white leading-none mb-6 uppercase"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            The Soltrix <span className="bg-gradient-to-r from-orange-600 via-amber-500 to-orange-400 bg-clip-text text-transparent">Blog</span>
          </motion.h1>

          <motion.p 
            className="text-base sm:text-lg text-zinc-655 dark:text-zinc-400 leading-relaxed max-w-2xl mb-10 font-medium"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Stay ahead of platform architecture updates, ServiceNow rescues, workflow automation strategies, and enterprise digital transformations.
          </motion.p>

          {/* Search and Category Filtering Controls */}
          <motion.div 
            className="w-full max-w-2xl flex flex-col sm:flex-row gap-4 items-center"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-400" />
              <Input
                type="text"
                placeholder="Search articles, categories, authors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 rounded-2xl h-12 shadow-sm placeholder:text-zinc-450 text-zinc-900 dark:text-white"
              />
            </div>
          </motion.div>
          
          {/* Category Filter Pills */}
          <motion.div 
            className="flex flex-wrap gap-2.5 mt-8 justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full font-bold uppercase tracking-wider transition-all duration-200 border cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-zinc-950 text-white border-zinc-950 dark:bg-white dark:text-zinc-950 dark:border-white shadow-md"
                    : "bg-white text-zinc-655 hover:text-zinc-900 border-zinc-200 dark:bg-zinc-900/60 dark:text-zinc-400 dark:border-zinc-800 dark:hover:text-zinc-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* LOADING STATE */}
      {loading && (
        <div className="py-24 flex flex-col items-center justify-center gap-3 text-zinc-500">
          <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
          <p className="text-sm font-semibold">Loading published articles...</p>
        </div>
      )}

      {/* 2. FEATURED POST */}
      {!loading && selectedCategory === "All" && searchQuery === "" && featuredPost && (
        <section className="py-12 bg-white dark:bg-zinc-955 border-b border-zinc-150 dark:border-zinc-900">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="uppercase tracking-widest font-black text-zinc-400 dark:text-zinc-500 mb-6">Featured Article</h2>
            
            <Link href={`/blog/${featuredPost.id}`}>
              <motion.div 
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border border-zinc-200/60 dark:border-zinc-800 bg-zinc-50/30 dark:bg-zinc-900/20 rounded-[32px] overflow-hidden hover:shadow-2xl hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-350"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                {/* Visual Cover Left */}
                <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto overflow-hidden min-h-[280px]">
                  {featuredPost.image ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  ) : (
                    <>
                      <div className={`absolute inset-0 bg-gradient-to-tr ${featuredPost.gradient} opacity-90`} />
                      <div className="absolute inset-0 flex items-center justify-center p-8 text-white/10 z-1 select-none">
                        <BookOpen className="h-64 w-64 transform rotate-12" />
                      </div>
                    </>
                  )}
                  
                  <div className="absolute inset-0 bg-zinc-950/10 dark:bg-zinc-950/20" />
                  
                  {/* Float tag */}
                  <span className="absolute top-6 left-6 px-3.5 py-1.5 rounded-full font-black uppercase tracking-wider bg-white text-zinc-900 shadow-md z-10">
                    {featuredPost.category}
                  </span>
                </div>

                {/* Info Right */}
                <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 font-semibold text-zinc-450 dark:text-zinc-500">
                      <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> {featuredPost.date}</span>
                      <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {featuredPost.readTime}</span>
                    </div>

                    <h3 className="text-2xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white leading-tight group-hover:text-orange-500 transition-colors duration-200">
                      {featuredPost.title}
                    </h3>
                    
                    <p className="text-zinc-655 dark:text-zinc-400 sm:text-base leading-relaxed font-medium line-clamp-3">
                      {featuredPost.excerpt}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-zinc-200/50 dark:border-zinc-800 pt-6">
                    {/* Author block */}
                    <div className="flex items-center gap-3">
                      <div className={`h-10 w-10 rounded-xl bg-gradient-to-tr ${featuredPost.gradient} flex items-center justify-center text-white font-bold shadow-md`}>
                        {featuredPost.authorInitials}
                      </div>
                      <div>
                        <h5 className="font-bold text-zinc-900 dark:text-white leading-none">{featuredPost.author}</h5>
                        <p className="text-zinc-450 mt-1">Author</p>
                      </div>
                    </div>

                    <span className="flex items-center gap-1.5 font-bold text-orange-500 group-hover:text-orange-600 transition-colors">
                      <span>Read Article</span>
                      <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>

              </motion.div>
            </Link>
          </div>
        </section>
      )}

      {/* 3. BLOG POSTS GRID */}
      {!loading && (
        <section className="py-16 bg-white dark:bg-zinc-950">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            
            <div className="flex justify-between items-center mb-10">
              <h2 className="uppercase tracking-widest font-black text-zinc-400 dark:text-zinc-500">
                {searchQuery !== "" || selectedCategory !== "All" ? `Filtered Posts (${filteredPosts.length})` : "Latest Stories"}
              </h2>
              <div className="flex items-center gap-1 text-zinc-450 dark:text-zinc-500 font-semibold">
                <Filter className="h-4 w-4" />
                <span>Showing: {selectedCategory}</span>
              </div>
            </div>

            <AnimatePresence mode="popLayout">
              {filteredPosts.length === 0 ? (
                <motion.div 
                  className="text-center py-20 bg-zinc-50 dark:bg-zinc-900/10 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-3xl"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <BookOpen className="h-12 w-12 text-zinc-300 dark:text-zinc-700 mx-auto mb-4" />
                  <h4 className="text-lg font-bold text-zinc-900 dark:text-white mb-1">No published articles found</h4>
                  <p className="text-zinc-500">Try modifying your search or select a different category filter.</p>
                </motion.div>
              ) : (
                <motion.div 
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
                  layout
                >
                  {regularPosts.map((post) => (
                    <motion.div
                      key={post.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.5 }}
                      className="group relative flex flex-col justify-between bg-zinc-50/20 dark:bg-zinc-900/20 border border-zinc-150 dark:border-zinc-850 hover:border-zinc-250 dark:hover:border-zinc-750 rounded-3xl p-6 hover:shadow-xl transition-all duration-300 overflow-hidden"
                    >
                      <div>
                        {/* Cover Image / Gradient Header Banner */}
                        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-6 bg-zinc-100 dark:bg-zinc-800">
                          {post.image ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={post.image}
                              alt={post.title}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                              onError={(e) => {
                                e.currentTarget.style.display = "none";
                              }}
                            />
                          ) : (
                            <>
                              <div className={`absolute inset-0 bg-gradient-to-tr ${post.gradient} opacity-90`} />
                              <div className="absolute inset-0 bg-zinc-950/5 pointer-events-none" />
                            </>
                          )}
                          <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider bg-white text-zinc-900 shadow-sm z-10">
                            {post.category}
                          </span>
                        </div>

                        {/* Meta info */}
                        <div className="flex items-center gap-3 text-zinc-450 dark:text-zinc-500 mb-3 font-semibold">
                          <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {post.date}</span>
                          <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {post.readTime}</span>
                        </div>

                        {/* Header */}
                        <Link href={`/blog/${post.id}`} className="block group/link">
                          <h3 className="text-xl font-bold text-zinc-900 dark:text-white leading-tight group-hover:text-orange-500 transition-colors duration-200">
                            {post.title}
                          </h3>
                        </Link>

                        {/* Excerpt */}
                        <p className="mt-3 text-zinc-655 dark:text-zinc-400 leading-relaxed font-medium line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>

                      {/* Bottom Author Row */}
                      <div className="mt-8 pt-5 border-t border-zinc-100 dark:border-zinc-850 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className={`h-8 w-8 rounded-lg bg-gradient-to-tr ${post.gradient} flex items-center justify-center text-white font-black`}>
                            {post.authorInitials}
                          </div>
                          <div>
                            <h5 className="font-bold text-zinc-900 dark:text-white leading-none">{post.author}</h5>
                            <p className="text-zinc-450 mt-1">Author</p>
                          </div>
                        </div>

                        <Link href={`/blog/${post.id}`}>
                          <span className="h-8 w-8 rounded-full border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-450 hover:text-orange-500 hover:border-orange-500 transition-all duration-350 cursor-pointer">
                            <ArrowUpRight className="h-4 w-4" />
                          </span>
                        </Link>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      )}

    </div>
  );
}
