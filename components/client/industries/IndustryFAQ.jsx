"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function IndustryFAQ({ faq }) {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  if (!faq || !faq.items) return null;

  return (
    <section className="relative py-14 sm:py-20 lg:py-28 overflow-hidden bg-white text-zinc-900 border-b border-zinc-100">
      {/* Ambient Background Accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 sm:w-[800px] h-64 sm:h-[400px] bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.15] bg-[radial-gradient(#cbd5e1_1.2px,transparent_1.2px)] [bg-size:24px_24px] pointer-events-none" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-zinc-900 leading-[1.15]">
            {faq.title || "Frequently Asked Questions"}
          </h2>
          {faq.subtitle && (
            <p className="text-sm sm:text-lg text-zinc-600 leading-relaxed font-normal mt-3 sm:mt-4">
              {faq.subtitle}
            </p>
          )}
        </div>

        {/* Accordion List */}
        <div className="space-y-3 sm:space-y-4">
          {faq.items.map((item, qIdx) => {
            const isOpen = openFaqIndex === qIdx;
            return (
              <div
                key={qIdx}
                className="rounded-2xl bg-slate-50/80 border border-zinc-200/80 overflow-hidden transition-all duration-300 hover:border-orange-500/30"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : qIdx)}
                  className="w-full px-5 sm:px-8 py-4 sm:py-5 text-left flex items-center justify-between gap-3 font-bold text-zinc-900 text-base sm:text-xl transition-colors focus:outline-none cursor-pointer"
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

                {isOpen && (
                  <div
                    className="overflow-hidden transition-all duration-300"
                  >
                    <div className="px-5 sm:px-8 pb-5 sm:pb-6 text-zinc-600 text-sm sm:text-base leading-relaxed border-t border-zinc-200/40 pt-3 sm:pt-4 font-normal">
                      {item.answer}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
