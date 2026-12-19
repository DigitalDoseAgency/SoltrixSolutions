"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CTABanner({
  badge = "Transform Your Business",
  title = "Schedule a call with our team",
  description = "Book a call with our human agents to quickly discover how Soltrix can help you grow revenue.",
  buttonText = "Contact us",
  buttonLink = "/contact",
  secondaryButtonText,
  secondaryButtonLink,
}) {
  return (
    <section className="relative py-8 lg:py-20 overflow-hidden bg-transparent">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Animated Border Beam Outer Wrapper */}
        <div className="relative rounded-3xl p-[1.5px] overflow-hidden group shadow-2xl shadow-orange-500/10">
          {/* Rotating Border Beam Light Effect */}
          <div className="absolute inset-[-1000%] animate-[spin_5s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,#f97316_25%,#f59e0b_50%,transparent_55%)] opacity-80 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Inner Light/Vibrant Content Card */}
          <div className="relative rounded-[22px] bg-gradient-to-tr from-white via-orange-50/60 to-amber-50/40 dark:from-zinc-900/95 dark:via-zinc-900/98 dark:to-zinc-950/95 p-8 sm:p-12 md:p-16 text-center overflow-hidden border border-orange-200/80 dark:border-zinc-800/80 backdrop-blur-xl shadow-xl">
            {/* Tech Mesh Grid Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#f9731610_1px,transparent_1px),linear-gradient(to_bottom,#f9731610_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

            {/* Floating Background Ambient Glow */}
            <motion.div
              animate={{
                scale: [1, 1.25, 1],
                opacity: [0.2, 0.45, 0.2],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-gradient-to-r from-orange-500/20 via-amber-500/20 to-orange-600/10 blur-3xl rounded-full pointer-events-none"
            />

            {/* Card Content */}
            <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
              {/* Optional Top Badge */}
              {badge && (
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-600 dark:text-orange-400 text-xs font-bold uppercase tracking-widest mb-6 shadow-xs">
                  <Sparkles className="h-3.5 w-3.5 text-orange-500" />
                  <span>{badge}</span>
                </div>
              )}

              {/* Main Title */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-zinc-900 dark:text-white leading-[1.15] uppercase">
                {title}
              </h2>

              {/* Description */}
              {description && (
                <p className="mt-4 text-zinc-650 dark:text-zinc-400 text-base sm:text-lg lg:text-xl max-w-2xl leading-relaxed font-normal">
                  {description}
                </p>
              )}

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link href={buttonLink}>
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-400 hover:to-amber-400 text-white rounded-2xl font-extrabold px-8 py-6 text-sm sm:text-base uppercase tracking-wider shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/40 hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 gap-2.5 border border-white/20"
                  >
                    <span>{buttonText}</span>
                    <ArrowRight className="h-5 w-5 text-white" />
                  </Button>
                </Link>

                {secondaryButtonText && secondaryButtonLink && (
                  <Link href={secondaryButtonLink}>
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-zinc-300 dark:border-zinc-700 bg-white/80 dark:bg-zinc-900/60 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-2xl font-bold px-8 py-6 text-sm sm:text-base uppercase tracking-wider backdrop-blur-md transition-all duration-300"
                    >
                      <span>{secondaryButtonText}</span>
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
