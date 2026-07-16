"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight, ShieldCheck, Zap, Play, CheckCircle } from "lucide-react";

export default function OwnHero() {
  const [activeTab, setActiveTab] = useState(0);

  const slides = [
    {
      badge: "ServiceNow Certified Partner",
      icon: <ShieldCheck className="h-4 w-4" />,
      headline: "Over 18 Years of Trusted ServiceNow Excellence",
      subheadline: "Supporting over 530+ global clients across 50 countries with a 90% client retention rate. We design the smart workflows that keep your business moving forward.",
      ctaText: "Explore Our Services",
      ctaLink: "/contact",
      image: "/images/servicenow-banner.png",
      imageAlt: "ServiceNow Workflows Dashboard",
      floatingLabelLeft: "Active Rescue Sync",
      floatingDotLeft: "bg-emerald-500",
      floatingLabelRight: "90% Client Retention",
      floatingIconRight: <CheckCircle className="h-5 w-5 text-emerald-500" />,
      color: {
        active: "bg-white dark:bg-zinc-800 text-orange-600 dark:text-orange-400 shadow-md border-zinc-200 dark:border-zinc-700",
        indicator: "border-orange-500",
        badge: "bg-orange-100 text-orange-800 dark:bg-orange-950/40 dark:text-orange-300",
        glow: "from-orange-500 to-amber-400",
      },
    },
    {
      badge: "High-Stakes Rescues",
      icon: <Zap className="h-4 w-4" />,
      headline: "Delivering High-Stakes Project Rescues on Half the Timeline",
      subheadline: "When an enterprise implementation gets complex, we step in to streamline it. Discover how we successfully migrated 70,000+ users to upgraded, stress-free IT workflows 10 days ahead of schedule.",
      ctaText: "Read Case Studies",
      ctaLink: "/contact",
      image: "/images/hero-slide2-rescue.png",
      imageAlt: "High-Stakes Migration Rescue Dashboard",
      floatingLabelLeft: "Migration: 10 Days Ahead",
      floatingDotLeft: "bg-orange-500",
      floatingLabelRight: "70k+ Active Users",
      floatingIconRight: <ShieldCheck className="h-5 w-5 text-orange-500" />,
      color: {
        active: "bg-white dark:bg-zinc-800 text-orange-600 dark:text-orange-400 shadow-md border-zinc-200 dark:border-zinc-700",
        indicator: "border-orange-500",
        badge: "bg-orange-100 text-orange-800 dark:bg-orange-950/40 dark:text-orange-300",
        glow: "from-orange-500 to-yellow-400",
      },
    },
    {
      badge: "Custom Automation & Portals",
      icon: <Sparkles className="h-4 w-4" />,
      headline: "Custom Automation and Portals That Teams Actually Love Using",
      subheadline: "From consumer-grade Service Portals to rapid custom applications built on App Engine, we eliminate manual busywork and cut deployment time in half with zero technical debt.",
      ctaText: "See Our Solutions",
      ctaLink: "#solutions",
      image: "/images/hero-slide3-portal.png",
      imageAlt: "Service Portal and App Builder",
      floatingLabelLeft: "Deployed 50% Faster",
      floatingDotLeft: "bg-amber-500",
      floatingLabelRight: "Zero Technical Debt",
      floatingIconRight: <Zap className="h-5 w-5 text-amber-500" />,
      color: {
        active: "bg-white dark:bg-zinc-800 text-orange-600 dark:text-orange-400 shadow-md border-zinc-200 dark:border-zinc-700",
        indicator: "border-orange-500",
        badge: "bg-orange-100 text-orange-800 dark:bg-orange-950/40 dark:text-orange-300",
        glow: "from-orange-400 to-amber-300",
      },
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % 3);
    }, 9000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden bg-zinc-50 py-4 sm:py-4 dark:bg-zinc-950  min-h-[90vh] flex items-center justify-center">
      
      {/* 1. Habitline Grid Pattern and Background Glows */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] z-1" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none z-1">
        <div className={`absolute top-10 left-1/4 w-96 h-96 bg-gradient-to-tr ${slides[activeTab].color.glow} opacity-[0.08] dark:opacity-[0.05] rounded-full blur-3xl transition-all duration-700`} />
        <div className="absolute top-40 right-1/4 w-96 h-96 bg-indigo-500/[0.04] rounded-full blur-3xl" />
      </div>

      {/* 2. Image Mockup Display in the BACK - Crisp, 3D perspective tilted & aligned behind content */}
      <div className="absolute inset-0 z-0 flex items-start justify-center overflow-hidden pointer-events-none select-none">
        <div 
          className="w-full max-w-5xl px-6 aspect-[16/10] relative opacity-90 dark:opacity-55 blur-none transition-all duration-700"
          style={{
            transform: "perspective(1500px) rotateX(15deg) translateY(40px) scale(1.15)",
            transformStyle: "preserve-3d"
          }}
        >
          <div className="w-full  rounded-3xl border border-zinc-300/50 dark:border-zinc-800/60 overflow-hidden bg-white/80 dark:bg-zinc-900/80 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.15)] dark:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)] relative">
            
            {/* Mock Browser Header */}
            <div className="h-4 border-b border-zinc-200/50 dark:border-zinc-800/50 bg-zinc-150/40 dark:bg-zinc-950/40 px-4 flex items-center">
              <div className="flex gap-1.5">
                <div className="h-2.5 w-2.5 rounded-full bg-rose-500/60" />
                <div className="h-2.5 w-2.5 rounded-full bg-amber-500/60" />
                <div className="h-2.5 w-2.5 rounded-full bg-emerald-500/60" />
              </div>
            </div>

            {/* Mock Image Wrapper */}
            <div className="w-full h-[calc(100%-30px)] relative bg-white dark:bg-zinc-955">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeTab}
                  src={slides[activeTab].image}
                  alt=""
                  className="w-full h-full object-cover object-top"
                  initial={{ opacity: 0, scale: 1.01 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                />
              </AnimatePresence>
            </div>
          </div>

          {/* Radial Gradient overlay to blend mockup edges cleanly into the theme background */}
          <div 
            className="absolute inset-0 pointer-events-none" 
            style={{ 
              background: "radial-gradient(circle, transparent 20%, var(--background) 80%)" 
            }} 
          />
        </div>
      </div>

      {/* 3. Hero Content Container (Glassmorphic card in FRONT on top of mockup) */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10 w-full flex flex-col items-center">
        
        {/* Horizontal flex container flanking the central Glass Card with the floating labels */}
        <div className="w-full flex items-center justify-center gap-6 xl:gap-8 relative">
          
          {/* Left Floating detail card - placed side-by-side with glass card, preventing overlaps */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`label-left-${activeTab}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="hidden xl:flex p-4 bg-white/95 dark:bg-zinc-900/95 border border-zinc-200/60 dark:border-zinc-800/60 rounded-2xl shadow-xl backdrop-blur-md shrink-0 items-center gap-3 z-20"
            >
              <div className={`h-2.5 w-2.5 rounded-full animate-pulse ${slides[activeTab].floatingDotLeft}`} />
              <span className="font-bold text-zinc-900 dark:text-white  whitespace-nowrap">{slides[activeTab].floatingLabelLeft}</span>
            </motion.div>
          </AnimatePresence>

          {/* Floating Glassmorphic Container holding active slide controls and text */}
          <div className="w-full max-w-3xl bg-white/80 dark:bg-zinc-950/80 border border-zinc-200/60 dark:border-zinc-800/60 backdrop-blur-xl rounded-[32px] p-8 sm:p-12 shadow-2xl flex flex-col items-center text-center relative z-10 shrink-0">
            
            {/* Slide Navigation Tabs segmented controls */}
            <div className="inline-flex items-center p-1.5 bg-zinc-100/80 dark:bg-zinc-900/60 border border-zinc-205/60 dark:border-zinc-800/60 rounded-full mb-8 shadow-inner">
              {slides.map((slide, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className={`flex items-center gap-1.5 px-3 sm:px-5 py-1.5 rounded-full  sm: font-semibold transition-all duration-300 relative border ${
                    activeTab === index
                      ? slide.color.active
                      : "border-transparent text-zinc-655 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                  }`}
                >
                  {slide.icon}
                  <span>{slide.badge}</span>
                  {activeTab === index && (
                    <motion.span
                      layoutId="activeHeroIndicator"
                      className="absolute inset-0 rounded-full border border-orange-500/10 pointer-events-none"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="relative w-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center w-full"
                >
                  {/* Pill Badge */}
                  <span className={`inline-flex items-center rounded-full px-3.5 py-1  font-black uppercase tracking-wider ${slides[activeTab].color.badge}`}>
                    {slides[activeTab].badge}
                  </span>

                  {/* Centered Headline */}
                  <h1 className="mt-6 text-3xl sm:text-5xl font-black text-zinc-900 dark:text-white tracking-tight uppercase leading-none max-w-2xl">
                    {slides[activeTab].headline}
                  </h1>

                  {/* Centered Subheadline */}
                  <p className="mt-5  sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-xl font-medium">
                    {slides[activeTab].subheadline}
                  </p>

                  {/* Action buttons */}
                  <div className="mt-8 flex justify-center w-full">
                    <Link href={slides[activeTab].ctaLink} className="w-full sm:w-auto">
                      <Button size="lg" className="w-full sm:w-auto bg-zinc-950 text-white hover:bg-zinc-900 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100 rounded-full px-8 py-5.5 font-semibold uppercase tracking-wider shadow-lg hover:scale-105 active:scale-95 transition-all duration-200 gap-2">
                        <span>{slides[activeTab].ctaText}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Floating detail card - placed side-by-side with glass card, preventing overlaps */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`label-right-${activeTab}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="hidden xl:flex p-4 bg-white/95 dark:bg-zinc-900/95 border border-zinc-200/60 dark:border-zinc-800/60 rounded-2xl shadow-xl backdrop-blur-md shrink-0 items-center gap-3 z-20"
            >
              <div className="shrink-0">{slides[activeTab].floatingIconRight}</div>
              <span className="font-bold text-zinc-900 dark:text-white  whitespace-nowrap">{slides[activeTab].floatingLabelRight}</span>
            </motion.div>
          </AnimatePresence>

        </div>

        {/* Mobile responsive floating tags underneath mockup area */}
        <div className="flex xl:hidden flex-wrap items-center justify-center gap-4 mt-10 z-20">
          <div className="flex items-center gap-2 px-4 py-2 bg-white/90 dark:bg-zinc-900/90 border border-zinc-250/50 dark:border-zinc-800/60 backdrop-blur-sm rounded-full  font-bold shadow-md">
            <div className={`h-2 w-2 rounded-full ${slides[activeTab].floatingDotLeft}`} />
            <span className="text-zinc-800 dark:text-zinc-200">{slides[activeTab].floatingLabelLeft}</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-white/90 dark:bg-zinc-900/90 border border-zinc-250/50 dark:border-zinc-800/60 backdrop-blur-sm rounded-full  font-bold shadow-md">
            {slides[activeTab].floatingIconRight}
            <span className="text-zinc-800 dark:text-zinc-200">{slides[activeTab].floatingLabelRight}</span>
          </div>
        </div>

      </div>
    </section>
  );
}
