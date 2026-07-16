"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  User, 
  Sparkles,
  BookOpen,
  Share2,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BlogPostPage() {
  const params = useParams();
  const id = parseInt(params.id);

  const posts = [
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
      content: `
        <p className="lead">Platform upgrades in ServiceNow don't have to be high-stress bottlenecks. When migrating tens of thousands of users, the risk of downtime or configuration loss is high. Here is how to plan a risk-free platform upgrade.</p>
        
        <h2>The Core Transition Framework</h2>
        <p>Most organizations fail to isolate custom portal widgets from their core upgrade path. In our rescue missions, we consistently find that legacy technical debt, custom scripts, and heavy database customizations are the primary culprits behind migration delay.</p>
        
        <blockquote>
          "A ServiceNow upgrade is successful only when your end-users experience absolute continuity on day one."
        </blockquote>

        <h2>Step 1: The Automated Clean Up</h2>
        <p>Before launching the upgrade in sub-production instances, perform a comprehensive sweep of active custom scripts. Flag deprecated APIs, audit custom UI policies, and run system health diagnostics to isolate baseline out-of-box components.</p>
        
        <h2>Step 2: Dry Run with Real Seat Scenarios</h2>
        <p>Execute upgrade tests against exact clones of production data. Test user portal access, notification rules, and App Engine configurations to measure loading performance under load.</p>
      `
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
      content: `
        <p className="lead">Workflow routing is the nervous system of modern business. We analyze how introducing automated intelligent routing layers cuts processing cycle times in half.</p>
        <h2>Automating Admin Friction</h2>
        <p>When tickets and approvals wait on manual review, projects stall. By designing automated escalation thresholds and integrating NLP decision routing, enterprise operations move without human delay.</p>
      `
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
      content: `
        <p className="lead">Low-code portals often build up silent debt. Using standard App Engine architectures ensures upgrades run smoothly while custom layouts keep teams engaged.</p>
        <h2>Delivering Consumer UX</h2>
        <p>Teams expect tools that look like modern apps. By creating responsive custom widgets and unifying workflows under a single portal, user adoption surges.</p>
      `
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
      content: `
        <p className="lead">Data boundaries are critical in unified platform workspaces. We layout security architecture controls to prevent cross-tenant leakages.</p>
        <h2>Secure Scale Architecture</h2>
        <p>Enforce scoping rules, deploy isolated security groups, and run automated access reviews to keep tenant databases locked and secure.</p>
      `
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
      content: `
        <p className="lead">IT portals don't have to feel like legacy software. A clean, responsive design boosts self-service usage and lowers ticket overhead.</p>
      `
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
      content: `
        <p className="lead">Transitioning from legacy tables requires precision mapping. Avoid data duplication and construct direct schemas for workflow readiness.</p>
      `
    }
  ];

  const post = useMemo(() => {
    return posts.find(p => p.id === id) || posts[0];
  }, [id]);

  return (
    <div className="flex-1 bg-white dark:bg-zinc-950 overflow-hidden font-sans">
      <section className="relative pt-32 pb-20 bg-gradient-to-b from-zinc-50 via-white to-white dark:from-zinc-950 dark:via-zinc-950 dark:to-zinc-950 border-b border-zinc-150 dark:border-zinc-900">
        
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808007_1px,transparent_1px),linear-gradient(to_bottom,#80808007_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)]" />

        <div className="mx-auto max-w-4xl px-6 relative z-10">
          
          {/* Back button */}
          <Link href="/blog" className="inline-flex items-center gap-1.5  font-bold uppercase tracking-wider text-zinc-450 hover:text-orange-500 transition-colors mb-8">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Blog</span>
          </Link>

          {/* Category Badge */}
          <div className="flex items-center gap-3.5 mb-6">
            <span className="px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-orange-100/80 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300">
              {post.category}
            </span>
            <div className="flex items-center gap-1.5  text-zinc-450 dark:text-zinc-500 font-semibold">
              <Calendar className="h-3.5 w-3.5" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-1.5  text-zinc-450 dark:text-zinc-500 font-semibold">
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
                <h5 className="font-bold text-zinc-900 dark:text-white  leading-none">{post.author}</h5>
                <p className=" text-zinc-450 mt-1">Lead Architect / Advisor</p>
              </div>
            </div>

            <Button variant="outline" size="sm" className="rounded-xl gap-1.5  font-bold uppercase tracking-wider bg-white/40 dark:bg-zinc-950/40 border-zinc-200 dark:border-zinc-800 hover:scale-105 transition-all">
              <Share2 className="h-3.5 w-3.5" />
              <span>Share</span>
            </Button>
          </div>

          {/* Editorial Cover Graphic */}
          <div className="relative w-full aspect-[21/9] rounded-[32px] overflow-hidden mb-12 border border-zinc-200/50 dark:border-zinc-800/50 shadow-lg">
            <div className={`absolute inset-0 bg-gradient-to-tr ${post.gradient} opacity-90`} />
            <div className="absolute inset-0 flex items-center justify-center text-white/5 select-none z-1">
              <BookOpen className="h-44 w-44" />
            </div>
          </div>

          {/* Main Article Content */}
          <div 
            className="prose prose-zinc dark:prose-invert prose-headings:font-black prose-headings:uppercase prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-p:text-zinc-650 dark:prose-p:text-zinc-350 prose-p:leading-relaxed prose-p:mb-6 prose-blockquote:border-l-4 prose-blockquote:border-orange-500 prose-blockquote:pl-6 prose-blockquote:italic prose-blockquote:font-semibold prose-blockquote:my-8 text-zinc-850 dark:text-zinc-200"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Bottom Call to action back to blog */}
          <div className="mt-16 pt-8 border-t border-zinc-200/50 dark:border-zinc-800/80 text-center flex flex-col items-center">
            <span className="text-[10px] uppercase tracking-widest font-black text-orange-500 dark:text-orange-400 block mb-4">
              Continue Reading
            </span>
            <Link href="/blog">
              <Button size="lg" className="bg-zinc-950 text-white hover:bg-zinc-900 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100 rounded-full px-8 py-5.5 font-bold uppercase tracking-wider shadow-lg hover:scale-105 transition-all duration-200 gap-1.5">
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
