"use client";

import React, { useState } from "react";
import { UserCheck, Workflow, CheckCircle } from "lucide-react";

export default function HowWeWorkStepper({ steps }) {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center pt-6">
      {/* Left: Active steps content switcher (Typographical Vertical Tracker) */}
      <div className="lg:col-span-6 relative pl-6 border-l border-zinc-200 dark:border-zinc-800 py-2 space-y-6">
        {steps.map((step, idx) => (
          <div
            key={idx}
            onClick={() => setActiveStep(idx)}
            className="group cursor-pointer text-left relative pl-6"
          >
            {/* Sliding active Y line indicator */}
            {activeStep === idx && (
              <div className="absolute left-[-26px] w-[3px] h-7 bg-orange-500 rounded-full transition-all duration-300" />
            )}

            <div className="flex items-baseline gap-2.5">
              <span
                className={`uppercase font-bold transition-colors duration-200 ${
                  activeStep === idx ? "text-orange-500" : "text-zinc-400"
                }`}
              >
                {step.badge}
              </span>
              <span
                className={`font-black transition-colors duration-200 ${
                  activeStep === idx
                    ? "text-orange-500/80"
                    : "text-zinc-300 dark:text-zinc-700"
                }`}
              >
                {step.number}
              </span>
            </div>

            <h1
              className={`text-2xl lg:text-3xl font-black tracking-tight transition-colors duration-200 ${
                activeStep === idx
                  ? "text-zinc-900 dark:text-white"
                  : "text-zinc-500 hover:text-zinc-700 dark:text-zinc-550 dark:hover:text-zinc-400"
              }`}
            >
              {step.title}
            </h1>

            {activeStep === idx && (
              <p className="text-zinc-650 lg:text-lg dark:text-zinc-400 leading-relaxed mt-2 transition-all duration-300">
                {step.description}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Right: Abstract Dynamic Illustration representing current active step */}
      <div className="lg:col-span-6 flex items-center justify-center relative min-h-[350px] my-auto">
        {/* Background gradient blur highlight */}
        <div className="absolute inset-0 pointer-events-none opacity-20 dark:opacity-10 flex items-center justify-center">
          <div className="w-72 h-72 rounded-full bg-gradient-to-tr from-orange-500 to-indigo-500 blur-3xl animate-pulse" />
        </div>

        <div className="w-full max-w-[420px] flex flex-col justify-between lg:py-6 relative z-10">
          {/* Meta header */}
          <div className="flex justify-between items-center border-b border-zinc-100 dark:border-zinc-900 pb-4 lg:mb-8">
            <span className="font-black text-zinc-400 dark:text-zinc-550 uppercase tracking-widest">
              Active Workspace
            </span>
            <div className="flex gap-1.5">
              <span
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${activeStep >= 0 ? "bg-orange-500 scale-110 shadow-[0_0_8px_rgba(249,115,22,0.4)]" : "bg-zinc-200 dark:bg-zinc-800"}`}
              />
              <span
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${activeStep >= 1 ? "bg-orange-500 scale-110 shadow-[0_0_8px_rgba(249,115,22,0.4)]" : "bg-zinc-200 dark:bg-zinc-800"}`}
              />
              <span
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${activeStep >= 2 ? "bg-orange-500 scale-110 shadow-[0_0_8px_rgba(249,115,22,0.4)]" : "bg-zinc-200 dark:bg-zinc-800"}`}
              />
            </div>
          </div>

          {/* Switcher graphic container */}
          <div className="my-auto py-4 flex flex-col items-center text-center min-h-[160px]">
            {activeStep === 0 && (
              <div className="flex flex-col items-center gap-4 transition-all duration-300">
                <div className="p-5 rounded-2xl bg-orange-100/50 dark:bg-orange-950/20 text-orange-500 border border-orange-200/20 dark:border-orange-900/30 shadow-sm">
                  <UserCheck className="h-10 w-10 animate-bounce" />
                </div>
                <h4 className="font-extrabold text-zinc-900 dark:text-white text-xl">
                  Continuous Operations
                </h4>
                <p className="text-zinc-650 dark:text-zinc-400 max-w-xs leading-relaxed">
                  Zero drop-off migration ensuring that all workflow activities
                  stay online.
                </p>
              </div>
            )}
            {activeStep === 1 && (
              <div className="flex flex-col items-center gap-4 transition-all duration-300">
                <div className="p-5 rounded-2xl bg-indigo-100/50 dark:bg-indigo-950/20 text-indigo-500 border border-indigo-200/20 dark:border-indigo-900/30 shadow-sm">
                  <Workflow className="h-10 w-10 animate-pulse" />
                </div>
                <h4 className="font-extrabold text-zinc-900 dark:text-white text-lg">
                  Heavy Lifting Automation
                </h4>
                <p className="text-zinc-650 dark:text-zinc-400 max-w-xs leading-relaxed">
                  Intelligent workflow router processing files and tickets
                  instantly.
                </p>
              </div>
            )}
            {activeStep === 2 && (
              <div className="flex flex-col items-center gap-4 transition-all duration-300">
                <div className="p-5 rounded-2xl bg-emerald-100/50 dark:bg-emerald-950/20 text-emerald-500 border border-emerald-200/20 dark:border-emerald-900/30 shadow-sm">
                  <CheckCircle className="h-10 w-10" />
                </div>
                <h4 className="font-extrabold text-zinc-900 dark:text-white text-lg">
                  Total Ecosystem Control
                </h4>
                <p className="text-zinc-650 dark:text-zinc-400 max-w-xs leading-relaxed">
                  Complete codebase handover and self-service reality. You
                  control the stack.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
