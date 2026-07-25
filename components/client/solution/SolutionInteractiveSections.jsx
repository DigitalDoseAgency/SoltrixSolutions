"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { SolutionTabGraphic } from "@/components/client/solution/SolutionTabGraphic";
import { SolutionStepGraphic } from "@/components/client/solution/SolutionStepGraphic";

export function SolutionHeroSlider({ slides }) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (!slides || slides.length === 0) return;
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [slides]);

  if (!slides || slides.length === 0) return null;

  return (
    <div className="w-full flex flex-col items-start">
      <div
        key={activeSlide}
        className="w-full flex flex-col items-start transition-all duration-300"
      >
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-zinc-900 dark:text-white leading-tight mb-5 uppercase">
          {slides[activeSlide].title}
        </h1>
        <p className=" text-lg md:text-xl text-zinc-650 dark:text-zinc-400 leading-relaxed max-w-2xl mb-8">
          {slides[activeSlide].description}
        </p>

        <div className="flex flex-wrap gap-4">
          <Link href="#overview-details">
            <Button
              size="lg"
              variant="outline"
              className="border-zinc-200 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-900/60 text-zinc-900 dark:text-white rounded-full px-6 py-5.5 font-bold uppercase tracking-wider transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]"
            >
              <span>Learn more</span>
            </Button>
          </Link>
          <Link href="/contact">
            <Button
              size="lg"
              className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-6 py-5.5 font-bold uppercase tracking-wider shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 transition-all duration-200 flex items-center gap-2 hover:scale-[1.03] active:scale-[0.97]"
            >
              <span>Demo</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Dot Indicators */}
      <div className="flex gap-2.5 mt-8">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveSlide(idx)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              activeSlide === idx
                ? "w-8 bg-orange-500"
                : "w-2.5 bg-zinc-300 dark:bg-zinc-700 hover:bg-zinc-400 dark:hover:bg-zinc-600"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export function SolutionInteractiveTabs({ tabs, slugStr }) {
  const [activeTab, setActiveTab] = useState(0);

  if (!tabs || tabs.length === 0) return null;

  return (
    <section id="overview-details" className="py-12 md:py-18 bg-black text-white relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center">
          {/* Tab Navigation Buttons */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 bg-zinc-900/80 p-1.5 sm:p-2 rounded-full border border-zinc-800 backdrop-blur-md">
            {tabs.map((tab, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  activeTab === idx
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/25"
                    : "text-zinc-400 hover:text-white hover:bg-zinc-800/60"
                }`}
              >
                {tab.menuName || tab.title}
              </button>
            ))}
          </div>

          {/* Tab Content Card */}
          <div className="w-full bg-zinc-900/60 border border-zinc-800 p-8 sm:p-12 rounded-2xl mt-4 md:mt-8 lg:mt-12 backdrop-blur-sm relative overflow-hidden">
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <div
                key={activeTab}
                className="transition-all duration-300"
              >
                <h3 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-5 leading-tight">
                  {tabs[activeTab].title}
                </h3>
                <p className="text-lg md:text-xl text-zinc-300 leading-relaxed font-medium">
                  {tabs[activeTab].description}
                </p>
              </div>

              <SolutionTabGraphic index={activeTab} category={slugStr} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SolutionStepProcess({ steps, slugStr }) {
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!steps || steps.length === 0 || isPaused) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [steps, isPaused]);

  if (!steps || steps.length === 0) return null;

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="py-12 md:py-18  dark:bg-zinc-955  relative overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="text-center mb-6 lg:mb-16 max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-4xl font-extrabold text-zinc-900 dark:text-white tracking-tight leading-tight">
            How We Do It
          </h2>
        </div>

        <div className="relative w-full max-w-4xl mx-auto mb-6 lg:mb-20 px-4">
          <div
            className="absolute top-4 sm:top-6 h-1.5 bg-zinc-200 dark:bg-zinc-800/80 -translate-y-1/2 rounded-full pointer-events-none z-0"
            style={{
              left: `${100 / (steps.length * 2)}%`,
              right: `${100 / (steps.length * 2)}%`,
            }}
          />

          <div
            className="absolute top-4 sm:top-6 h-1.5 bg-gradient-to-r from-orange-600 via-amber-500 to-orange-500 -translate-y-1/2 rounded-full transition-all duration-500 pointer-events-none z-0 shadow-[0_0_12px_rgba(249,115,22,0.4)]"
            style={{
              left: `${100 / (steps.length * 2)}%`,
              width: `${(activeStep / (steps.length - 1)) * (100 - 100 / steps.length)}%`,
            }}
          />

          <div className="relative flex justify-between items-center w-full z-10">
            {steps.map((step, idx) => {
              const isActive = idx === activeStep;
              const isCompleted = idx < activeStep;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className="group flex flex-col items-center focus:outline-none cursor-pointer select-none"
                  style={{ width: `${100 / steps.length}%` }}
                >
                  <div className="relative flex items-center justify-center">
                    <div
                      className={`h-8 w-8 sm:h-12 sm:w-12 rounded-full border-2 transition-all duration-350 flex items-center justify-center bg-white dark:bg-zinc-955 font-bold font-mono  sm:text-sm shadow-md ${
                        isActive
                          ? "border-orange-500 bg-orange-500  ring-4 sm:ring-8 ring-orange-500/10 shadow-[0_0_20px_rgba(249,115,22,0.4)] scale-110"
                          : isCompleted
                            ? "border-orange-500/60 text-orange-500 bg-orange-500/[0.04] dark:bg-orange-500/[0.02]"
                            : "border-zinc-200 dark:border-zinc-800 text-zinc-400 dark:text-zinc-650 group-hover:border-zinc-350 dark:group-hover:border-zinc-700"
                      }`}
                    >
                      {isCompleted ? (
                        <svg
                          className="w-4 h-4 sm:w-5 sm:h-5 stroke-[3]"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4.5 12.75l6 6 9-13.5"
                          />
                        </svg>
                      ) : (
                        <span>{idx + 1}</span>
                      )}
                    </div>
                    {isActive && (
                      <div className="absolute inset-0 rounded-full bg-orange-500/20 animate-ping -z-10" />
                    )}
                  </div>

                  <span
                    className={`hidden sm:block  sm: font-bold sm:font-black uppercase tracking-widest mt-5 text-center px-2 transition-colors duration-300 max-w-full truncate ${
                      isActive
                        ? "text-zinc-900 dark:text-white"
                        : "text-zinc-400 dark:text-zinc-550 group-hover:text-zinc-600 dark:group-hover:text-zinc-455"
                    }`}
                  >
                    {step.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-12 items-center max-w-6xl mx-auto bg-zinc-50/50 dark:bg-zinc-900/10 border border-zinc-200 dark:border-zinc-900/60 p-8 sm:p-12 rounded-[32px]">
          <div className="lg:col-span-7 text-left flex flex-col justify-center">
            <div
              key={activeStep}
              className="space-y-4 transition-all duration-300"
            >
              <p className="block md:hidden text-2xl">
                {steps[activeStep].label}
              </p>
              <h3 className="text-xl md:text-4xl font-bold md:font-extrabold text-zinc-900 dark:text-white tracking-tight leading-tight">
                {steps[activeStep].title || steps[activeStep].label}
              </h3>
              <p className="text-zinc-655 dark:text-zinc-400  leading-relaxed">
                {steps[activeStep].description}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center items-center">
            <SolutionStepGraphic index={activeStep} category={slugStr} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function SolutionFAQAccordion({ faqs }) {
  const [openFaq, setOpenFaq] = useState(null);

  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="py-10 md:py-20 bg-black text-white relative overflow-hidden">
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-orange-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-8xl px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 text-center md:text-left space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-none uppercase">
              Clear Answers
              <br />
              <span className="text-orange-500">To Your Questions</span>
            </h2>
            <p className="text-zinc-400 text-base sm:text-lg leading-relaxed font-medium max-sm:mb-0">
              Have questions about integration, methodology, compliance, or
              setup? Explore our quick directory of frequently asked
              inquiries.
            </p>

            <div className="hidden lg:block p-6 rounded-3xl bg-zinc-900 border border-zinc-800 backdrop-blur-md relative overflow-hidden group">
              <div className="relative z-10 space-y-3">
                <h4 className="text-xl font-bold text-white uppercase tracking-wider">
                  Still have questions?
                </h4>
                <p className="text-lg text-zinc-400 leading-normal font-medium">
                  Our certified solutions consultants are available to walk
                  through custom architectural requirements for your
                  enterprise.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 font-semibold text-orange-500 hover:text-orange-400 uppercase tracking-widest pt-2 group/link"
                >
                  Ask Our Team
                  <ArrowRight className="h-3.5 w-3.5 transform transition-transform duration-300 group-hover/link:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`border-b border-zinc-800 transition-all duration-350 ${
                    isOpen
                      ? "bg-zinc-900/80 px-6 py-1 rounded-2xl border-t border-x border-zinc-700/60 shadow-sm"
                      : "py-2 px-4 hover:bg-zinc-900/50"
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between py-5 text-left focus:outline-none select-none cursor-pointer group"
                  >
                    <span
                      className={`text-xl md:text-2xl font-bold tracking-tight pr-6 transition-colors duration-300 ${
                        isOpen
                          ? "text-orange-500"
                          : "text-white group-hover:text-zinc-300"
                      }`}
                    >
                      {faq.question}
                    </span>
                    <div
                      className={`shrink-0 h-8 w-8 rounded-full flex items-center justify-center border transition-all duration-300 ${
                        isOpen
                          ? "bg-orange-500 border-orange-500 text-white rotate-180 shadow-[0_0_10px_rgba(249,115,22,0.3)]"
                          : "bg-zinc-900 border-zinc-700 text-zinc-400"
                      }`}
                    >
                      <ChevronDown className="h-4 w-4 stroke-[2.5]" />
                    </div>
                  </button>

                  {isOpen && (
                    <div
                      className="overflow-hidden pb-5 text-zinc-300 leading-relaxed transition-all duration-300"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
