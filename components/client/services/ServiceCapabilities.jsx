"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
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
  FolderCheck,
  Users,
  Laptop,
  Trophy,
  Briefcase,
} from "lucide-react";

function CapabilityGraphic({ image, title }) {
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
}

function ServiceCapabilities({ capabilities }) {
  const [flippedCapability, setFlippedCapability] = useState(null);

  if (!capabilities || capabilities.length === 0) return null;

  return (
    <section className="py-10 md:py-24 bg-zinc-50/50 dark:bg-zinc-950/40 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808006_1px,transparent_1px),linear-gradient(to_bottom,#80808006_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] pointer-events-none" />

      <div className="mx-auto max-w-8xl px-6 lg:px-8 relative z-10">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-zinc-900 dark:text-white text-center mb-6 lg:mb-16 uppercase">
          Our <span className="text-orange-500">Capabilities</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {capabilities.map((item, idx) => {
            const isFlipped = flippedCapability === idx;

            return (
              <div
                key={idx}
                onClick={() =>
                  setFlippedCapability((prev) => (prev === idx ? null : idx))
                }
                className="group relative min-h-[380px] sm:min-h-[400px] lg:min-h-[420px] rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 p-5 sm:p-6 overflow-hidden shadow-sm hover:shadow-xl hover:border-orange-500/40 transition-all duration-500 cursor-pointer flex flex-col justify-between"
              >
                <div
                  className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-orange-500 to-amber-500 transition-opacity duration-300 ${
                    isFlipped
                      ? "opacity-100"
                      : "opacity-0 group-hover:opacity-100"
                  }`}
                />

                <h3
                  className={`text-lg lg:text-xl font-bold transition-colors duration-300 z-10 text-center leading-snug mb-2 md:min-h-[56px] flex items-center justify-center ${
                    isFlipped
                      ? "text-orange-500"
                      : "text-zinc-900 dark:text-white group-hover:text-orange-500"
                  }`}
                >
                  {item.title}
                </h3>

                <div className="relative flex-1 md:mt-3 flex items-center justify-center overflow-hidden">
                  <div
                    className={`absolute inset-0 flex items-center justify-center transition-all duration-500 pointer-events-none ${
                      isFlipped
                        ? "opacity-0 scale-95"
                        : "group-hover:opacity-0 group-hover:scale-95"
                    }`}
                  >
                    <CapabilityGraphic image={item.image} title={item.title} />
                  </div>

                  <div
                    className={`absolute inset-0 flex items-center justify-center p-4 overflow-y-auto scrollbar-none transition-all duration-500 bg-white/95 dark:bg-zinc-900/95 rounded-2xl ${
                      isFlipped
                        ? "opacity-100 pointer-events-auto"
                        : "opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto"
                    }`}
                  >
                    <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed text-center font-normal">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ServiceCapabilities;
