"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function CEOQuote() {
  return (
    <section className="bg-zinc-50 dark:bg-zinc-950/20  ">
      <div className="">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative  overflow-hidden bg-zinc-950 border border-zinc-800 shadow-2xl min-h-[500px] grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Background Image with Dark Blue / Orange overlay */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/city_skyline.png"
              alt="City Skyline"
              fill
              className="object-cover opacity-75 filter "
              priority
            />
            {/* Themed Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-black via-black/75 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/[0.03] to-transparent pointer-events-none" />
          </div>

          {/* Left Column: Text Content */}
          <div className="relative z-10 lg:col-span-7 flex flex-col justify-center px-8 py-12 sm:p-12 lg:pl-16 space-y-6">
            <span className="text-orange-500 font-extrabold uppercase tracking-wider">
              Looking Forward
            </span>

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
              &ldquo;In ServiceNow management, the biggest challenge is
              engineering intelligent workflows for operational
              excellence.&rdquo;
            </h3>

            <p className="text-white text-base leading-relaxed italic">
              We believe that no operational challenge is insurmountable with
              the right strategy and expertise. Overcoming them simply demands
              an unwavering commitment to innovation, and that is precisely what
              Soltrix delivers.
            </p>

            <div className="pt-4 border-t border-zinc-800/80">
              <h4 className="text-xl font-bold text-white">-------</h4>
              <p className="text-zinc-500 text-lg mt-1">
                CEO & Co-Founder, Soltrix Solutions
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 pt-2  text-zinc-400">
              <span className="text-orange-400 font-bold">
                18+ Years of Service Excellence
              </span>
            </div>
          </div>

          {/* Right Column: CEO Image */}
          <div className="relative z-10 lg:col-span-5 h-[320px] sm:h-[400px] lg:h-auto flex items-end justify-center lg:justify-end lg:pr-8 overflow-hidden">
            <div className="relative w-full h-full min-h-[300px] lg:h-[480px] aspect-[4/5] sm:aspect-auto">
              <Image
                src="/images/CEO.png"
                alt="Sagar Pelaprolu, CEO"
                fill
                className="object-contain object-bottom filter drop-shadow-[0_20px_50px_rgba(249,115,22,0.15)]"
                sizes="(max-w-lg) 100vw, 450px"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
