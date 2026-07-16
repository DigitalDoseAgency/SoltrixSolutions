"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Zap, Sparkles, CheckCircle, ArrowRight } from "lucide-react";

// ─── Slide data (content unchanged) ────────────────────────────────────────
const slides = [
  {
    headline: "Over 18 Years of Trusted ServiceNow Excellence",
    accentWord: "ServiceNow",
    subheadline:
      "Supporting over 530+ global clients across 50 countries with a 90% client retention rate. We design the smart workflows that keep your business moving forward.",
    ctaText: "Explore Our Services",
    ctaLink: "/contact",
    image: "/images/it-consulting-hero.png",
    imageAlt: "ServiceNow Workflows Dashboard",
  },
  {
    headline: "Delivering High-Stakes Project Rescues on Half the Timeline",
    accentWord: "Half the Timeline",
    subheadline:
      "When an enterprise implementation gets complex, we step in to streamline it. Discover how we successfully migrated 70,000+ users to upgraded, stress-free IT workflows 10 days ahead of schedule.",
    ctaText: "Read Case Studies",
    ctaLink: "/contact",
    image: "/images/it-consulting-rescue.png",
    imageAlt: "High-Stakes Migration Rescue Dashboard",
  },
  {
    headline: "Custom Automation and Portals That Teams Actually Love Using",
    accentWord: "Teams Actually Love",
    subheadline:
      "From consumer-grade Service Portals to rapid custom applications built on App Engine, we eliminate manual busywork and cut deployment time in half with zero technical debt.",
    ctaText: "See Our Solutions",
    ctaLink: "#solutions",
    image: "/images/it-consulting-portal.png",
    imageAlt: "Service Portal and App Builder",
  },
];

// ─── Auto-progress duration per slide (ms) ──────────────────────────────────
const SLIDE_DURATION = 5000;

// ─── Headline with accent word highlighted ───────────────────────────────────
function HeadlineWithAccent({ headline, accentWord }) {
  if (!accentWord || !headline.includes(accentWord)) {
    return <>{headline}</>;
  }
  const [before, after] = headline.split(accentWord);
  return (
    <>
      {before}
      <span className="text-orange-500">{accentWord}</span>
      {after}
    </>
  );
}

// ─── Main Hero component ──────────────────────────────────────────────────────
export default function Hero() {
  const [activeTab, setActiveTab] = useState(0);
  const timerRef = useRef(null);

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % slides.length);
    }, SLIDE_DURATION);
  }, []);

  useEffect(() => {
    resetTimer();
    return () => clearInterval(timerRef.current);
  }, [resetTimer]);

  const slide = slides[activeTab];

  // ── Shared motion variants ───────────────────────────────────────────────
  const textVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: (delay) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.72, ease: [0.16, 1, 0.3, 1], delay: delay ?? 0 },
    }),
    exit: {
      opacity: 0,
      y: -18,
      transition: { duration: 0.38, ease: [0.4, 0, 1, 1] },
    },
  };

  return (
    <section
      className="relative w-full overflow-hidden bg-zinc-950 lg:aspect-[16/9]"
      aria-label="Hero carousel"
    >
      {/* ── Background Image Layer ─────────────────────────────────────── */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={`img-${activeTab}`}
            src={slide.image}
            alt={slide.imageAlt}
            className="absolute inset-0 w-full h-full object-cover object-center"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          />
        </AnimatePresence>

        {/* Left-heavy cinematic gradient overlay for text readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(108deg, rgba(9,9,11,0.94) 0%, rgba(9,9,11,0.82) 38%, rgba(9,9,11,0.35) 68%, rgba(9,9,11,0.08) 100%)",
          }}
        />

        {/* Bottom vignette for dot indicators */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(9,9,11,0.85) 0%, transparent 100%)",
          }}
        />
      </div>

      {/* ── Brand-colour ambient glow (orange) ────────────────────────── */}
      <div
        className="absolute top-0 left-0 w-[700px] h-[700px] pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(circle at 15% 45%, rgba(249,115,22,0.11) 0%, transparent 60%)",
        }}
      />

      {/* ── Main content container ────────────────────────────────────── */}
      <div
        className="relative z-10 flex flex-col justify-between max-w-screen-2xl mx-auto px-6 sm:px-8 lg:px-10 xl:px-18 min-h-svh lg:min-h-0 lg:h-full"
        style={{ paddingTop: "4rem", paddingBottom: "2rem" }}
      >
        {/* ── Text block (left-aligned, vertically centered) ─────────── */}
        <div className="flex flex-1 items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={`content-${activeTab}`}
              className="max-w-xl lg:max-w-2xl"
              initial="hidden"
              animate="visible"
              exit="exit"
            >


              {/* Headline */}
              <motion.h1
                custom={0.08}
                variants={textVariants}
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-extrabold leading-[1.08] tracking-tight text-white mb-5 sm:mb-6"
              >
                <HeadlineWithAccent
                  headline={slide.headline}
                  accentWord={slide.accentWord}
                />
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                custom={0.16}
                variants={textVariants}
                className=" sm:text-base lg:text-lg text-zinc-300/90 leading-relaxed max-w-lg mb-4 sm:mb-6 font-normal"
              >
                {slide.subheadline}
              </motion.p>

              {/* CTA — inmorphis "Read More" style: circle arrow + label */}
              <motion.div custom={0.24} variants={textVariants}>
                <Link
                  href={slide.ctaLink}
                  className="group inline-flex items-center gap-3.5 text-white transition-all duration-300"
                >
                  <span className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full border-2 border-white/50 group-hover:border-orange-500 group-hover:bg-orange-500 transition-all duration-300 shrink-0">
                    <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-0.5 transition-transform duration-200" />
                  </span>
                  <span className=" font-semibold uppercase  group-hover:text-orange-400 transition-colors duration-300">
                    {slide.ctaText}
                  </span>
                </Link>
              </motion.div>


            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ── Left-edge vertical accent line ───────────────────────────── */}
      <div className="absolute left-0 top-1/4 bottom-1/4 w-px bg-gradient-to-b from-transparent via-orange-500/40 to-transparent z-10 hidden lg:block" />
    </section>
  );
}
