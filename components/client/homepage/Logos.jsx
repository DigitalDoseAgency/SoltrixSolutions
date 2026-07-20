"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Logos() {
  const logos = [
    { name: "Alnylam Labs", src: "/client_logos/alnylam.webp" },
    { name: "Apollo Global", src: "/client_logos/apollo.webp" },
    { name: "Broad Institute", src: "/client_logos/broad_institute.webp" },
    { name: "CCC", src: "/client_logos/ccc.webp" },
    { name: "Collibra", src: "/client_logos/collibra.webp" },
    { name: "Delta Dental", src: "/client_logos/deltadental.webp" },
    { name: "Dana-Farber Cancer Institute", src: "/client_logos/dfcinstitute.webp" },
    { name: "Mass General Brigham", src: "/client_logos/massGB.webp" },
    { name: "McKinsey & Company", src: "/client_logos/mckinsey.webp" },
    { name: "Microsoft Research", src: "/client_logos/msr.webp" },
    { name: "SRC", src: "/client_logos/src.webp" },
    { name: "Staples", src: "/client_logos/staples.webp" },
    { name: "Sunbelt Rentals", src: "/client_logos/sunbeltrentals.webp" },
    { name: "TRC Companies", src: "/client_logos/trc.webp" },
    { name: "UTC Aerospace Systems", src: "/client_logos/utcserospace.webp" },
    { name: "Westat", src: "/client_logos/westat.webp" },
    { name: "Yale University", src: "/client_logos/yale.webp" }
  ];

  return (
    <section className="py-12 lg:py-20 overflow-hidden bg-zinc-50 dark:bg-zinc-950 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10 mb-8">
        {/* Section Header */}
        <div className="relative flex flex-col items-center justify-center text-center select-none">
          {/* Subtle background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-12 bg-orange-500/10 dark:bg-orange-500/5 blur-2xl rounded-full pointer-events-none" />
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 text-2xl sm:text-3xl lg:text-4xl font-black uppercase tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-700 dark:from-white dark:via-zinc-200 dark:to-zinc-300 pb-2"
          >
            Companies that rely on Soltrix to manage customers
          </motion.h2>
          
          {/* Flat rectangular tech underline (no curves) */}
          <div className="w-16 h-1 bg-orange-500 mt-4 shadow-[0_2px_10px_rgba(249,115,22,0.4)]" />
        </div>
      </div>

      {/* Scrolling Marquee Container */}
      <div className="marquee-container pause-on-hover py-4 flex w-full overflow-hidden">
        {/* First track */}
        <div className="marquee-track gap-12 pr-12 items-center">
          {logos.map((logo, index) => (
            <div
              key={`logo-1-${index}`}
              className="flex-shrink-0 relative h-20 md:h-32 w-32 md:w-36 transition-all duration-300 hover:scale-105 group cursor-pointer"
            >
              <Image
                src={logo.src}
                alt={logo.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-contain transition-all duration-300 group-hover:scale-102"
              />
            </div>
          ))}
        </div>

        {/* Second identical track for seamless loop */}
        <div className="marquee-track gap-12 pr-12 items-center" aria-hidden="true">
          {logos.map((logo, index) => (
            <div
              key={`logo-2-${index}`}
              className="flex-shrink-0 relative h-14 md:h-16 w-32 md:w-36 transition-all duration-300 hover:scale-105 group cursor-pointer"
            >
              <Image
                src={logo.src}
                alt={logo.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-contain transition-all duration-300 group-hover:scale-102"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
