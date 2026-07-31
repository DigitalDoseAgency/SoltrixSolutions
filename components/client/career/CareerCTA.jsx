"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Sparkles } from "lucide-react";

export default function CareerCTA() {
  const scrollToPositions = () => {
    const el = document.getElementById("open-positions");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="py-12 sm:py-16 relative overflow-hidden bg-transparent">
      {/* Background Animated Glow Orb */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.3, 0.15],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-gradient-to-r from-orange-500/20 via-amber-500/15 to-orange-600/10 blur-3xl rounded-full pointer-events-none"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full font-extrabold uppercase tracking-widest text-orange-600 dark:text-orange-400 bg-orange-500/10 border border-orange-500/20 mb-3 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-orange-500 animate-pulse" />
            <span>Take The Next Step</span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight mb-4">
            Ready to Build the{" "}
            <span className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 bg-clip-text text-transparent">
              Future Together?
            </span>
          </h2>

          <p className="text-slate-600 dark:text-slate-400 sm:text-base font-medium max-w-xl mx-auto leading-relaxed mb-6">
            Become part of a passionate team solving complex enterprise business
            challenges through innovation, technology, and collaboration.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-6">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={scrollToPositions}
              className="w-full sm:w-auto px-7 py-3.5 bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-bold rounded-xl shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 flex items-center justify-center gap-2 group cursor-pointer transition-colors"
            >
              <span>View Open Positions</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href="mailto:careers@soltrix.com"
              className="w-full sm:w-auto px-7 py-3.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-semibold rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center gap-2 transition-colors"
            >
              <Mail className="w-4 h-4 text-orange-500 dark:text-orange-400" />
              <span>Contact Recruitment</span>
            </motion.a>
          </div>

          <div className="text-slate-500 dark:text-slate-400 ">
            Have questions for our talent acquisition team? Reach out directly
            at{" "}
            <a
              href="mailto:careers@soltrix.com"
              className="text-orange-600 dark:text-orange-400 font-bold hover:underline"
            >
              careers@soltrix.com
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
