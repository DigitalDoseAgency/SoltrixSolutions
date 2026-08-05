"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function ApproachSteps({ sectionSteps, heading }) {
  const [activeStep, setActiveStep] = useState(0);

  if (!sectionSteps || sectionSteps.length === 0) return null;

  return (
    <section className="py-10 md:py-24 bg-white dark:bg-zinc-955 text-zinc-900 dark:text-white relative overflow-hidden border-t border-zinc-200/50 dark:border-zinc-800/60">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808006_1px,transparent_1px),linear-gradient(to_bottom,#80808006_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] pointer-events-none" />

      <div className="mx-auto max-w-6xl px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase leading-tight mb-3 text-zinc-900 dark:text-white">
            <span className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-400 bg-clip-text text-transparent">
              {heading || "Our Approach"}
            </span>
          </h2>
          <div className="w-16 h-1 bg-orange-500 mx-auto shadow-[0_2px_10px_rgba(249,115,22,0.4)] mb-4" />
        </div>

        {/* Mobile Navigation */}
        <div className="block md:hidden w-full max-w-sm mx-auto mb-8 px-2">
          <div className="flex items-center justify-between bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-3 rounded-2xl shadow-sm">
            <button
              onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
              disabled={activeStep === 0}
              className={`p-2.5 rounded-xl transition-all cursor-pointer ${
                activeStep === 0
                  ? "opacity-30 cursor-not-allowed bg-zinc-200 dark:bg-zinc-800 text-zinc-400"
                  : "bg-orange-500 text-white shadow-md shadow-orange-500/30 active:scale-95"
              }`}
              aria-label="Previous step"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-500 text-white font-black text-base flex items-center justify-center shadow-md shadow-orange-500/20 shrink-0">
                {activeStep + 1}
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-orange-500 dark:text-orange-400">
                  Step {activeStep + 1} of {sectionSteps.length}
                </span>
                <span className=" font-bold text-zinc-900 dark:text-white line-clamp-1">
                  {sectionSteps[activeStep]?.stepTitle ||
                    sectionSteps[activeStep]?.title}
                </span>
              </div>
            </div>

            <button
              onClick={() =>
                setActiveStep((prev) =>
                  Math.min(sectionSteps.length - 1, prev + 1),
                )
              }
              disabled={activeStep === sectionSteps.length - 1}
              className={`p-2.5 rounded-xl transition-all cursor-pointer ${
                activeStep === sectionSteps.length - 1
                  ? "opacity-30 cursor-not-allowed bg-zinc-200 dark:bg-zinc-800 text-zinc-400"
                  : "bg-orange-500 text-white shadow-md shadow-orange-500/30 active:scale-95"
              }`}
              aria-label="Next step"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:block w-full max-w-3xl mx-auto mb-12 sm:mb-16 px-2">
          <div className="flex items-center justify-between relative">
            {sectionSteps.map((step, idx) => {
              const isActive = activeStep === idx;
              const isCompleted = activeStep > idx;

              return (
                <button
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className="group flex flex-col items-center focus:outline-none cursor-pointer select-none relative z-10"
                >
                  <div
                    className={`h-10 w-10 sm:h-12 sm:w-12 rounded-2xl border-2 transition-all duration-300 flex items-center justify-center font-bold ${
                      isActive
                        ? "border-orange-500 bg-orange-500 text-white shadow-[0_0_16px_rgba(249,115,22,0.4)] scale-110"
                        : isCompleted
                          ? "border-orange-500/60 text-orange-500 bg-orange-500/10"
                          : "border-zinc-200 dark:border-zinc-800 text-zinc-400 dark:text-zinc-600"
                    }`}
                  >
                    {idx + 1}
                  </div>
                  <span
                    className={` font-bold uppercase tracking-wider mt-3 ${
                      isActive
                        ? "text-orange-500"
                        : "text-zinc-400 dark:text-zinc-500"
                    }`}
                  >
                    {step.stepTitle || step.title || `Step ${idx + 1}`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step details display */}
        <div className="w-full max-w-3xl mx-auto p-8 rounded-3xl bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 text-center">
          <div
            key={activeStep}
            className="space-y-3 transition-all duration-300"
          >
            <span className=" font-bold uppercase tracking-widest text-orange-500 block">
              Step 0{activeStep + 1}
            </span>
            <h3 className="text-2xl font-black text-zinc-900 dark:text-white">
              {sectionSteps[activeStep]?.stepTitle ||
                sectionSteps[activeStep]?.title}
            </h3>
            <p className="text-zinc-600 dark:text-zinc-300 text-base leading-relaxed max-w-xl mx-auto">
              {sectionSteps[activeStep]?.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ApproachSteps;
