"use client";

import React, { useState, useEffect, useRef } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { getHomePageCMSAction } from "@/actions/cms";

export default function Testimonials() {
  const [reviews, setReviews] = useState([]);
  const scrollRef = useRef(null);

  useEffect(() => {
    async function loadCMSData() {
      try {
        const res = await getHomePageCMSAction();
        if (
          res?.success &&
          Array.isArray(res.data?.feedbacks) &&
          res.data.feedbacks.length > 0
        ) {
          setReviews(res.data.feedbacks);
        }
      } catch (err) {
        console.error("Error loading Testimonials CMS data:", err);
      }
    }
    loadCMSData();
  }, []);

  const isScrollable = reviews.length > 3;

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -400 : 400;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="relative bg-zinc-50/50 dark:bg-zinc-950/20 pb-10 md:py-14 overflow-x-clip">
      <div className="mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="relative max-w-7xl mx-auto mb-8 lg:mb-16">
          <div className="text-center mx-auto max-w-3xl">
            <h2 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-5xl leading-tight">
              Feedback That <span className="text-orange-500">Matters</span>
            </h2>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400 text-lg leading-relaxed">
              From the People We Support
            </p>
          </div>

          {/* Horizontal Scroll Navigation Arrows (Only rendered when > 3 cards) */}
          {isScrollable && (
            <div className="flex items-center justify-center md:justify-end md:absolute md:right-0 md:bottom-0 gap-3 mt-6 md:mt-0 shrink-0">
              <button
                onClick={() => scroll("left")}
                className="p-3 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-orange-500 hover:text-white dark:hover:bg-orange-600 hover:border-orange-500 shadow-md transition-all cursor-pointer active:scale-95"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scroll("right")}
                className="p-3 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-orange-500 hover:text-white dark:hover:bg-orange-600 hover:border-orange-500 shadow-md transition-all cursor-pointer active:scale-95"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        {/* Testimonials Container */}
        <div
          ref={scrollRef}
          className={
            isScrollable
              ? "flex overflow-x-auto snap-x snap-mandatory scroll-smooth space-x-6 pt-4 pb-8 px-4 -mx-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
              : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 pt-4 pb-8"
          }
        >
          {reviews.map((rev, index) => (
            <TestimonialCard
              key={index}
              rev={rev}
              index={index}
              isScrollable={isScrollable}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ rev, index, isScrollable }) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);

  // Gradient themes based on card index
  const cardGradients = [
    {
      gradient: "from-orange-500 to-amber-500",
      border: "border-orange-500/30 dark:border-orange-500/20",
      glow: "rgba(249,115,22,0.15)",
      star: "fill-orange-500 text-orange-500",
      line: "bg-orange-500",
    },
    {
      gradient: "from-indigo-500 to-purple-500",
      border: "border-indigo-500/30 dark:border-indigo-500/20",
      glow: "rgba(99,102,241,0.15)",
      star: "fill-indigo-500 text-indigo-500",
      line: "bg-indigo-500",
    },
    {
      gradient: "from-emerald-500 to-teal-500",
      border: "border-emerald-500/30 dark:border-emerald-500/20",
      glow: "rgba(16,185,129,0.15)",
      star: "fill-emerald-500 text-emerald-500",
      line: "bg-emerald-500",
    },
  ];

  const currentTheme = cardGradients[index % cardGradients.length];
  const gradientClass = currentTheme.gradient;
  const borderClass = currentTheme.border;
  const glowColor = currentTheme.glow;
  const starClass = currentTheme.star;
  const lineClass = currentTheme.line;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`relative group flex flex-col justify-between p-6 sm:p-8 pt-20 sm:pt-24 rounded-[32px] bg-white/70 dark:bg-zinc-900/50 border ${borderClass} hover:shadow-2xl transition-all duration-500 select-none overflow-visible min-h-[360px] sm:min-h-[380px] ${
        isScrollable
          ? "w-[85vw] max-w-[340px] sm:w-[360px] sm:max-w-[360px] md:w-[380px] md:max-w-[380px] shrink-0 snap-center"
          : "w-full shrink"
      }`}
    >
      {/* Interactive Background Glow layer */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500 rounded-[32px] z-0 overflow-hidden"
        style={{
          background: `radial-gradient(140px circle at ${coords.x}px ${coords.y}px, ${glowColor}, transparent 80%)`,
        }}
      />

      {/* Folded Ribbon Badge for Name & Role */}
      <div
        className={`absolute top-6 left-[-8px] py-2.5 px-6 rounded-r-2xl shadow-lg shadow-black/30 text-white bg-gradient-to-r ${gradientClass} z-10`}
      >
        <div className="flex flex-col">
          <span className="text-base font-extrabold tracking-wide leading-tight">
            {rev.author}
          </span>
          <span className="text-[10px] opacity-90 font-bold uppercase tracking-widest mt-0.5">
            {rev.company}
          </span>
        </div>
        <div className="absolute left-0 top-full w-2 h-2 bg-zinc-955 [clip-path:polygon(100%_0,0_0,100%_100%)] filter brightness-50" />
      </div>

      {/* Card Content Wrapper */}
      <div className="relative z-10 flex flex-col justify-between h-full gap-6 pt-4">
        {/* Rating Stars */}
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className={`h-4 w-4 ${starClass}`} />
          ))}
        </div>

        {/* Quote Content with Vertical Colored Line */}
        <div className="flex items-stretch gap-4">
          <div
            className={`w-[3px] rounded-full shrink-0 ${lineClass} opacity-80`}
          />
          <p className="text-zinc-900 dark:text-zinc-100 sm:text-base leading-relaxed italic font-medium select-none">
            &ldquo;{rev.quote}&rdquo;
          </p>
        </div>

        {/* Footer Details */}
        <div className="flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800/60 pt-4 mt-auto">
          <span className="font-semibold text-zinc-500 dark:text-zinc-400 tracking-wider">
            {rev.role}
          </span>
        </div>
      </div>
    </div>
  );
}
