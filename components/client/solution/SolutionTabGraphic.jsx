"use client";

import React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";

// ── Per-category image maps ─────────────────────────────────────────────────
const TAB_IMAGES = {
  "it-workflows": [
    "/solutions/ITtab1.webp",
    "/solutions/ITtab2.webp",
    "/solutions/ITtab3.webp",
    "/solutions/ITtab4.webp",
  ],
  "hr-workflows": [
    "/solutions/HRworkflowTab1.webp",
    "/solutions/HRworkflowTab2.webp",
    "/solutions/HRworkflowTab3.webp",
    "/solutions/HRworkflowTab4.webp",
  ],
  "customer-workflows": [
    "/solutions/CustomerTab1.webp",
    "/solutions/CustomerTab2.webp",
  ],
  automation: [
    "/solutions/AutomationTab1.webp",
    "/solutions/AutomationTab2.webp",
    "/solutions/AutomationTab3.webp",
    "/solutions/AutomationTab4.webp",
  ],
};

export const SolutionTabGraphic = ({ index = 0, category = "", image }) => {
  // Normalize category key
  const normalizedKey = (category || "").toLowerCase().split("/").pop();
  const categoryImages = TAB_IMAGES[normalizedKey] || TAB_IMAGES["it-workflows"];

  // Determine final image source: custom image prop > category map > first image fallback
  const src =
    image ||
    (categoryImages
      ? categoryImages[index] ?? categoryImages[index % categoryImages.length] ?? categoryImages[0]
      : null);

  if (src) {
    return (
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl shadow-2xl overflow-hidden select-none p-2 sm:p-3 bg-zinc-950/40 border border-zinc-200/40 dark:border-zinc-800/80">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${normalizedKey}-${index}-${src}`}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="relative w-full h-full"
          >
            <Image
              src={src}
              alt={`${normalizedKey} tab ${index + 1}`}
              fill
              className="object-contain rounded-xl"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  // Fallback placeholder
  return (
    <div className="relative w-full aspect-[4/3] rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center select-none">
      <span className="text-zinc-400 font-mono text-sm">No preview available</span>
    </div>
  );
};
