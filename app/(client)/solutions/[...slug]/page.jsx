"use client";

import React from "react";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Monitor,
  Users,
  HeartHandshake,
  Cpu,
  Layers,
  ArrowRight,
  Play,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
} from "lucide-react";

import solutionsData from "../_data/solution.json";
import { Button } from "@/components/ui/button";
import { SolutionRowGraphic } from "@/components/client/solution/SolutionRowGraphic";
import { SolutionTabGraphic } from "@/components/client/solution/SolutionTabGraphic";
import { SolutionStepGraphic } from "@/components/client/solution/SolutionStepGraphic";

const iconMap = {
  Monitor: <Monitor className="h-10 w-10 text-blue-500" />,
  Users: <Users className="h-10 w-10 text-orange-500" />,
  HeartHandshake: <HeartHandshake className="h-10 w-10 text-emerald-500" />,
  Cpu: <Cpu className="h-10 w-10 text-purple-500" />,
  Layers: <Layers className="h-10 w-10 text-rose-500" />,
};

export default function SolutionDetailPage() {
  const params = useParams();

  // Join the [...slug] catch-all parameters
  const slugArray = params.slug || [];
  const slugStr = slugArray.join("/");

  const baseSolution = solutionsData[slugStr];

  if (!baseSolution) {
    notFound();
  }

  const solution = {
    ...baseSolution,
    icon: iconMap[baseSolution.icon] || null,
  };

  const [activeSlide, setActiveSlide] = React.useState(0);
  const [activeTab, setActiveTab] = React.useState(0);
  const [activeStep, setActiveStep] = React.useState(0);
  const [isStepAutoplayPaused, setIsStepAutoplayPaused] = React.useState(false);
  const [openFaq, setOpenFaq] = React.useState(null);

  const rows = solution.detailedRows || [
    {
      title: "Solution Overview",
      description: solution.detailedOverview,
      tag: "Solution Details",
    },
    ...solution.features.map((feature) => ({
      title: feature.title,
      description: feature.desc,
      tag: "Key Benefit",
    })),
  ];

  // Auto transition for hero sliders (6 seconds duration)
  React.useEffect(() => {
    if (!solution.slides) return;
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % solution.slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [solution.slides]);

  // Auto transition for section 4 detailed tabs (5 seconds duration)
  React.useEffect(() => {
    if (!solution.tabs) return;
    const interval = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % solution.tabs.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [solution.tabs]);

  // Auto transition for step process flow (5 seconds duration, pauses on hover)
  React.useEffect(() => {
    if (!solution.steps || isStepAutoplayPaused) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % solution.steps.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [solution.steps, isStepAutoplayPaused]);

  // Reset slide, tab, step, and faq index on category change during render phase
  const [prevSlugStr, setPrevSlugStr] = React.useState(slugStr);
  if (slugStr !== prevSlugStr) {
    setPrevSlugStr(slugStr);
    setActiveSlide(0);
    setActiveTab(0);
    setActiveStep(0);
    setIsStepAutoplayPaused(false);
    setOpenFaq(null);
  }

  // Glow colors for category hero backgrounds
  const glowColors = {
    "it-workflows": { glow1: "bg-blue-500/10", glow2: "bg-indigo-500/10" },
    "hr-workflows": { glow1: "bg-orange-500/10", glow2: "bg-amber-500/10" },
    "customer-workflows": {
      glow1: "bg-emerald-500/10",
      glow2: "bg-teal-500/10",
    },
    automation: { glow1: "bg-rose-500/10", glow2: "bg-orange-500/10" },
  }[slugStr] || { glow1: "bg-orange-500/10", glow2: "bg-indigo-500/10" };

  // Title gradient configurations for category headers
  const titleGradients = "from-orange-500 via-amber-400 to-orange-600";

  // SVG connector lines color profiles
  const svgGradients = {
    "it-workflows": { stop1: "#3b82f6", stop2: "#6366f1" },
    "hr-workflows": { stop1: "#f97316", stop2: "#f59e0b" },
    "customer-workflows": { stop1: "#10b981", stop2: "#14b8a6" },
    automation: { stop1: "#f43f5e", stop2: "#f97316" },
  }[slugStr] || { stop1: "#f97316", stop2: "#6366f1" };

  // Dedicated common brown theme configuration for Section 2
  const sectionTwoTheme = {
    glow1: "bg-amber-600/5 dark:bg-amber-600/10",
    glow2: "bg-amber-700/5 dark:bg-amber-700/10",
    accentTextClass:
      "text-amber-700 dark:text-amber-400 border-amber-600/15 dark:border-amber-500/15 bg-amber-600/5 dark:bg-amber-500/10",
    numberGradient:
      "from-amber-800 via-amber-600 to-amber-700 dark:from-amber-400 dark:via-amber-300 dark:to-amber-500",
    hoverBorder: "hover:border-amber-600/40 dark:hover:border-amber-500/20",
    hoverShadow: "hover:shadow-[0_15px_30px_rgba(217,119,6,0.08)]",
    accentBg: "bg-amber-600/5 dark:bg-amber-500/10",
    accentText: "text-amber-700 dark:text-amber-450",
    progressBg: "from-amber-800 to-amber-500",
  };

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <div className="flex-1 bg-white dark:bg-zinc-955 overflow-hidden font-sans">
      {/* 1. HERO SECTION */}
      <section className="relative pt-28 pb-20 md:pt-32 md:pb-24 lg:pt-40 lg:pb-32 bg-white dark:bg-zinc-955 text-zinc-900 dark:text-white overflow-hidden">
        {/* Fine background grid with fading mask */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_90%)]" />

        {/* Animated Category-specific Glow Blobs */}
        <motion.div
          className={`absolute -top-12 left-1/4 w-[40rem] h-[40rem] ${glowColors.glow1} rounded-full blur-3xl pointer-events-none`}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.6, 0.8, 0.6],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className={`absolute -bottom-12 right-1/4 w-[40rem] h-[40rem] ${glowColors.glow2} rounded-full blur-3xl pointer-events-none`}
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.5, 0.7, 0.5],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />

        <div className="mx-auto  px-6 lg:px-16 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 flex flex-col items-start text-left min-h-[380px] justify-center">
              <div className="w-full flex flex-col items-start">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSlide}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full flex flex-col items-start"
                  >
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-zinc-900 dark:text-white leading-tight mb-5 uppercase">
                      {solution.slides[activeSlide].title}
                    </h1>
                    <p className=" text-lg md:text-xl text-zinc-650 dark:text-zinc-400 leading-relaxed max-w-2xl mb-8">
                      {solution.slides[activeSlide].description}
                    </p>

                    {/* Slider CTAs */}
                    <div className="flex flex-wrap gap-4">
                      <Link href="#overview-details">
                        <Button
                          size="lg"
                          variant="outline"
                          className="border-zinc-200 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-900/60 text-zinc-900 dark:text-white rounded-full px-6 py-5.5 font-bold uppercase tracking-wider transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]"
                        >
                          <span>Learn more</span>
                        </Button>
                      </Link>
                      <Link href="/contact">
                        <Button
                          size="lg"
                          className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-6 py-5.5 font-bold uppercase tracking-wider shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 transition-all duration-200 flex items-center gap-2 hover:scale-[1.03] active:scale-[0.97]"
                        >
                          <span>Demo</span>
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Dot Indicators */}
                <div className="flex gap-2.5 mt-8">
                  {solution.slides.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveSlide(idx)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        activeSlide === idx
                          ? "w-6 bg-orange-500"
                          : "w-2 bg-zinc-200 dark:bg-zinc-700 hover:bg-zinc-400 dark:hover:bg-zinc-500"
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right Visual Graphic Column — Embedded Video */}
            <div className="lg:col-span-5 w-full flex justify-center">
              <motion.div
                className="relative w-full  overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800"
                style={{ paddingBottom: "56.25%" /* 16:9 */ }}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
              >
                <iframe
                  src="//players.brightcove.net/5703385908001/default_default/index.html?videoId=6387610215112"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                  title="Soltrix Solution Demo"
                ></iframe>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW: WHY CHOOSE STATS SECTION */}
      <section className="py-12 md:py-18  dark:bg-zinc-955/20  relative overflow-hidden">
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808006_1px,transparent_1px),linear-gradient(to_bottom,#80808006_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_90%)]" />

        {/* Ambient Glow Blobs */}
        <div
          className={`absolute -top-12 -left-12 w-96 h-96 ${sectionTwoTheme.glow1} rounded-full blur-[100px] pointer-events-none opacity-40`}
        />
        <div
          className={`absolute -bottom-12 -right-12 w-96 h-96 ${sectionTwoTheme.glow2} rounded-full blur-[100px] pointer-events-none opacity-40`}
        />

        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
          <motion.h3
            className="text-xl sm:text-2xl lg:text-3xl font-black tracking-tight text-zinc-900 dark:text-white text-center mb-8 lg:mb-16 max-w-4xl mx-auto leading-tight uppercase"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {solution.whyChooseTitle}
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
            {solution.stats.map((stat, idx) => (
              <motion.div
                key={idx}
                className={`group flex flex-col justify-between p-4 lg:p-8 rounded-[32px] bg-white/40 dark:bg-zinc-900/15 border border-zinc-200/50 dark:border-zinc-800/40 ${sectionTwoTheme.hoverBorder} ${sectionTwoTheme.hoverShadow} backdrop-blur-md relative overflow-hidden transition-all duration-500`}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.15,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -6 }}
              >
                {/* Visual Accent Top Bar */}
                <div
                  className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${sectionTwoTheme.progressBg} opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500`}
                />

                {/* Ambient glow in card background */}
                <div
                  className={`absolute -right-16 -bottom-16 w-32 h-32 rounded-full ${sectionTwoTheme.accentBg} blur-2xl opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                />
                <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                  {/* Value */}
                  <div className="mb-2">
                    <span
                      className={`text-5xl sm:text-6xl font-black bg-gradient-to-r ${sectionTwoTheme.numberGradient} bg-clip-text text-transparent tracking-tight leading-none`}
                    >
                      {stat.value}
                    </span>
                  </div>

                  {/* Label */}
                  <p className="text-lg sm:text-xl md:text-2xl font-semibold text-zinc-850 dark:text-zinc-250 leading-snug tracking-tight">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. OVERVIEW & FEATURES (ALTERNATING ZIG-ZAG LAYOUT) */}
      <section
        id="overview-details"
        className="py-12 md:py-24 relative overflow-hidden"
      >
        {/* Modern Dynamic Background Design */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
          {/* Theme-adaptive gradient canvas */}
          <div className="absolute inset-0 bg-gradient-to-b from-white via-zinc-50/40 to-white dark:from-zinc-955 dark:via-zinc-900/20 dark:to-zinc-955" />

          {/* Subtle Grid overlay */}
          <div
            className="absolute inset-0 text-zinc-900/[0.04] dark:text-white/[0.02]"
            style={{
              backgroundImage: `
                linear-gradient(to right, currentColor 1px, transparent 1px),
                linear-gradient(to bottom, currentColor 1px, transparent 1px)
              `,
              backgroundSize: "32px 32px",
              maskImage:
                "radial-gradient(ellipse 60% 50% at 50% 50%, #000 70%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 60% 50% at 50% 50%, #000 70%, transparent 100%)",
            }}
          />

          {/* Dynamic Floating Glow Blobs */}
          <motion.div
            className="absolute rounded-full bg-gradient-to-tr from-orange-500/10 to-amber-500/5 dark:from-orange-500/8 dark:to-amber-500/2 blur-[80px]"
            style={{
              top: "8%",
              left: "5%",
              width: "350px",
              height: "350px",
            }}
            animate={{
              y: [0, 25, 0],
              scale: [1, 1.08, 1],
              opacity: [0.8, 1, 0.8],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute rounded-full bg-gradient-to-br from-indigo-500/10 to-purple-500/5 dark:from-indigo-500/8 dark:to-purple-500/2 blur-[100px]"
            style={{
              bottom: "8%",
              right: "5%",
              width: "400px",
              height: "400px",
            }}
            animate={{
              y: [0, -30, 0],
              scale: [1, 1.12, 1],
              opacity: [0.7, 0.9, 0.7],
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Thin ambient divider line */}
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-zinc-200/60 dark:via-zinc-800/50 to-transparent" />
          <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-zinc-200/60 dark:via-zinc-800/50 to-transparent" />
        </div>

        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
          {/* Top Section Header */}
          <div className="max-w-3xl mx-auto text-center mb-10 md:mb-28">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-zinc-900 dark:text-white tracking-tight leading-tight">
              {(() => {
                const headingText =
                  solution.sectionThreeHeading ||
                  "Automating workflows with certified architectural design.";
                const words = headingText.split(" ");
                if (words.length <= 2) {
                  return (
                    <span className="bg-gradient-to-r from-orange-500 via-amber-400 to-orange-600 bg-clip-text text-transparent">
                      {headingText}
                    </span>
                  );
                }
                const lastTwoIndex = words.length - 2;
                const firstPart = words.slice(0, lastTwoIndex).join(" ");
                const secondPart = words.slice(lastTwoIndex).join(" ");
                return (
                  <>
                    {firstPart}{" "}
                    <span className="bg-gradient-to-r from-orange-500 via-amber-400 to-orange-600 bg-clip-text text-transparent">
                      {secondPart}
                    </span>
                  </>
                );
              })()}
            </h2>
          </div>

          {/* Alternating Zig-Zag Content Rows */}
          <div className="space-y-8 md:space-y-16">
            {rows.map((row, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <React.Fragment key={idx}>
                  {row.sectionHeader && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6 }}
                      className={`w-full text-center ${idx > 0 ? "pt-16 md:pt-24 mt-8 border-t border-zinc-200/80 dark:border-zinc-800/80" : "pb-4"}`}
                    >
                      <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-900 dark:text-white tracking-tight uppercase">
                        {row.sectionHeader}
                      </h3>
                    </motion.div>
                  )}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 lg:gap-16 items-center">
                    {/* Text Column */}
                    <motion.div
                      className={`lg:col-span-6 flex flex-col justify-center ${isEven ? "lg:order-1 text-left" : "lg:order-2 text-left"}`}
                      initial={{ opacity: 0, x: isEven ? -25 : 25 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <h3 className="text-2xl md:text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight mb-5 leading-tight">
                        {row.title}
                      </h3>
                      <p className="text-xl lg:text-xl text-zinc-650 dark:text-zinc-400 leading-relaxed font-medium">
                        {row.description}
                      </p>
                    </motion.div>

                    {/* Graphic Illustration Column */}
                    <motion.div
                      className={`lg:col-span-6 flex items-center justify-center ${isEven ? "lg:order-2" : "lg:order-1"}`}
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{
                        duration: 0.8,
                        ease: [0.16, 1, 0.3, 1],
                        delay: 0.1,
                      }}
                    >
                      <SolutionRowGraphic
                        type={row.tag}
                        index={idx % 4}
                        titleGradients={titleGradients}
                        svgGradients={svgGradients}
                      />
                    </motion.div>
                  </div>
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. DEMO ACTION TAB SECTION */}
      <section className="py-12 md:py-18 bg-black text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10 w-full">
          {/* Section Header */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white leading-tight mb-6 uppercase">
              {solution.sectionFourHeading}
            </h2>
            <p className="text-lg text-zinc-400 leading-relaxed font-medium max-w-4xl mx-auto">
              {solution.sectionFourSubheading}
            </p>
          </div>

          {/* Tab Controls (Mobile Stepper vs. Desktop Scrollable) */}
          {solution.tabs && (
            <div className="flex flex-col items-center">
              {/* Mobile View: Stepper (1 tab shown at a time) */}
              <div className="flex md:hidden items-center justify-between w-full bg-zinc-900 border border-zinc-800 py-1.5 rounded-xl">
                <button
                  onClick={() =>
                    setActiveTab(
                      (prev) =>
                        (prev - 1 + solution.tabs.length) %
                        solution.tabs.length,
                    )
                  }
                  className="p-2 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  aria-label="Previous tab"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="bg-orange-500 rounded-md h-full text-white py-1.5 max-sm:text-sm font-bold uppercase lg:tracking-wide px-2 w-full text-center lg:truncate">
                  {solution.tabs[activeTab].menuName}
                </span>
                <button
                  onClick={() =>
                    setActiveTab((prev) => (prev + 1) % solution.tabs.length)
                  }
                  className="p-2 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  aria-label="Next tab"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Tablet/Desktop View: Standard Tab List */}
              <div className="hidden md:flex w-full overflow-x-auto pb-4 scrollbar-none px-4">
                <div className="mx-auto bg-zinc-900 border border-zinc-800 p-2 rounded-xl flex gap-1 shrink-0">
                  {solution.tabs.map((tab, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveTab(idx)}
                      className={`px-6 py-2.5 rounded-xl font-bold uppercase transition-all duration-300 cursor-pointer shrink-0 whitespace-nowrap ${
                        activeTab === idx
                          ? "bg-orange-500 text-white shadow-md scale-[1.02]"
                          : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      {tab.menuName}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tab Content Card */}
              <div className="w-full bg-zinc-900/60 border border-zinc-800 p-8 sm:p-12 rounded-2xl mt-4 md:mt-8 lg:mt-12 backdrop-blur-sm relative overflow-hidden">
                <div className="absolute -top-12 -left-12 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                  {/* Left: text content */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.4 }}
                    >
                      <h3 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-5 leading-tight">
                        {solution.tabs[activeTab].title}
                      </h3>
                      <p className="text-lg md:text-xl text-zinc-300 leading-relaxed font-medium">
                        {solution.tabs[activeTab].description}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  {/* Right: screenshot graphic */}
                  <SolutionTabGraphic index={activeTab} category={slugStr} />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 6. INTERACTIVE PROCESS FLOW SECTION */}
      {solution.steps && (
        <section
          onMouseEnter={() => setIsStepAutoplayPaused(true)}
          onMouseLeave={() => setIsStepAutoplayPaused(false)}
          className="py-12 md:py-18  dark:bg-zinc-955  relative overflow-hidden"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
            {/* Header */}
            <div className="text-center mb-6 lg:mb-16 max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-4xl font-extrabold text-zinc-900 dark:text-white tracking-tight leading-tight">
                How We Do It
              </h2>
            </div>

            {/* Stepper Navigation bar at top */}
            <div className="relative w-full max-w-4xl mx-auto mb-6 lg:mb-20 px-4">
              {/* Progress Track Background */}
              <div
                className="absolute top-4 sm:top-6 h-1.5 bg-zinc-200 dark:bg-zinc-800/80 -translate-y-1/2 rounded-full pointer-events-none z-0"
                style={{
                  left: `${100 / (solution.steps.length * 2)}%`,
                  right: `${100 / (solution.steps.length * 2)}%`,
                }}
              />

              {/* Active Progress Fill */}
              <div
                className="absolute top-4 sm:top-6 h-1.5 bg-gradient-to-r from-orange-600 via-amber-500 to-orange-500 -translate-y-1/2 rounded-full transition-all duration-500 pointer-events-none z-0 shadow-[0_0_12px_rgba(249,115,22,0.4)]"
                style={{
                  left: `${100 / (solution.steps.length * 2)}%`,
                  width: `${(activeStep / (solution.steps.length - 1)) * (100 - 100 / solution.steps.length)}%`,
                }}
              />

              {/* Steps indicators */}
              <div className="relative flex justify-between items-center w-full z-10">
                {solution.steps.map((step, idx) => {
                  const isActive = idx === activeStep;
                  const isCompleted = idx < activeStep;
                  return (
                    <button
                      key={idx}
                      onClick={() => setActiveStep(idx)}
                      className="group flex flex-col items-center focus:outline-none cursor-pointer select-none"
                      style={{ width: `${100 / solution.steps.length}%` }}
                    >
                      {/* Step Indicator Circle */}
                      <div className="relative flex items-center justify-center">
                        <div
                          className={`h-8 w-8 sm:h-12 sm:w-12 rounded-full border-2 transition-all duration-350 flex items-center justify-center bg-white dark:bg-zinc-955 font-bold font-mono  sm:text-sm shadow-md ${
                            isActive
                              ? "border-orange-500 bg-orange-500  ring-4 sm:ring-8 ring-orange-500/10 shadow-[0_0_20px_rgba(249,115,22,0.4)] scale-110"
                              : isCompleted
                                ? "border-orange-500/60 text-orange-500 bg-orange-500/[0.04] dark:bg-orange-500/[0.02]"
                                : "border-zinc-200 dark:border-zinc-800 text-zinc-400 dark:text-zinc-650 group-hover:border-zinc-350 dark:group-hover:border-zinc-700"
                          }`}
                        >
                          {isCompleted ? (
                            <svg
                              className="w-4 h-4 sm:w-5 sm:h-5 stroke-[3]"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M4.5 12.75l6 6 9-13.5"
                              />
                            </svg>
                          ) : (
                            <span>{idx + 1}</span>
                          )}
                        </div>
                        {isActive && (
                          <div className="absolute inset-0 rounded-full bg-orange-500/20 animate-ping -z-10" />
                        )}
                      </div>

                      {/* Step Label */}
                      <span
                        className={`hidden sm:block  sm: font-bold sm:font-black uppercase tracking-widest mt-5 text-center px-2 transition-colors duration-300 max-w-full truncate ${
                          isActive
                            ? "text-zinc-900 dark:text-white"
                            : "text-zinc-400 dark:text-zinc-550 group-hover:text-zinc-600 dark:group-hover:text-zinc-450"
                        }`}
                      >
                        {step.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Split layout block: Content (left) vs Graphic (right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-12 items-center max-w-6xl mx-auto bg-zinc-50/50 dark:bg-zinc-900/10 border border-zinc-200 dark:border-zinc-900/60 p-8 sm:p-12 rounded-[32px]">
              <div className="lg:col-span-7 text-left flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    <p className="block md:hidden text-2xl">
                      {" "}
                      {solution.steps[activeStep].label}
                    </p>
                    <h3 className="text-xl md:text-4xl font-bold md:font-extrabold text-zinc-900 dark:text-white tracking-tight leading-tight">
                      {solution.steps[activeStep].title ||
                        solution.steps[activeStep].label}
                    </h3>
                    <p className="text-zinc-650 dark:text-zinc-400  leading-relaxed">
                      {solution.steps[activeStep].description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="lg:col-span-5 flex justify-center items-center">
                <SolutionStepGraphic index={activeStep} category={slugStr} />
              </div>
            </div>
          </div>
        </section>
      )}

      {solution.faqs && (
        <section className="py-10 md:py-20 bg-black text-white relative overflow-hidden">
          {/* Ambient Glows */}
          <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-orange-500/10 blur-[120px] pointer-events-none" />
          <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />

          <div className="mx-auto max-w-8xl px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-12 lg:gap-16 items-start">
              {/* Left Column: Sticky Title Copy */}
              <div className="lg:col-span-5 lg:sticky lg:top-28 text-center md:text-left space-y-6">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-none uppercase">
                  Clear Answers
                  <br />
                  <span className="text-orange-500">To Your Questions</span>
                </h2>
                <p className="text-zinc-400 text-base sm:text-lg leading-relaxed font-medium max-sm:mb-0">
                  Have questions about integration, methodology, compliance, or
                  setup? Explore our quick directory of frequently asked
                  inquiries.
                </p>

                {/* Visual support CTA box */}
                <div className="hidden lg:block p-6 rounded-3xl bg-zinc-900 border border-zinc-800 backdrop-blur-md relative overflow-hidden group">
                  <div className="relative z-10 space-y-3">
                    <h4 className="text-xl font-bold text-white uppercase tracking-wider">
                      Still have questions?
                    </h4>
                    <p className="text-lg text-zinc-400 leading-normal font-medium">
                      Our certified solutions consultants are available to walk
                      through custom architectural requirements for your
                      enterprise.
                    </p>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 font-semibold text-orange-500 hover:text-orange-400 uppercase tracking-widest pt-2 group/link"
                    >
                      Ask Our Team
                      <ArrowRight className="h-3.5 w-3.5 transform transition-transform duration-300 group-hover/link:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Right Column: Accordion List */}
              <div className="lg:col-span-7 space-y-4">
                {solution.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className={`border-b border-zinc-800 transition-all duration-350 ${
                        isOpen
                          ? "bg-zinc-900/80 px-6 py-1 rounded-2xl border-t border-x border-zinc-700/60 shadow-sm"
                          : "py-2 px-4 hover:bg-zinc-900/50"
                      }`}
                    >
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between py-5 text-left focus:outline-none select-none cursor-pointer group"
                      >
                        <span
                          className={`text-xl md:text-2xl font-bold tracking-tight pr-6 transition-colors duration-300 ${
                            isOpen
                              ? "text-orange-500"
                              : "text-white group-hover:text-zinc-300"
                          }`}
                        >
                          {faq.question}
                        </span>
                        <motion.div
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                          className={`shrink-0 h-8 w-8 rounded-full flex items-center justify-center border transition-all duration-300 ${
                            isOpen
                              ? "bg-orange-500 border-orange-500 text-white shadow-[0_0_10px_rgba(249,115,22,0.3)]"
                              : "bg-zinc-900 border-zinc-700 text-zinc-400"
                          }`}
                        >
                          <ChevronDown className="h-4 w-4 stroke-[2.5]" />
                        </motion.div>
                      </button>

                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                          height: isOpen ? "auto" : 0,
                          opacity: isOpen ? 1 : 0,
                        }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 text-zinc-300 text-lg leading-relaxed font-medium">
                          {faq.answer}
                        </div>
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. CALL TO ACTION */}
      <section className="py-12 bg-black text-white relative">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-[40px] border border-zinc-800 shadow-2xl p-8 sm:p-16 text-center relative overflow-hidden bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900"
          >
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
              <span className="uppercase tracking-widest font-black text-orange-400 block mb-6 bg-orange-500/10 border border-orange-500/20 px-4 py-1.5 rounded-full w-fit">
                Get in Touch
              </span>

              <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight mb-6">
                Talk to a human
              </h2>

              <p className="text-zinc-300 text-base sm:text-lg font-medium max-w-2xl mb-10 leading-relaxed">
                Book a call with our human agents to quickly discover how
                Soltrix can help you grow revenue.
              </p>

              <div>
                <Link href="/contact">
                  <Button
                    size="lg"
                    className="group bg-orange-500 text-white hover:bg-orange-600 rounded-full font-bold uppercase tracking-wider px-10 py-6 shadow-[0_0_20px_rgba(249,115,22,0.4)] hover:scale-105 active:scale-95 transition-all duration-200"
                  >
                    <span>Contact us</span>
                    <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
