"use client";

import React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

// ── Per-category image maps ─────────────────────────────────────────────────
const TAB_IMAGES = {
  "it-workflows": [
    "/solutions/ITtab1.webp",
    "/solutions/ITtab2.webp",
    "/solutions/ITtab3.webp",
    "/solutions/ITtab4.webp",
  ],
  "hr-workflows": [
    "/solutions/HRworkflowTab1.avif",
    "/solutions/HRworkflowTab2.avif",
    "/solutions/HRworkflowTab3.avif",
    "/solutions/HRworkflowTab4.avif",
  ],
  "customer-workflows": [
    "/solutions/CustomerTab1.webp",
    "/solutions/CustomerTab2.avif",
  ],
  automation: [
    "/solutions/AutomationTab1.avif",
    "/solutions/AutomationTab2.avif",
    "/solutions/AutomationTab3.avif",
    "/solutions/AutomationTab4.avif",
  ],
};

export const SolutionTabGraphic = ({ index, category }) => {
  const images = TAB_IMAGES[category];

  // ── Real screenshot for any supported category ───────────────────────────
  if (images) {
    const src = images[index] ?? images[0];

    return (
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/9]  shadow-2xl overflow-hidden select-none p-2 sm:p-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${category}-${index}`}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full h-full"
          >
            <Image
              src={src}
              alt={`${category} tab ${index + 1}`}
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  // ── Fallback placeholder (unknown category) ──────────────────────────────
  return (
    <div className="relative w-full aspect-[4/3] rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center select-none">
      <span className="text-zinc-400 text-sm font-mono">No preview</span>
    </div>
  );
};
