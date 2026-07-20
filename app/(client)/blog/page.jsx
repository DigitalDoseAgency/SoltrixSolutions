"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  ArrowRight, 
  Calendar, 
  Clock, 
  User, 
  Sparkles, 
  Filter, 
  BookOpen,
  ArrowUpRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const categories = ["All", "ServiceNow", "Automation", "Case Studies", "Trends"];

const posts = [
  {
    id: 7,
    title: "MassGeneral Brigham: 70% of a Stalled Project, Delivered in Half the Time",
    excerpt: "When MassGeneral Brigham's ServiceNow rollout stalled under another vendor, Soltrix stepped in mid-project to deliver 70% of the remaining scope in half the time, turning a rescue mission into an ongoing 6+ year partnership.",
    category: "Case Studies",
    date: "July 20, 2026",
    readTime: "6 min read",
    author: "Soltrix Team",
    authorInitials: "ST",
    gradient: "from-cyan-500 to-emerald-500",
    featured: true
  },
  {
    id: 1,
    title: "ServiceNow Upgrades: Bypassing Migration Risks in 2026",
    excerpt: "Bypass standard platform migration pitfalls. Learn how we successfully transition 70,500+ seats ahead of schedule with zero operational downtime.",
    category: "ServiceNow",
    date: "July 10, 2026",
    readTime: "5 min read",
    author: "Kalyan Pamula",
    authorInitials: "KP",
    gradient: "from-orange-500 to-amber-500",
    featured: false
  },
  {
    id: 2,
    title: "Intelligent Workflows: How Automation Saves Millions",
    excerpt: "Discover the hidden administrative friction in enterprise routing and how modern automation tools route workflows seamlessly.",
    category: "Automation",
    date: "July 05, 2026",
    readTime: "7 min read",
    author: "Dr. Mohan Venkataramana",
    authorInitials: "MV",
    gradient: "from-blue-500 to-indigo-500",
    featured: false
  },
  {
    id: 3,
    title: "The Rise of App Engine: Custom Portals Teams Love Using",
    excerpt: "Why custom applications built on ServiceNow App Engine eliminate manual busywork and cut deployment time in half with zero legacy debt.",
    category: "Case Studies",
    date: "June 28, 2026",
    readTime: "4 min read",
    author: "Waleed Salha",
    authorInitials: "WS",
    gradient: "from-purple-500 to-pink-500",
    featured: false
  },
  {
    id: 4,
    title: "Securing Multi-Tenant Enterprise Workspaces at Scale",
    excerpt: "Security standards for multi-tenant integrations. How to structure platform architectures expecting rapid scalability and data separation.",
    category: "Trends",
    date: "June 15, 2026",
    readTime: "6 min read",
    author: "Raghu Nandan",
    authorInitials: "RN",
    gradient: "from-teal-500 to-emerald-500",
    featured: false
  },
  {
    id: 5,
    title: "ServicePortals: Designing Consumer-Grade UX for IT Operations",
    excerpt: "Elevating the employee portal experience. How strategic frontend designs boost user adoption rates for 70k+ seats on day one.",
    category: "ServiceNow",
    date: "May 30, 2026",
    readTime: "5 min read",
    author: "Kalyan Pamula",
    authorInitials: "KP",
    gradient: "from-rose-500 to-orange-500",
    featured: false
  },
  {
    id: 6,
    title: "From Legacy Databases to ServiceNow: An Executive Checklist",
    excerpt: "Step-by-step framework to evaluate legacy bottlenecks, protect critical data, and ensure team capability handover.",
    category: "Case Studies",
    date: "May 12, 2026",
    readTime: "8 min read",
    author: "Gary Dockham",
    authorInitials: "GD",
    gradient: "from-cyan-500 to-blue-500",
    featured: false
  }
];

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Filtering Logic
  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            post.author.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const featuredPost = useMemo(() => {
    return posts.find(post => post.featured);
  }, []);

  const regularPosts = useMemo(() => {
    return filteredPosts.filter(post => !post.featured || selectedCategory !== "All");
  }, [filteredPosts, selectedCategory]);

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
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-orange-500/20 bg-orange-500/5 text-orange-600 dark:text-orange-400  font-semibold mb-6"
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
            className="text-base sm:text-lg text-zinc-650 dark:text-zinc-400 leading-relaxed max-w-2xl mb-10 font-medium"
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
                className="pl-12 border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 rounded-2xl h-12  shadow-sm placeholder:text-zinc-450 text-zinc-900 dark:text-white"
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
                className={`px-5 py-2 rounded-full  font-bold uppercase tracking-wider transition-all duration-200 border ${
                  selectedCategory === cat
                    ? "bg-zinc-950 text-white border-zinc-950 dark:bg-white dark:text-zinc-950 dark:border-white shadow-md"
                    : "bg-white text-zinc-650 hover:text-zinc-900 border-zinc-200 dark:bg-zinc-900/60 dark:text-zinc-400 dark:border-zinc-800 dark:hover:text-zinc-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 2. FEATURED POST - Displays only when search and category is 'All' */}
      {selectedCategory === "All" && searchQuery === "" && featuredPost && (
        <section className="py-12 bg-white dark:bg-zinc-955 border-b border-zinc-150 dark:border-zinc-900">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className=" uppercase tracking-widest font-black text-zinc-400 dark:text-zinc-500 mb-6">Featured Article</h2>
            
            <Link href={`/blog/${featuredPost.id}`}>
              <motion.div 
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border border-zinc-200/60 dark:border-zinc-800 bg-zinc-50/30 dark:bg-zinc-900/20 rounded-[32px] overflow-hidden hover:shadow-2xl hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-350"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                {/* Visual Cover Left */}
                <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-tr ${featuredPost.gradient} opacity-90`} />
                  
                  {/* Abstract graphic inside featured cover */}
                  <div className="absolute inset-0 flex items-center justify-center p-8 text-white/10 z-1 select-none">
                    <BookOpen className="h-64 w-64 transform rotate-12" />
                  </div>
                  
                  <div className="absolute inset-0 bg-zinc-950/10 dark:bg-zinc-950/20" />
                  
                  {/* Float tag */}
                  <span className="absolute top-6 left-6 px-3.5 py-1.5 rounded-full  font-black uppercase tracking-wider bg-white text-zinc-900 shadow-md">
                    {featuredPost.category}
                  </span>
                </div>

                {/* Info Right */}
                <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4  font-semibold text-zinc-450 dark:text-zinc-500">
                      <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> {featuredPost.date}</span>
                      <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {featuredPost.readTime}</span>
                    </div>

                    <h3 className="text-2xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white leading-tight group-hover:text-orange-500 transition-colors duration-200">
                      {featuredPost.title}
                    </h3>
                    
                    <p className="text-zinc-650 dark:text-zinc-400  sm:text-base leading-relaxed font-medium">
                      {featuredPost.excerpt}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-zinc-200/50 dark:border-zinc-800 pt-6">
                    {/* Author block */}
                    <div className="flex items-center gap-3">
                      <div className={`h-10 w-10 rounded-xl bg-gradient-to-tr ${featuredPost.gradient} flex items-center justify-center text-white  font-bold shadow-md`}>
                        {featuredPost.authorInitials}
                      </div>
                      <div>
                        <h5 className="font-bold text-zinc-900 dark:text-white  leading-none">{featuredPost.author}</h5>
                        <p className=" text-zinc-450 mt-1">Author</p>
                      </div>
                    </div>

                    <span className="flex items-center gap-1.5  font-bold text-orange-500 group-hover:text-orange-600 transition-colors">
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
      <section className="py-16 bg-white dark:bg-zinc-950">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          
          <div className="flex justify-between items-center mb-10">
            <h2 className=" uppercase tracking-widest font-black text-zinc-400 dark:text-zinc-500">
              {searchQuery !== "" || selectedCategory !== "All" ? `Filtered Posts (${filteredPosts.length})` : "Latest Stories"}
            </h2>
            <div className="flex items-center gap-1  text-zinc-450 dark:text-zinc-500 font-semibold">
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
                <h4 className="text-lg font-bold text-zinc-900 dark:text-white mb-1">No articles found</h4>
                <p className=" text-zinc-500">Try modifying your search or select a different category filter.</p>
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
                      {/* Gradient Header Banner */}
                      <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-6">
                        <div className={`absolute inset-0 bg-gradient-to-tr ${post.gradient} opacity-90`} />
                        <div className="absolute inset-0 bg-zinc-950/5 pointer-events-none" />
                        <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider bg-white text-zinc-900 shadow-sm z-1">
                          {post.category}
                        </span>
                      </div>

                      {/* Meta info */}
                      <div className="flex items-center gap-3  text-zinc-450 dark:text-zinc-500 mb-3 font-semibold">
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
                      <p className="mt-3  text-zinc-650 dark:text-zinc-400 leading-relaxed font-medium line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>

                    {/* Bottom Author Row */}
                    <div className="mt-8 pt-5 border-t border-zinc-100 dark:border-zinc-850 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className={`h-8 w-8 rounded-lg bg-gradient-to-tr ${post.gradient} flex items-center justify-center text-white  font-black`}>
                          {post.authorInitials}
                        </div>
                        <div>
                          <h5 className="font-bold text-zinc-900 dark:text-white  leading-none">{post.author}</h5>
                          <p className=" text-zinc-450 mt-1">Author</p>
                        </div>
                      </div>

                      <Link href={`/blog/${post.id}`}>
                        <span className="h-8 w-8 rounded-full border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-450 hover:text-orange-500 hover:border-orange-500 transition-all duration-350">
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

      {/* 4. NEWSLETTER / CONNECT SIGNUP BLOCK */}
      <section className="py-20 bg-zinc-50 dark:bg-zinc-950/20 border-t border-zinc-150 dark:border-zinc-900">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center flex flex-col items-center">
          <span className=" uppercase tracking-widest font-black text-orange-500 dark:text-orange-400 block mb-4">
            Newsletter
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white tracking-tight leading-none mb-4">
            Get the latest workflow strategies.
          </h2>
          <p className="text-zinc-650 dark:text-zinc-400  sm:text-base font-medium max-w-xl mb-8">
            Subscribe to our bi-weekly newsletter to receive platform upgrade frameworks, ServiceNow rescue logs, and automation playbooks directly in your inbox.
          </p>

          <form onSubmit={(e) => { e.preventDefault(); alert("Subscribed!"); }} className="w-full max-w-md flex flex-col sm:flex-row gap-3">
            <Input 
              type="email" 
              required
              placeholder="Enter your email address" 
              className="border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl h-12  shadow-sm"
            />
            <Button type="submit" className="bg-zinc-950 text-white hover:bg-zinc-900 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100 rounded-xl font-bold px-6 h-12  tracking-wide shrink-0">
              Subscribe
            </Button>
          </form>
        </div>
      </section>

    </div>
  );
}
