"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function FAQLayout({
  title = "Frequently Asked Questions",
  subtitle = "Find quick answers to common questions about our services and solutions.",
  items = [],
  faq,
  className = "",
}) {
  const [openIndex, setOpenIndex] = useState(null);

  // Normalize items array from items prop or faq object
  const faqItems =
    Array.isArray(items) && items.length > 0
      ? items
      : Array.isArray(faq?.items) && faq.items.length > 0
        ? faq.items
        : Array.isArray(faq)
          ? faq
          : [];

  const sectionTitle = faq?.title || title;
  const sectionSubtitle = faq?.subtitle || subtitle;

  if (!faqItems || faqItems.length === 0) return null;

  return (
    <section
      className={`relative py-14 sm:py-20 lg:py-24 overflow-hidden bg-white dark:bg-zinc-955 text-zinc-900 dark:text-white border-t border-zinc-100 dark:border-zinc-900 ${className}`}
    >
      {/* Subtle Background Mesh Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-orange-500/5 dark:bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-4xl px-6 lg:px-8 relative z-10 w-full">
        {/* Section Header */}
        {(sectionTitle || sectionSubtitle) && (
          <div className="text-center  mx-auto mb-12 sm:mb-16 space-y-3">
            {sectionTitle && (
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-zinc-900 dark:text-white uppercase leading-tight">
                {sectionTitle}
              </h2>
            )}
            {sectionSubtitle && (
              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed">
                {sectionSubtitle}
              </p>
            )}
            <div className="w-12 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto rounded-full pt-0.5" />
          </div>
        )}

        {/* Minimal Accordion List */}
        <div className="space-y-3 sm:space-y-4">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl transition-all duration-300 border overflow-hidden ${
                  isOpen
                    ? "bg-slate-50 dark:bg-zinc-900 border-orange-500/40 shadow-sm"
                    : "bg-slate-50/60 dark:bg-zinc-900/50 border-zinc-200/80 dark:border-zinc-800/80 hover:border-zinc-300 dark:hover:border-zinc-700"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-bold text-zinc-900 dark:text-white text-base sm:text-lg lg:text-xl transition-colors cursor-pointer select-none group"
                >
                  <span className="leading-snug group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors">
                    {item.question}
                  </span>
                  <div
                    className={`flex-shrink-0 p-2 rounded-xl transition-all duration-300 ${
                      isOpen
                        ? "bg-orange-500 text-white rotate-180 shadow-xs"
                        : "bg-zinc-200/70 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 group-hover:bg-orange-500/10 group-hover:text-orange-500"
                    }`}
                  >
                    <ChevronDown className="h-4 w-4 sm:h-5 sm:w-5 stroke-[2.5]" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 text-zinc-650 dark:text-zinc-400 text-sm sm:text-base leading-relaxed font-normal border-t border-zinc-200/40 dark:border-zinc-800/60 mt-1">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
