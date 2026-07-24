"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams, notFound } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Compass,
  TrendingUp,
  ShieldCheck,
  Sliders,
  Database,
  Network,
  CheckCircle2,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronsUp,
  FolderCheck,
  Users,
  Laptop,
  Trophy,
  Award,
  Briefcase,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { servicesData } from "../_data/service";

const statIcons = [
  FolderCheck,
  Users,
  Laptop,
  Trophy,
  Award,
  Briefcase,
  BarChart3,
  CheckCircle2,
];

const sectionFourIcons = [
  Briefcase,
  Users,
  ShieldCheck,
  Trophy,
  Compass,
  Sparkles,
  Laptop,
  FolderCheck,
];

const clientLogos = [
  { name: "Logo 1" },
  { name: "Logo 2" },
  { name: "Logo 3" },
  { name: "Logo 4" },
  { name: "Logo 5" },
];

function CapabilityGraphic({ type, image, title }) {
  if (image) {
    return (
      <div className="relative w-full h-full rounded-2xl shadow-inner overflow-hidden">
        <Image
          src={image}
          alt={title || "Capability graphic"}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover"
        />
      </div>
    );
  }

  const iconMap = {
    assessment: {
      Icon: BarChart3,
      badge: "Assessment",
      color: "from-orange-500/20 to-amber-500/20",
      accent: "text-orange-500",
    },
    roadmap: {
      Icon: Compass,
      badge: "Roadmap",
      color: "from-amber-500/20 to-orange-600/20",
      accent: "text-amber-500",
    },
    roi: {
      Icon: TrendingUp,
      badge: "ROI Growth",
      color: "from-emerald-500/20 to-teal-500/20",
      accent: "text-emerald-500",
    },
    governance: {
      Icon: ShieldCheck,
      badge: "Governance",
      color: "from-indigo-500/20 to-blue-500/20",
      accent: "text-indigo-400",
    },
    configuration: {
      Icon: Sliders,
      badge: "Configuration",
      color: "from-orange-500/20 to-rose-500/20",
      accent: "text-orange-500",
    },
    migration: {
      Icon: Database,
      badge: "Data Stream",
      color: "from-blue-500/20 to-indigo-500/20",
      accent: "text-blue-400",
    },
    integration: {
      Icon: Network,
      badge: "Integration",
      color: "from-violet-500/20 to-purple-500/20",
      accent: "text-violet-400",
    },
    qa: {
      Icon: CheckCircle2,
      badge: "QA & Audit",
      color: "from-emerald-500/20 to-green-500/20",
      accent: "text-emerald-400",
    },
  };

  const config = iconMap[type] || {
    Icon: Sparkles,
    badge: "Capability",
    color: "from-orange-500/20 to-amber-500/20",
    accent: "text-orange-500",
  };

  const IconComponent = config.Icon;

  return (
    <div
      className={`w-full h-full rounded-2xl bg-gradient-to-br ${config.color} border border-zinc-200/50 dark:border-zinc-800/60 p-4 flex flex-col items-center justify-center relative overflow-hidden backdrop-blur-sm`}
    >
      {/* Background radial pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#8080800a_1px,transparent_1px)] bg-[size:12px_12px]" />

      {/* Glowing Blob */}
      <div
        className={`w-24 h-24 rounded-full bg-gradient-to-tr ${config.color} blur-xl opacity-60 absolute`}
      />

      {/* Main Icon graphic */}
      <div className="relative z-10 p-4 rounded-2xl bg-white/80 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 shadow-md flex items-center justify-center mb-2">
        <IconComponent className={`h-10 w-10 ${config.accent}`} />
      </div>

      <span className="relative z-10 text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
        {config.badge}
      </span>
    </div>
  );
}

