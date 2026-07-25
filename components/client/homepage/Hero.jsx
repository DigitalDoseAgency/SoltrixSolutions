"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// ─── Slide data (content unchanged) ────────────────────────────────────────
const slides = [
  {
    headline: "Over 18 Years of Trusted ServiceNow Excellence",
    accentWord: "ServiceNow",
    subheadline:
      "Supporting over 530+ global clients across 50 countries with a 90% client retention rate. We design the smart workflows that keep your business moving forward.",
    image: "/images/it-consulting-hero.png",
    imageAlt: "Soltrix ServiceNow Solutions",
    tabLabel: "18+ Years",
    ctaLink: "/about",
    ctaText: "Discover Soltrix",
  },
  {
    headline: "Delivering High-Stakes Project Rescues on Half the Timeline",
    accentWord: "Consulting",
    subheadline:
      "When an enterprise implementation gets complex, we step in to streamline it. Discover how we successfully migrated 70,000+ users to upgraded, stress-free IT workflows 10 days ahead of schedule.",
    image: "/images/it-consulting-rescue.png",
    imageAlt: "IT Consulting Services",
    tabLabel: "IT Consulting",
    ctaLink: "/services",
    ctaText: "Explore Services",
  },
  {
    headline: "Custom Automation and Portals That Teams Actually Love Using",
    accentWord: "Solutions",
    subheadline:
      "From consumer-grade Service Portals to rapid custom applications built on App Engine, we eliminate manual busywork and cut deployment time in half with zero technical debt.",
    image: "/solutions/hero_3d_clean.png",
    imageAlt: "Industry Solutions",
    tabLabel: "Industry Solutions",
    ctaLink: "/solutions",
    ctaText: "View Solutions",
  },
];

// Helper: render headline text with brand-accent highlight on specific word
function HeadlineWithAccent({ headline, accentWord }) {
  if (!accentWord || !headline.includes(accentWord)) {
    return headline;
  }
  const parts = headline.split(accentWord);
  return (
    <>
      {parts[0]}
      <span className="text-orange-500">{accentWord}</span>
      {parts[1]}
    </>
  );
}

export default function Hero() {
  const [activeTab, setActiveTab] = useState(0);
  const [progress, setProgress] = useState(0);
  const isInteractingRef = useRef(false);
  const progressAnimRef = useRef(null);

  const SLIDE_DURATION = 6000;
  const slide = slides[activeTab];

  const handleNextSlide = useCallback(() => {
    setActiveTab((prev) => (prev + 1) % slides.length);
    setProgress(0);
  }, []);

  const handleTabClick = (idx) => {
    if (idx === activeTab) return;
    setActiveTab(idx);
    setProgress(0);
  };

  useEffect(() => {
    let start = null;
    const animate = (timestamp) => {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      const pct = Math.min((elapsed / SLIDE_DURATION) * 100, 100);
      setProgress(pct);

      if (elapsed < SLIDE_DURATION) {
        progressAnimRef.current = requestAnimationFrame(animate);
      } else {
        handleNextSlide();
      }
    };

    progressAnimRef.current = requestAnimationFrame(animate);
    return () => {
      if (progressAnimRef.current) {
        cancelAnimationFrame(progressAnimRef.current);
      }
    };
  }, [activeTab, handleNextSlide]);

  return (
    <section
      className="relative w-full overflow-hidden bg-zinc-950 h-screen"
      aria-label="Hero carousel"
    >
      {/* ── Background Image Layer ─────────────────────────────────────── */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={`img-${activeTab}`}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute inset-0 w-full h-full"
          >
            <Image
              src={slide.image}
              alt={slide.imageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Left-heavy cinematic gradient overlay for text readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(108deg, rgba(9,9,11,0.94) 0%, rgba(9,9,11,0.82) 38%, rgba(9,9,11,0.35) 68%, rgba(9,9,11,0.08) 100%)",
          }}
        />
      </div>

      {/* ── Brand-colour ambient glow (orange) ────────────────────────── */}
      <motion.div
        initial={{ opacity: 0.6 }}
        animate={{
          opacity: [0.6, 1, 0.6],
          scale: [1, 1.06, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-0 left-0 w-[700px] h-[700px] pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(circle at 15% 45%, rgba(249,115,22,0.11) 0%, transparent 60%)",
        }}
      />

      {/* ── Main content container ────────────────────────────────────── */}
      <div
        className="relative z-10 flex flex-col justify-between max-w-screen-2xl mx-auto px-6 sm:px-8 lg:px-10 xl:px-18 mt-20"
        style={{ paddingTop: "4rem", paddingBottom: "2rem" }}
      >
        {/* ── Text block (left-aligned, vertically centered) ─────────── */}
        <div className="flex flex-1 items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={`content-${activeTab}`}
              initial="initial"
              animate="animate"
              exit="exit"
              variants={{
                initial: { opacity: 0 },
                animate: { opacity: 1, transition: { staggerChildren: 0.12 } },
                exit: { opacity: 0, transition: { duration: 0.2 } },
              }}
              className="max-w-xl lg:max-w-2xl"
            >
              {/* Headline */}
              <motion.h1
                variants={{
                  initial: { opacity: 0, y: 16 },
                  animate: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
                  },
                }}
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-extrabold leading-[1.08] tracking-tight text-white mb-5 sm:mb-6"
              >
                <HeadlineWithAccent
                  headline={slide.headline}
                  accentWord={slide.accentWord}
                />
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                variants={{
                  initial: { opacity: 0, y: 14 },
                  animate: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
                  },
                }}
                className="sm:text-base lg:text-lg text-zinc-300/90 leading-relaxed max-w-lg mb-4 sm:mb-6 font-normal"
              >
                {slide.subheadline}
              </motion.p>

              {/* CTA */}
              <motion.div
                variants={{
                  initial: { opacity: 0, y: 12 },
                  animate: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
                  },
                }}
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-block"
                >
                  <Link
                    href={slide.ctaLink}
                    className="group inline-flex items-center gap-3.5 text-white transition-all duration-300"
                  >
                    <span className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full border-2 border-white/50 group-hover:border-orange-500 group-hover:bg-orange-500 transition-all duration-300 shrink-0">
                      <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-0.5 transition-transform duration-200" />
                    </span>
                    <span className="font-semibold uppercase group-hover:text-orange-400 transition-colors duration-300">
                      {slide.ctaText}
                    </span>
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ── Left-edge vertical accent line ───────────────────────────── */}
      <motion.div
        initial={{ opacity: 0.4 }}
        animate={{ opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-0 top-1/4 bottom-1/4 w-px bg-gradient-to-b from-transparent via-orange-500/40 to-transparent z-10 hidden lg:block"
      />
    </section>
  );
}
