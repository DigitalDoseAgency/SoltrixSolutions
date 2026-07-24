"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams, notFound } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  TrendingUp,
  Zap,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";
import { industriesData } from "../_data/industries";

export default function IndustryDetailPage() {
  const params = useParams();
  const slug = params.slug;

  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const industry = industriesData[slug];

  if (!industry) {
    notFound();
  }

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
    <div className="flex-1 bg-white dark:bg-zinc-955 overflow-hidden font-sans pb-16">
      {/* 1. HERO BANNER SECTION (Centered Layout with Unique Background Design) */}
      <section className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-amber-50/20 text-zinc-900 border-b border-zinc-200/70">
        {/* Background Design Layer 1: Soft Dot Matrix Texture */}
        <div className="absolute inset-0 opacity-[0.35] bg-[radial-gradient(#cbd5e1_1.2px,transparent_1.2px)] [bg-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)] pointer-events-none" />

        {/* Background Design Layer 2: Concentric Radar / Orbit Rings (Responsive sizing to prevent mobile overflow) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] sm:w-[550px] sm:h-[550px] rounded-full border border-orange-500/15 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] sm:w-[820px] sm:h-[820px] rounded-full border border-orange-500/15 border-dashed animate-[spin_60s_linear_infinite] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] sm:w-[1100px] sm:h-[1100px] rounded-full border border-slate-200/80 pointer-events-none" />

        {/* Background Design Layer 3: Multi-Tone Ambient Light Aura */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[320px] sm:w-[900px] h-[300px] sm:h-[450px] bg-gradient-to-r from-orange-500/15 via-amber-400/10 to-blue-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-5 w-48 sm:w-96 h-48 sm:h-96 bg-orange-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/4 left-5 w-48 sm:w-96 h-48 sm:h-96 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />

        {/* Background Design Layer 4: Decorative Geometric Rays & Particle Crosshairs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
          <div className="absolute -top-24 left-1/4 w-[1px] h-[500px] bg-gradient-to-b from-transparent via-orange-500/25 to-transparent transform rotate-45" />
          <div className="absolute top-12 right-1/4 w-[1px] h-[600px] bg-gradient-to-b from-transparent via-amber-500/25 to-transparent transform -rotate-45" />

          {/* Subtle Crosshair Accents */}
          <div className="absolute top-1/3 left-6 sm:left-16 w-3 h-3 border-l border-t border-orange-500/40" />
          <div className="absolute bottom-1/3 right-6 sm:right-20 w-3 h-3 border-r border-b border-orange-500/40" />
        </div>

        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center flex flex-col items-center">
          <motion.div
            className="flex flex-col items-center text-center max-w-4xl"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            {/* Title with Gradient Highlight */}
            <motion.h1
              className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight text-zinc-900 leading-[1.1] sm:leading-[1.08] mb-5 sm:mb-8"
              variants={fadeInUp}
            >
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-zinc-950 via-zinc-900 to-orange-600">
                {industry.herotitle}
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              className="text-base sm:text-xl lg:text-2xl text-zinc-600/90 leading-relaxed mb-8 sm:mb-10 max-w-3xl font-normal px-2"
              variants={fadeInUp}
            >
              {industry.herosubtitle}
            </motion.p>

            {/* CTA Button */}
            <motion.div variants={fadeInUp} className="w-full sm:w-auto">
              <Link
                href="/contact"
                className="relative inline-flex items-center justify-center gap-3.5 px-7 py-4 sm:px-10 sm:py-5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-sm sm:text-lg transition-all duration-300 shadow-[0_10px_30px_-5px_rgba(249,115,22,0.4)] hover:shadow-[0_15px_35px_-5px_rgba(249,115,22,0.5)] hover:scale-[1.04] active:scale-[0.98] group overflow-hidden w-full sm:w-auto text-center"
              >
                {/* Sheen animation overlay */}
                <span className="absolute inset-0 w-full h-full bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
                <span className="relative z-10">Request Demo</span>
                <ArrowRight className="h-5 w-5 relative z-10 group-hover:translate-x-1.5 transition-transform duration-300" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. STATS & IMPACT SECTION */}
      {industry.section2 && (
        <section className="relative py-14 sm:py-20 lg:py-28 overflow-hidden bg-white text-zinc-900 border-b border-zinc-100">
          {/* Background Design Architecture: Ambient Light Blobs & Subtle Grid */}
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 sm:w-96 h-64 sm:h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-10 right-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute inset-0 opacity-[0.25] bg-[radial-gradient(#cbd5e1_1.2px,transparent_1.2px)] [bg-size:20px_20px] pointer-events-none" />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 w-full">
            {/* Section 2 Header */}
            {industry.section2.title && (
              <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-16">
                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-zinc-900 leading-[1.15]">
                  {industry.section2.title}
                </h2>
              </div>
            )}

            {/* 3 Stats Display Cards */}
            {industry.section2.stats && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
                {industry.section2.stats.map((stat, idx) => {
                  const icons = [TrendingUp, Zap, ShieldCheck];
                  const IconComponent = icons[idx % icons.length];
                  const borderGlows = [
                    "bg-orange-500/5 group-hover:bg-orange-500/10",
                    "bg-amber-500/5 group-hover:bg-amber-500/10",
                    "bg-blue-500/5 group-hover:bg-blue-500/10",
                  ];
                  const iconColors = [
                    "bg-orange-500/10 text-orange-600",
                    "bg-amber-500/10 text-amber-600",
                    "bg-blue-500/10 text-blue-600",
                  ];

                  return (
                    <motion.div
                      key={idx}
                      className="relative group p-6 sm:p-10 rounded-3xl bg-slate-50/80 hover:bg-white border border-zinc-200/80 hover:border-orange-500/30 transition-all duration-500 shadow-sm hover:shadow-xl hover:-translate-y-1 overflow-hidden flex flex-col justify-between"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.1 * (idx + 1) }}
                    >
                      <div
                        className={`absolute top-0 right-0 w-28 sm:w-32 h-28 sm:h-32 ${borderGlows[idx % borderGlows.length]} rounded-bl-full pointer-events-none group-hover:scale-110 transition-all duration-500`}
                      />
                      <div className="relative z-10">
                        <div
                          className={`inline-flex items-center justify-center p-3 sm:p-3.5 rounded-2xl ${iconColors[idx % iconColors.length]} mb-5 sm:mb-6 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300`}
                        >
                          <IconComponent className="h-5 sm:h-6 w-5 sm:w-6" />
                        </div>
                        <div className="text-3xl sm:text-5xl font-black text-zinc-900 tracking-tight mb-2 group-hover:text-orange-600 transition-colors">
                          {stat.value}
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-zinc-800 mb-2">
                          {stat.label}
                        </h3>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 3. SOLUTION DETAIL ROW SECTION */}
      {industry.section3 && (
        <section className="relative py-12 sm:py-16 lg:py-24 overflow-hidden bg-slate-50/50 text-zinc-900 border-b border-zinc-200/70">
          {/* Ambient Background Accents */}
          <div className="absolute top-1/3 right-10 w-64 sm:w-96 h-64 sm:h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-10 left-10 w-64 sm:w-96 h-64 sm:h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute inset-0 opacity-[0.2] bg-[radial-gradient(#cbd5e1_1.2px,transparent_1.2px)] [bg-size:24px_24px] pointer-events-none" />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 w-full">
            {/* Section 3 Main Title */}
            {industry.section3.title && (
              <div className="text-center max-w-4xl mx-auto mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-zinc-900 leading-[1.15]">
                  {industry.section3.title}
                </h2>
              </div>
            )}

            {/* Alternating Solution Rows */}
            {industry.section3.solutions && (
              <div className="space-y-12 sm:space-y-16 lg:space-y-24">
                {industry.section3.solutions.map((item, sIdx) => {
                  const isEven = sIdx % 2 === 0;
                  return (
                    <div
                      key={sIdx}
                      className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center"
                    >
                      {/* Content Column (Always order-1 on mobile so text is read first) */}
                      <motion.div
                        className={`lg:col-span-7 flex flex-col items-start text-left order-1 ${
                          isEven ? "lg:order-1" : "lg:order-2"
                        }`}
                        initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <span className="text-xs font-extrabold tracking-widest text-orange-600 uppercase mb-2.5 px-3.5 py-1 rounded-full bg-orange-500/10">
                          Solution 0{sIdx + 1}
                        </span>
                        <h3 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-zinc-900 tracking-tight leading-snug mb-3 sm:mb-5">
                          {item.title}
                        </h3>
                        <p className="text-sm sm:text-lg text-zinc-600 leading-relaxed font-normal">
                          {item.description}
                        </p>
                      </motion.div>

                      {/* Image / Graphic Column (Always order-2 on mobile below text) */}
                      <motion.div
                        className={`lg:col-span-5 flex justify-center items-center order-2 ${
                          isEven ? "lg:order-2" : "lg:order-1"
                        }`}
                        initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.8,
                          delay: 0.2,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      >
                        <div className="w-full max-w-full sm:max-w-lg flex items-center justify-center">
                          <Image
                            src={item.image || "/industries_3d_city.png"}
                            alt={item.title}
                            width={600}
                            height={400}
                            className="w-full h-auto object-contain transition-transform duration-300"
                            unoptimized
                          />
                        </div>
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 4. KEY FEATURES 3/4-COLUMN GRID SECTION */}
      {industry.section4 && (
        <section className="relative py-14 sm:py-20 lg:py-28 overflow-hidden bg-white text-zinc-900 border-b border-zinc-100">
          {/* Ambient Background Accents */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 sm:w-[800px] h-64 sm:h-[500px] bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute inset-0 opacity-[0.15] bg-[radial-gradient(#cbd5e1_1.2px,transparent_1.2px)] [bg-size:24px_24px] pointer-events-none" />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 w-full">
            {/* Section 4 Title */}
            {industry.section4.title && (
              <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-16 lg:mb-20">
                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-zinc-900 leading-[1.15]">
                  {industry.section4.title}
                </h2>
                {industry.section4.subtitle && (
                  <p className="text-sm sm:text-lg text-zinc-600 leading-relaxed font-normal mt-3 sm:mt-4">
                    {industry.section4.subtitle}
                  </p>
                )}
              </div>
            )}

            {/* Features Card Grid */}
            {industry.section4.features && (
              <div
                className={`grid grid-cols-1 ${
                  industry.section4.features.length === 4
                    ? "sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
                    : industry.section4.features.length === 2
                      ? "sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-10"
                      : "sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10"
                }`}
              >
                {industry.section4.features.map((feature, fIdx) => (
                  <motion.div
                    key={fIdx}
                    className="flex flex-col items-center text-center group"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 * (fIdx + 1) }}
                  >
                    {/* Dark Bezel Screen Frame */}
                    <div className="relative w-full rounded-2xl  shadow-xl mb-5 sm:mb-6 border border-[#0d3138] group-hover:shadow-2xl group-hover:scale-[1.02] transition-all duration-300 overflow-hidden">
                      <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-slate-900">
                        <Image
                          src={feature.image || "/industries_3d_city.png"}
                          alt={feature.title || "Feature screenshot"}
                          fill
                          className="object-cover object-top w-full h-full group-hover:scale-105 transition-transform duration-500 ease-out"
                          unoptimized
                        />
                      </div>
                    </div>

                    {/* Feature Title */}
                    <h3 className="text-base sm:text-xl font-black text-zinc-900 tracking-tight mb-2 sm:mb-2.5">
                      {feature.title}
                    </h3>

                    {/* Feature Description */}
                    {feature.description && (
                      <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed max-w-sm font-normal">
                        {feature.description}
                      </p>
                    )}
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 5. OUR HAPPY CUSTOMERS LOGOS SECTION */}
      <section className="relative py-12 sm:py-16 lg:py-24 overflow-hidden bg-slate-50/60 text-zinc-900 border-b border-zinc-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center">
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-zinc-900 mb-8 sm:mb-12">
            Our happy customer
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-8 lg:gap-12">
            {["Logo 1", "Logo 2", "Logo 3", "Logo 4", "Logo 5"].map(
              (logoText, lIdx) => (
                <motion.div
                  key={lIdx}
                  className="px-5 py-3.5 sm:px-8 sm:py-5 rounded-2xl bg-white border border-zinc-200/80 shadow-sm text-sm sm:text-xl font-extrabold text-zinc-400 hover:text-zinc-900 hover:border-orange-500/40 hover:shadow-md transition-all duration-300 tracking-wider select-none min-w-[100px] sm:min-w-[140px] text-center"
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * (lIdx + 1) }}
                >
                  {logoText}
                </motion.div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* 6. FREQUENTLY ASKED QUESTIONS (FAQ) SECTION */}
      {industry.faq && (
        <section className="relative py-14 sm:py-20 lg:py-28 overflow-hidden bg-white text-zinc-900 border-b border-zinc-100">
          {/* Ambient Background Accents */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 sm:w-[800px] h-64 sm:h-[400px] bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute inset-0 opacity-[0.15] bg-[radial-gradient(#cbd5e1_1.2px,transparent_1.2px)] [bg-size:24px_24px] pointer-events-none" />

          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 relative z-10 w-full">
            {/* Section 6 Header */}
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-zinc-900 leading-[1.15]">
                {industry.faq.title || "Frequently Asked Questions"}
              </h2>
              {industry.faq.subtitle && (
                <p className="text-sm sm:text-lg text-zinc-600 leading-relaxed font-normal mt-3 sm:mt-4">
                  {industry.faq.subtitle}
                </p>
              )}
            </div>

            {/* Accordion List */}
            {industry.faq.items && (
              <div className="space-y-3 sm:space-y-4">
                {industry.faq.items.map((item, qIdx) => {
                  const isOpen = openFaqIndex === qIdx;
                  return (
                    <div
                      key={qIdx}
                      className="rounded-2xl bg-slate-50/80 border border-zinc-200/80 overflow-hidden transition-all duration-300 hover:border-orange-500/30"
                    >
                      <button
                        onClick={() => setOpenFaqIndex(isOpen ? null : qIdx)}
                        className="w-full px-5 sm:px-8 py-4 sm:py-5 text-left flex items-center justify-between gap-3 font-bold text-zinc-900 text-base sm:text-xl transition-colors focus:outline-none"
                      >
                        <span>{item.question}</span>
                        <div
                          className={`flex-shrink-0 p-1.5 sm:p-2 rounded-xl bg-orange-500/10 text-orange-600 transition-transform duration-300 ${
                            isOpen ? "rotate-180 bg-orange-500 text-white" : ""
                          }`}
                        >
                          <ChevronDown className="h-4 sm:h-5 w-4 sm:w-5" />
                        </div>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 sm:px-8 pb-5 sm:pb-6 text-zinc-600 text-sm sm:text-base leading-relaxed border-t border-zinc-200/40 pt-3 sm:pt-4 font-normal">
                              {item.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 7. FINAL CTA BANNER SECTION */}
      <section className="relative py-12 sm:py-20 lg:py-28 overflow-hidden bg-white text-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="relative rounded-3xl bg-gradient-to-r from-zinc-950 via-zinc-900 to-orange-950 p-6 sm:p-12 lg:p-20 overflow-hidden shadow-2xl border border-zinc-800 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-10">
            {/* Ambient Lighting & Pattern */}
            <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-orange-500/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 sm:w-96 h-64 sm:h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [bg-size:20px_20px] pointer-events-none" />

            {/* Content Column */}
            <div className="relative z-10 max-w-2xl text-center lg:text-left">
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight mb-3 sm:mb-4">
                Let’s Connect
              </h2>
              <p className="text-sm sm:text-lg lg:text-xl text-zinc-300 leading-relaxed font-normal">
                Book a call with our human agents to quickly discover how
                Soltrix can help you grow revenue.
              </p>
            </div>

            {/* CTA Button */}
            <div className="relative z-10 flex-shrink-0 w-full sm:w-auto text-center">
              <Link
                href="/contact"
                className="relative inline-flex items-center justify-center gap-3.5 px-8 py-4 sm:px-9 sm:py-5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white font-extrabold text-base sm:text-lg transition-all duration-300 shadow-[0_10px_30px_-5px_rgba(249,115,22,0.5)] hover:shadow-[0_15px_35px_-5px_rgba(249,115,22,0.6)] hover:scale-[1.05] active:scale-[0.98] group overflow-hidden w-full sm:w-auto"
              >
                <span className="absolute inset-0 w-full h-full bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
                <span className="relative z-10">Contact us</span>
                <ArrowRight className="h-5 w-5 relative z-10 group-hover:translate-x-1.5 transition-transform duration-300" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