export default function ServiceDetailPage() {
  const params = useParams();
  const slug = params.slug;

  const service = servicesData[slug];

  if (!service) {
    notFound();
  }

  const [activeTab, setActiveTab] = React.useState(0);
  const [activeStep, setActiveStep] = React.useState(0);
  const [openFaqIndex, setOpenFaqIndex] = React.useState(null);
  const [flippedCapability, setFlippedCapability] = React.useState(null);

  // Reset tab, step & faq state on category/slug change
  const [prevSlug, setPrevSlug] = React.useState(slug);
  if (slug !== prevSlug) {
    setPrevSlug(slug);
    setActiveTab(0);
    setActiveStep(0);
    setOpenFaqIndex(null);
    setFlippedCapability(null);
  }

  const glow1 = "bg-orange-500/10";
  const glow2 = "bg-amber-500/10";

  return (
    <div className="flex-1 bg-white dark:bg-zinc-955 overflow-hidden font-sans">
      {/* 1. HERO SECTION (Architectural Split Layout matching user design reference) */}
      <section className="relative pt-24 pb-6 md:pt-32 md:pb-20 lg:pt-36 lg:pb-24 bg-white dark:bg-zinc-955 text-zinc-900 dark:text-white overflow-hidden">
        {/* Fine background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_90%)]" />

        <div className="mx-auto px-6 lg:px-16 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-14 items-center">
            {/* Left Content Column with Animated Orange Vertical Left Line */}
            <div className="lg:col-span-7 flex flex-col justify-center py-4">
              <div className="relative pl-6 sm:pl-8 lg:pl-10 flex flex-col items-start text-left">
                {/* Animated Orange Vertical Accent Line */}
                <motion.div
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-orange-500 via-amber-500 to-orange-600 rounded-full origin-top shadow-[0_0_12px_rgba(249,115,22,0.6)]"
                />

                <motion.div
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.15,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="w-full flex flex-col items-start"
                >
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight text-zinc-900 dark:text-white leading-[1.2] md:mb-6 mb-2">
                    {service.tagline || service.title}
                  </h1>

                  <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed md:mb-8 mb-3 max-w-xl font-normal">
                    {service.description}
                  </p>

                  {/* Hero CTAs */}
                  <div className="flex flex-wrap gap-4 pt-2">
                    <Link href="/contact">
                      <Button
                        size="lg"
                        className="bg-orange-500 hover:bg-orange-600 text-white rounded-none px-8 py-5.5 font-bold uppercase tracking-wider shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2"
                      >
                        <span>Request Demo</span>
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Right Visual Graphic Column — 3D Isometric Perspective Image Card */}
            <div className="lg:col-span-5 w-full h-full min-h-[360px] sm:min-h-[440px] lg:min-h-[520px] flex items-center justify-center relative [perspective:1200px] py-4">
              {/* Ambient 3D Glow Backplate */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-orange-500/20 via-amber-500/20 to-orange-600/10 rounded-3xl blur-2xl opacity-80 pointer-events-none" />

              {/* Background 3D Accent Grid Box */}
              <motion.div
                initial={{ opacity: 0, rotateY: -15, rotateX: 10 }}
                animate={{ opacity: 0.6, rotateY: -8, rotateX: 5 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="absolute top-6 right-4 sm:right-8 w-4/5 h-4/5 rounded-2xl border border-orange-500/30 bg-orange-500/5 backdrop-blur-sm pointer-events-none hidden sm:block"
              />

              {/* Main 3D Card Frame */}
              <motion.div
                initial={{ opacity: 0, rotateY: -10, rotateX: 5, scale: 0.95 }}
                animate={{ opacity: 1, rotateY: -5, rotateX: 2, scale: 1 }}
                whileHover={{ rotateY: 0, rotateX: 0, scale: 1.02 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full h-full min-h-[360px] sm:min-h-[440px] lg:min-h-[480px] rounded-2xl sm:rounded-3xl border-2 border-zinc-200/80 dark:border-zinc-700/80 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.12)] dark:shadow-[0_25px_60px_-15px_rgba(249,115,22,0.2)] overflow-hidden [transform-style:preserve-3d] bg-white dark:bg-zinc-900 group"
              >
                {/* Hero Image */}
                <Image
                  src={service.heroImage || "/solutions/hero_minimal.png"}
                  alt={service.title || "Service visual"}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Subtle Light 3D Surface Shine Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/5 via-transparent to-white/30 pointer-events-none" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>
      {/* 2. WHY CHOOSE STATS SECTION - MODERN GLASSMORPHIC STAT CARDS */}
      {service.stats && service.stats.length > 0 && (
        <section className="py-8 md:py-16 relative overflow-hidden bg-white dark:bg-zinc-950">
          {service.whyChooseTitle && (
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-6 md:mb-10 lg:mb-12">
              <motion.div
                className="text-center max-w-3xl mx-auto"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h3 className="text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-tight uppercase">
                  {(() => {
                    const parts = service.whyChooseTitle.split("\n");
                    if (parts.length > 1) {
                      return (
                        <>
                          <span className="block">{parts[0]}</span>
                          <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent block mt-1">
                            {parts[1]}
                          </span>
                        </>
                      );
                    }
                    return service.whyChooseTitle;
                  })()}
                </h3>
              </motion.div>
            </div>
          )}

          {/* Full-width Gradient Banner with Modern Glassmorphic Cards */}
          <div className="w-full bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 py-6 sm:py-8 lg:py-16 shadow-inner relative overflow-hidden">
            {/* Background Ambient Accents */}
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-orange-700/20 rounded-full blur-3xl pointer-events-none" />

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
              <motion.div
                className={`grid grid-cols-1 sm:grid-cols-2 ${
                  service.stats.length === 1
                    ? "lg:grid-cols-1 max-w-md mx-auto"
                    : service.stats.length === 2
                      ? "lg:grid-cols-2 max-w-3xl mx-auto"
                      : service.stats.length === 3
                        ? "lg:grid-cols-3"
                        : "lg:grid-cols-4"
                } gap-4 sm:gap-6 lg:gap-8 items-stretch justify-center`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                {service.stats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="group relative bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 sm:p-7 lg:p-8 flex flex-col justify-between transition-all duration-300 hover:bg-white/20 hover:border-white/40 hover:-translate-y-1 shadow-lg hover:shadow-2xl overflow-hidden"
                  >
                    {/* Top Glow Accent Bar */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-white/80 via-white to-white/40 group-hover:h-1.5 transition-all duration-300" />

                    {/* Header: Counter & Pulse Dot */}
                    <div className="flex items-center justify-between mb-3 sm:mb-4">
                      <span className="text-xs font-mono font-bold tracking-widest text-white/70 uppercase">
                        0{idx + 1}
                      </span>
                      <div className="w-2 h-2 rounded-full bg-white/60 group-hover:bg-white group-hover:scale-125 transition-all duration-300" />
                    </div>

                    {/* Stat Content */}
                    <div className="flex flex-col mt-auto">
                      <span className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight sm:leading-none drop-shadow-sm group-hover:scale-[1.02] transition-transform duration-300 origin-left break-words">
                        {stat.value}
                      </span>
                      <div className="w-10 sm:w-12 h-0.5 bg-white/40 my-2.5 sm:my-3 group-hover:w-20 group-hover:bg-white/70 transition-all duration-300" />
                      <span className="text-xs sm:text-sm font-medium text-white/95 leading-snug tracking-wide">
                        {stat.label}
                      </span>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* 3. OUR CAPABILITIES SECTION */}
      {service.capabilities && service.capabilities.length > 0 && (
        <section className="py-16 md:py-24 bg-zinc-50/50 dark:bg-zinc-950/40 relative overflow-hidden">
          {/* Subtle grid background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808006_1px,transparent_1px),linear-gradient(to_bottom,#80808006_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] pointer-events-none" />

          <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
            {/* Section Heading */}
            <motion.h2
              className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-zinc-900 dark:text-white text-center mb-6 lg:mb-16 uppercase"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Our <span className="text-orange-500">Capabilities</span>
            </motion.h2>

            {/* Grid of Capabilities (4 cards in 1 row on desktop) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {service.capabilities.map((item, idx) => {
                const isFlipped = flippedCapability === idx;

                return (
                  <motion.div
                    key={idx}
                    onClick={() =>
                      setFlippedCapability((prev) =>
                        prev === idx ? null : idx,
                      )
                    }
                    className="group relative h-[350px] rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 p-6 overflow-hidden shadow-sm hover:shadow-xl hover:border-orange-500/40 transition-all duration-500 cursor-pointer flex flex-col justify-between"
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: idx * 0.1 }}
                    whileHover={{ y: -6 }}
                  >
                    {/* Top accent line */}
                    <div
                      className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-orange-500 to-amber-500 transition-opacity duration-300 ${
                        isFlipped
                          ? "opacity-100"
                          : "opacity-0 group-hover:opacity-100"
                      }`}
                    />

                    {/* Card Heading */}
                    <h3
                      className={`text-lg lg:text-xl font-bold transition-colors duration-300 z-10 text-center leading-snug mb-2 md:min-h-[56px] flex items-center justify-center ${
                        isFlipped
                          ? "text-orange-500"
                          : "text-zinc-900 dark:text-white group-hover:text-orange-500"
                      }`}
                    >
                      {item.title}
                    </h3>

                    {/* Content area: Graphic/Image on default, Description on hover & tap */}
                    <div className="relative flex-1 md:mt-3 flex items-center justify-center overflow-hidden">
                      {/* Default View: Graphic / Image */}
                      <div
                        className={`absolute inset-0 flex items-center justify-center transition-all duration-500 pointer-events-none ${
                          isFlipped
                            ? "opacity-0 scale-95"
                            : "group-hover:opacity-0 group-hover:scale-95"
                        }`}
                      >
                        <CapabilityGraphic
                          type={item.iconType}
                          image={item.image}
                          title={item.title}
                        />
                      </div>

                      {/* Hover & Tap View: Description */}
                      <div
                        className={`absolute inset-0 flex items-center justify-center p-4 transition-all duration-500 bg-white/95 dark:bg-zinc-900/95 rounded-2xl ${
                          isFlipped
                            ? "opacity-100 pointer-events-auto"
                            : "opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto"
                        }`}
                      >
                        <p className="text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed text-center font-medium">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {/* Mobile Tap Hint Badge */}
                    {/* <div className="absolute bottom-3 right-3 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-orange-500/10 text-orange-500 border border-orange-500/20 md:hidden pointer-events-none">
                      {isFlipped ? "Close" : "Info"}
                    </div> */}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 4. TAB / SERVICES SPLIT SHOWCASE SECTION */}
      {service.sectionFourTabs && service.sectionFourTabs.length > 0 && (
        <section className="py-20 md:py-28 bg-[#0B0F19] text-white relative overflow-hidden">
          {/* Radial Dot Pattern Background */}
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff06_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />

          {/* Dynamic Glowing Ambient Lights */}
          <div className="absolute top-1/3 -left-40 w-[500px] h-[500px] rounded-full bg-orange-500/10 blur-[140px] pointer-events-none" />
          <div className="absolute bottom-1/3 -right-40 w-[500px] h-[500px] rounded-full bg-amber-500/10 blur-[140px] pointer-events-none" />

          <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10 w-full">
            {/* Section Header */}
            {(service.sectionFourHeading || service.sectionFourSubheading) && (
              <div className="max-w-4xl mx-auto text-center mb-16 lg:mb-20">
                {service.sectionFourHeading && (
                  <motion.h2
                    className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white leading-tight mb-5 uppercase"
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                  >
                    {service.sectionFourHeading}
                  </motion.h2>
                )}
                {service.sectionFourSubheading && (
                  <motion.p
                    className="text-base sm:text-lg text-zinc-400 leading-relaxed font-normal max-w-3xl mx-auto"
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                  >
                    {service.sectionFourSubheading}
                  </motion.p>
                )}
              </div>
            )}

            {/* Mobile View: Horizontal Scrollable Cards */}
            <div className="flex lg:hidden overflow-x-auto snap-x snap-mandatory gap-4 pb-6 px-1 scrollbar-none -mx-2">
              {service.sectionFourTabs.map((tab, idx) => {
                const IconComp =
                  sectionFourIcons[idx % sectionFourIcons.length] || Briefcase;

                return (
                  <div
                    key={idx}
                    className="w-[85vw] max-w-[340px] flex-shrink-0 snap-center relative p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-[#121826] via-[#101522] to-[#0D121D] border border-orange-500/40 shadow-xl overflow-hidden flex flex-col justify-between"
                  >
                    {/* Top Glowing Accent Line */}
                    <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600" />

                    <div className="relative z-10">
                      {/* Icon & Title */}
                      <div className="flex items-start gap-4 mb-4">
                        <div className="p-3 rounded-2xl bg-gradient-to-br from-orange-500 via-amber-500 to-orange-600 text-white shadow-lg shadow-orange-500/30 flex-shrink-0">
                          <IconComp className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="text-lg sm:text-xl font-extrabold text-white tracking-tight leading-snug">
                            {tab.title || tab.menuName}
                          </h3>
                          <div className="w-12 h-1 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full mt-2" />
                        </div>
                      </div>

                      {/* Main Description */}
                      <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-normal">
                        {tab.description || tab.content}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Desktop View: Split Showcase Layout */}
            <div className="hidden lg:grid lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
              {/* Left Selector Column */}
              <div className="lg:col-span-5 flex flex-col gap-3.5 my-auto">
                {service.sectionFourTabs.map((tab, idx) => {
                  const IconComp =
                    sectionFourIcons[idx % sectionFourIcons.length] ||
                    Briefcase;
                  const isSel = activeTab === idx;

                  return (
                    <button
                      key={idx}
                      onClick={() => setActiveTab(idx)}
                      onMouseEnter={() => setActiveTab(idx)}
                      className={`w-full text-left p-5 lg:p-6 rounded-2xl transition-all duration-300 border flex items-center justify-between group relative overflow-hidden ${
                        isSel
                          ? "bg-[#141C2B] border-orange-500/70 shadow-lg shadow-orange-500/10 text-white scale-[1.01]"
                          : "bg-[#0F1420]/80 border-zinc-800/70 hover:border-orange-500/30 hover:bg-[#121926] text-zinc-400 hover:text-white"
                      }`}
                    >
                      {/* Left indicator bar */}
                      <div
                        className={`absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-orange-500 to-amber-500 transition-opacity duration-300 ${
                          isSel
                            ? "opacity-100"
                            : "opacity-0 group-hover:opacity-60"
                        }`}
                      />

                      <div className="flex items-center gap-4">
                        <span
                          className={`text-base font-bold transition-colors ${
                            isSel
                              ? "text-white"
                              : "text-zinc-300 group-hover:text-white"
                          }`}
                        >
                          {tab.title || tab.menuName}
                        </span>
                      </div>

                      <div
                        className={`p-2.5 rounded-xl transition-all ${
                          isSel
                            ? "bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/30"
                            : "bg-zinc-900 text-zinc-400 group-hover:text-zinc-200"
                        }`}
                      >
                        <IconComp className="w-4 h-4" />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right Feature Showcase Stage */}
              <div className="lg:col-span-7 my-auto">
                {(() => {
                  const activeTabData =
                    service.sectionFourTabs[activeTab] ||
                    service.sectionFourTabs[0];
                  const ActiveIcon =
                    sectionFourIcons[activeTab % sectionFourIcons.length] ||
                    Briefcase;

                  return (
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 15, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -15, scale: 0.98 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="relative p-8 lg:p-11 rounded-3xl bg-gradient-to-br from-[#121826] via-[#101522] to-[#0D121D] border border-orange-500/40 shadow-[0_0_50px_rgba(249,115,22,0.14)] overflow-hidden flex flex-col justify-between "
                      >
                        {/* Top Ambient Glow */}
                        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-orange-500/10 blur-3xl pointer-events-none" />
                        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

                        {/* Top Glowing Accent Line */}
                        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600" />

                        <div className="relative z-10 my-auto">
                          {/* Icon & Title */}
                          <div className="flex items-start gap-5 mb-6">
                            <div className="p-4 rounded-2xl bg-gradient-to-br from-orange-500 via-amber-500 to-orange-600 text-white shadow-xl shadow-orange-500/30 flex-shrink-0">
                              <ActiveIcon className="w-8 h-8" />
                            </div>
                            <div>
                              <h3 className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight leading-tight">
                                {activeTabData.title || activeTabData.menuName}
                              </h3>
                              <div className="w-16 h-1 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full mt-3" />
                            </div>
                          </div>

                          {/* Main Description */}
                          <p className="text-base lg:text-xl text-zinc-300 leading-relaxed font-normal mb-8">
                            {activeTabData.description || activeTabData.content}
                          </p>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  );
                })()}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5. HEADING, LOGOS ROW & CONTENT SECTION */}
      <section className="py-16 md:py-24 bg-white dark:bg-zinc-955 text-zinc-900 dark:text-white relative overflow-hidden border-t border-zinc-200/50 dark:border-zinc-800/60">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808006_1px,transparent_1px),linear-gradient(to_bottom,#80808006_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] pointer-events-none" />

        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10 w-full">
          {/* Row 1: Section 5 Heading */}
          <div className="max-w-4xl mx-auto text-center mb-10 lg:mb-14">
            <motion.h2
              className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight uppercase leading-tight mb-4 text-zinc-900 dark:text-white"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Our <span className="text-orange-500">Happy Customers</span>
            </motion.h2>
            <div className="w-16 h-1 bg-orange-500 mx-auto shadow-[0_2px_10px_rgba(249,115,22,0.4)] mb-4" />
            {service.sectionFiveSubheading && (
              <motion.p
                className="text-base sm:text-lg text-zinc-650 dark:text-zinc-400 font-medium"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                {service.sectionFiveSubheading}
              </motion.p>
            )}
          </div>

          {/* Row 2: Logos Static Grid */}
          <div className="mb-14">
            <div className="flex flex-wrap items-center justify-center gap-6">
              {clientLogos.map((logo, index) => (
                <div
                  key={`sec5-logo-${index}`}
                  className="px-8 py-4 rounded-2xl bg-zinc-900 border border-zinc-800 text-zinc-300 font-bold uppercase tracking-wider text-base sm:text-lg flex items-center justify-center hover:border-orange-500/50 hover:text-orange-400 transition-all duration-300 hover:scale-105 shadow-lg cursor-pointer min-w-[140px] group"
                >
                  {logo.src ? (
                    <div className="relative h-12 w-28">
                      <Image
                        src={logo.src}
                        alt={logo.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-contain transition-all duration-300"
                      />
                    </div>
                  ) : (
                    <span className="font-extrabold text-zinc-300 dark:text-zinc-200 group-hover:text-orange-400 transition-colors">
                      {logo.name}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. STEP-BY-STEP PROCESS SECTION (HORIZONTAL PROGRESS STEPPER MATCHING REFERENCE IMAGE) */}
      {service.sectionSixSteps && service.sectionSixSteps.length > 0 && (
        <section className="py-16 md:py-24 bg-white dark:bg-zinc-955 text-zinc-900 dark:text-white relative overflow-hidden border-t border-zinc-200/50 dark:border-zinc-800/60">
          {/* Subtle background grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808006_1px,transparent_1px),linear-gradient(to_bottom,#80808006_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] pointer-events-none" />

          <div className="mx-auto max-w-6xl px-6 lg:px-8 relative z-10 w-full">
            {/* Section Heading */}
            <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-16">
              <motion.h2
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase leading-tight mb-3 text-zinc-900 dark:text-white"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                Our <span className="text-orange-500">Approach</span>
              </motion.h2>
              <div className="w-16 h-1 bg-orange-500 mx-auto shadow-[0_2px_10px_rgba(249,115,22,0.4)] mb-4" />
            </div>

            {/* MOBILE STEPPER NAVIGATION DISPLAY (SINGLE ACTIVE STEP WITH NEXT/PREV ARROWS) */}
            <div className="block md:hidden w-full max-w-sm mx-auto mb-8 px-2">
              <div className="flex items-center justify-between bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-3 rounded-2xl shadow-sm">
                {/* Prev Button */}
                <button
                  onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
                  disabled={activeStep === 0}
                  className={`p-2.5 rounded-xl transition-all ${
                    activeStep === 0
                      ? "opacity-30 cursor-not-allowed bg-zinc-200 dark:bg-zinc-800 text-zinc-400"
                      : "bg-orange-500 text-white shadow-md shadow-orange-500/30 active:scale-95"
                  }`}
                  aria-label="Previous step"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Center Active Step Badge & Counter */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-500 text-white font-black text-base flex items-center justify-center shadow-md shadow-orange-500/20 shrink-0">
                    {activeStep + 1}
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-orange-500 dark:text-orange-400">
                      Step {activeStep + 1} of {service.sectionSixSteps.length}
                    </span>
                    <span className="text-sm font-bold text-zinc-900 dark:text-white line-clamp-1">
                      {service.sectionSixSteps[activeStep]?.stepTitle ||
                        service.sectionSixSteps[activeStep]?.title}
                    </span>
                  </div>
                </div>

                {/* Next Button */}
                <button
                  onClick={() =>
                    setActiveStep((prev) =>
                      Math.min(service.sectionSixSteps.length - 1, prev + 1),
                    )
                  }
                  disabled={activeStep === service.sectionSixSteps.length - 1}
                  className={`p-2.5 rounded-xl transition-all ${
                    activeStep === service.sectionSixSteps.length - 1
                      ? "opacity-30 cursor-not-allowed bg-zinc-200 dark:bg-zinc-800 text-zinc-400"
                      : "bg-orange-500 text-white shadow-md shadow-orange-500/30 active:scale-95"
                  }`}
                  aria-label="Next step"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* DESKTOP HORIZONTAL STEPPER PROGRESS DISPLAY */}
            <div className="hidden md:block w-full max-w-3xl mx-auto mb-12 sm:mb-16 px-2">
              <div className="flex items-center justify-between relative">
                {service.sectionSixSteps.map((step, idx) => {
                  const isActive = activeStep === idx;
                  const isCompleted = activeStep > idx;

                  return (
                    <React.Fragment key={idx}>
                      {/* Connector Dashed Line */}
                      {idx > 0 && (
                        <div className="flex-1 px-2 sm:px-4 -mt-6">
                          <div
                            className={`h-[2px] w-full border-t-2 border-dashed transition-colors duration-300 ${
                              isCompleted || isActive
                                ? "border-orange-500"
                                : "border-zinc-300 dark:border-zinc-700"
                            }`}
                          />
                        </div>
                      )}

                      {/* Step Item Badge & Label */}
                      <div
                        onClick={() => setActiveStep(idx)}
                        className="flex flex-col items-center cursor-pointer group shrink-0"
                      >
                        {/* Rounded Square Number Badge */}
                        <motion.div
                          whileHover={{ scale: 1.08 }}
                          whileTap={{ scale: 0.95 }}
                          className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center font-bold text-lg sm:text-xl transition-all duration-300 ${
                            isActive
                              ? "bg-orange-500 text-white shadow-xl shadow-orange-500/25 ring-4 ring-orange-500/20 scale-105"
                              : isCompleted
                                ? "bg-orange-500 text-white dark:bg-zinc-800 dark:text-white shadow-md"
                                : "bg-white dark:bg-zinc-900 text-zinc-400 dark:text-zinc-500 border-2 border-zinc-300 dark:border-zinc-700 group-hover:border-orange-500/60"
                          }`}
                        >
                          {idx + 1}
                        </motion.div>

                        {/* Step Label below */}
                        <span
                          className={`mt-3 text-xs sm:text-sm font-semibold tracking-wide text-center transition-colors duration-200 max-w-[90px] sm:max-w-[120px] line-clamp-1 ${
                            isActive
                              ? "text-orange-600 dark:text-orange-400 font-bold"
                              : isCompleted
                                ? "text-orange-700 dark:text-zinc-200"
                                : "text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-300"
                          }`}
                        >
                          {step.stepTitle || step.title || `Step ${idx + 1}`}
                        </span>
                      </div>
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            {/* ACTIVE STEP CONTENT CARD */}
            <div className="max-w-4xl mx-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-lg shadow-black/5 relative overflow-hidden"
                >
                  <div className="flex flex-col lg:flex-row gap-8 items-center justify-between">
                    {/* Left: Step Info */}
                    <div className="flex-1 space-y-4 text-left">
                      <h3 className="text-2xl sm:text-4xl font-extrabold text-orange-500 dark:text-white tracking-tight">
                        {service.sectionSixSteps[activeStep]?.title ||
                          service.sectionSixSteps[activeStep]?.stepTitle}
                      </h3>

                      <p className="text-base sm:text-lg text-zinc-650 dark:text-zinc-300 leading-relaxed font-medium">
                        {service.sectionSixSteps[activeStep]?.description ||
                          service.sectionSixSteps[activeStep]?.content}
                      </p>

                      {/* Bullet Highlights if available */}
                      {service.sectionSixSteps[activeStep]?.highlights && (
                        <ul className="space-y-3 pt-2">
                          {service.sectionSixSteps[activeStep].highlights.map(
                            (highlight, hIdx) => (
                              <li
                                key={hIdx}
                                className="flex items-start gap-3 text-sm sm:text-base text-zinc-700 dark:text-zinc-300 font-medium"
                              >
                                <CheckCircle2 className="h-5 w-5 text-orange-500 shrink-0 mt-0.5" />
                                <span>{highlight}</span>
                              </li>
                            ),
                          )}
                        </ul>
                      )}
                    </div>

                    {/* Right: Step Image preview if present */}
                    {service.sectionSixSteps[activeStep]?.image && (
                      <div className="w-full lg:w-[360px] shrink-0 relative rounded-xl overflow-hidden shadow-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-2">
                        <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden">
                          <Image
                            src={service.sectionSixSteps[activeStep].image}
                            alt={
                              service.sectionSixSteps[activeStep]?.title ||
                              "Step illustration"
                            }
                            fill
                            className="object-cover"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>
      )}

      {/* 7. FREQUENTLY ASKED QUESTIONS (FAQ) SECTION */}
      {service.faqs && service.faqs.length > 0 && (
        <section className="py-16 md:py-24 bg-white dark:bg-zinc-955 text-zinc-900 dark:text-white relative overflow-hidden border-t border-zinc-200/50 dark:border-zinc-800/60">
          {/* Fine background grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808006_1px,transparent_1px),linear-gradient(to_bottom,#80808006_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] pointer-events-none" />

          <div className="mx-auto max-w-5xl px-6 lg:px-8 relative z-10 w-full">
            {/* Section Header */}
            <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-16">
              <motion.h2
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-widest uppercase leading-tight mb-3 text-zinc-900 dark:text-white"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                FAQ
              </motion.h2>
              {service.faqSubheading && (
                <motion.p
                  className="text-base sm:text-lg text-zinc-650 dark:text-zinc-400 font-medium max-w-xl mx-auto"
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  {service.faqSubheading}
                </motion.p>
              )}
            </div>

            {/* Staggered Accordion FAQ Items */}
            <div className="flex flex-col gap-4 sm:gap-5 w-full max-w-4xl mx-auto">
              {service.faqs.map((faq, index) => {
                const isOpen = openFaqIndex === index;

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.07 }}
                    className={`relative w-full rounded-xl sm:rounded-2xl transition-all duration-300 overflow-hidden ${
                      isOpen
                        ? "bg-white dark:bg-zinc-900 border-2 border-orange-500 shadow-xl shadow-orange-500/10 ring-2 ring-orange-500/20"
                        : "bg-white dark:bg-zinc-900/80 border border-zinc-200/80 dark:border-zinc-800/80 hover:border-orange-500/60 dark:hover:border-orange-500/60 shadow-sm hover:shadow-md"
                    }`}
                  >
                    {/* Animated Orange Glow Accent Bar on Open */}
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ scaleX: 0, opacity: 0 }}
                          animate={{ scaleX: 1, opacity: 1 }}
                          exit={{ scaleX: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: "easeOut" }}
                          className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-amber-400 to-orange-600 shadow-[0_2px_10px_rgba(249,115,22,0.5)] origin-left z-20"
                        />
                      )}
                    </AnimatePresence>

                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      className="w-full px-6 py-4 sm:py-5 flex items-center justify-between text-left gap-4 cursor-pointer focus:outline-none group relative z-10"
                      aria-expanded={isOpen}
                    >
                      <span className="text-base sm:text-lg font-bold text-zinc-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors duration-200 pr-2">
                        {faq.question}
                      </span>
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                          isOpen
                            ? "bg-orange-500 text-white rotate-180 shadow-[0_2px_10px_rgba(249,115,22,0.4)]"
                            : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 group-hover:bg-orange-100 dark:group-hover:bg-orange-950/40 group-hover:text-orange-500"
                        }`}
                      >
                        <ChevronDown className="h-5 w-5" />
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden relative z-10"
                        >
                          <div className="px-6 pb-5 pt-2 text-sm sm:text-base text-zinc-650 dark:text-zinc-300 leading-relaxed font-medium border-t border-zinc-100 dark:border-zinc-800/60">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 8. CALL TO ACTION (CTA) SECTION */}
      <section className="py-20 md:py-28 bg-white dark:bg-zinc-955 text-zinc-900 dark:text-white relative overflow-hidden border-t border-zinc-200/50 dark:border-zinc-800/60">
        {/* Fine background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_90%)]" />

        {/* Ambient Glow Blobs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[36rem] h-[36rem] bg-gradient-to-r from-orange-500/15 to-amber-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="mx-auto max-w-5xl px-6 lg:px-8 relative z-10 w-full text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 sm:p-14 lg:p-16 rounded-[36px] bg-gradient-to-b from-zinc-900/90 to-zinc-950/95 border border-zinc-800 shadow-2xl relative overflow-hidden backdrop-blur-xl flex flex-col items-center"
          >
            {/* Top Accent Line */}
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600" />

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white uppercase leading-tight mb-4">
              Let’s <span className="text-orange-500">Connect</span>
            </h2>

            <p className="text-base sm:text-lg lg:text-xl text-zinc-300 font-medium max-w-2xl mx-auto leading-relaxed mb-8">
              Book a call with our human agents to quickly discover how Soltrix
              can help you grow revenue.
            </p>

            <Link href="/contact">
              <Button
                size="lg"
                className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-9 py-6 font-bold uppercase tracking-wider text-base shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 transition-all duration-300 flex items-center gap-3 hover:scale-[1.04] active:scale-[0.96]"
              >
                <span>Contact us</span>
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
