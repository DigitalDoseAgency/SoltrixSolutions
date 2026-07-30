import React from "react";
import Image from "next/image";
import {
  Users,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Cpu,
  Monitor,
} from "lucide-react";

export const SolutionRowGraphic = ({
  type,
  index,
  titleGradients,
  svgGradients,
  image,
}) => {
  if (image) {
    return (
      <div className="w-full max-w-[440px] aspect-[16/10] bg-white/70 dark:bg-zinc-900/50 border border-zinc-200/60 dark:border-zinc-850 shadow-lg rounded-2xl relative overflow-hidden">
        <Image
          src={image}
          alt="Solution graphic"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover rounded-2xl"
        />
      </div>
    );
  }
  if (index === 0) {
    // Overview Illustration: Analytics Dashboard
    return (
      <div className="w-full max-w-[440px] aspect-[16/10] bg-white/70 dark:bg-zinc-900/50 border border-zinc-200/60 dark:border-zinc-850 shadow-lg rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 bg-[radial-gradient(#80808008_1px,transparent_1px)] bg-[size:12px_12px]" />
        <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800/80 pb-3 z-10">
          <div className="flex items-center gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <span className=" font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">
              Live Diagnostics
            </span>
          </div>
          <div className="h-4 w-12 rounded bg-zinc-100 dark:bg-zinc-800" />
        </div>
        <div className="flex items-center gap-6 py-4 z-10">
          <div className="relative h-20 w-20 flex items-center justify-center shrink-0">
            {/* SVG Ring */}
            <svg className="w-full h-full transform -rotate-90">
              <defs>
                <linearGradient
                  id={`ringGrad-${index}`}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor={svgGradients.stop1} />
                  <stop offset="100%" stopColor={svgGradients.stop2} />
                </linearGradient>
              </defs>
              <circle
                cx="40"
                cy="40"
                r="34"
                className="stroke-zinc-100 dark:stroke-zinc-800"
                strokeWidth="6"
                fill="transparent"
              />
              <circle
                cx="40"
                cy="40"
                r="34"
                stroke={`url(#ringGrad-${index})`}
                strokeWidth="6"
                fill="transparent"
                strokeDasharray="213"
                strokeDashoffset="50"
              />
            </svg>
            <span className="absolute  font-extrabold text-zinc-800 dark:text-white">
              82%
            </span>
          </div>
          <div className="flex flex-col gap-2 w-full">
            <div className="h-3 w-3/4 rounded bg-zinc-150 dark:bg-zinc-800" />
            <div className="h-3 w-1/2 rounded bg-zinc-150 dark:bg-zinc-800" />
            <div className="h-2.5 w-5/6 rounded bg-zinc-100 dark:bg-zinc-800/60" />
          </div>
        </div>
        <div className="h-10 bg-zinc-50 dark:bg-zinc-955 rounded-xl px-3 flex items-center justify-between border border-zinc-100 dark:border-zinc-850/60 z-10">
          <div className="h-2.5 w-16 rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-2 w-8 rounded bg-orange-500/20" />
        </div>
      </div>
    );
  }

  if (index === 1) {
    // Feature 1: Process workflow mapper
    return (
      <div className="w-full max-w-[440px] aspect-[16/10] bg-white/70 dark:bg-zinc-900/50 border border-zinc-200/60 dark:border-zinc-850 shadow-lg rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 bg-[radial-gradient(#80808008_1px,transparent_1px)] bg-[size:12px_12px]" />
        <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800/80 pb-3 z-10">
          <div className="flex items-center gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-orange-500" />
            <span className=" font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">
              Workflow Engine
            </span>
          </div>
        </div>

        {/* Node connections */}
        <div className="flex items-center justify-between py-6 px-4 z-10 relative">
          <div className="h-10 w-10 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center border border-zinc-200 dark:border-zinc-700 shadow-sm">
            <Users className="h-5 w-5 text-zinc-650 dark:text-zinc-300" />
          </div>

          {/* Connector SVG */}
          <div className="absolute inset-x-12 top-1/2 -translate-y-1/2 h-4 z-0">
            <svg
              className="w-full h-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <line
                x1="0"
                y1="8"
                x2="100%"
                y2="8"
                stroke={svgGradients.stop1}
                strokeWidth="2"
                strokeDasharray="4 4"
              />
            </svg>
          </div>

          <div className="h-12 w-12 rounded-xl bg-orange-500 flex items-center justify-center border border-orange-400 shadow-[0_0_15px_rgba(249,115,22,0.3)] z-10">
            <Sparkles className="h-6 w-6 text-white" />
          </div>

          <div className="h-10 w-10 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center border border-zinc-200 dark:border-zinc-700 shadow-sm z-10">
            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
          </div>
        </div>

        <div className="h-10 bg-zinc-50 dark:bg-zinc-955 rounded-xl px-3 flex items-center gap-2 border border-zinc-100 dark:border-zinc-850/60 z-10">
          <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <div className="h-2.5 w-3/4 rounded bg-zinc-200 dark:bg-zinc-800" />
        </div>
      </div>
    );
  }

  if (index === 2) {
    // Feature 2: Database / Secure CMDB
    return (
      <div className="w-full max-w-[440px] aspect-[16/10] bg-white/70 dark:bg-zinc-900/50 border border-zinc-200/60 dark:border-zinc-850 shadow-lg rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 bg-[radial-gradient(#80808008_1px,transparent_1px)] bg-[size:12px_12px]" />
        <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800/80 pb-3 z-10">
          <div className="flex items-center gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-indigo-500" />
            <span className=" font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">
              Configuration Matrix
            </span>
          </div>
        </div>

        {/* Database table block */}
        <div className="flex gap-4 py-4 z-10">
          <div className="w-1/2 rounded-xl bg-zinc-50 dark:bg-zinc-955 border border-zinc-150 p-[12px] rounded-lg">
            <div className="h-2.5 w-3/4 rounded bg-indigo-500/20" />
            <div className="h-2 w-full rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-2 w-5/6 rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-2 w-2/3 rounded bg-zinc-200 dark:bg-zinc-800" />
          </div>
          <div className="w-1/2 rounded-xl bg-zinc-50 dark:bg-zinc-955 border border-zinc-850 p-[12px] rounded-lg relative">
            <div className="h-2.5 w-3/4 rounded bg-orange-500/20" />
            <div className="h-2 w-full rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-2 w-5/6 rounded bg-zinc-200 dark:bg-zinc-800" />

            {/* Connected mapping line */}
            <div className="absolute -left-6 top-1/2 w-8 h-px border-t border-dashed border-zinc-400 dark:border-zinc-700" />
          </div>
        </div>

        <div className="h-10 bg-zinc-50 dark:bg-zinc-955 rounded-xl px-3 flex items-center justify-between border border-zinc-100 dark:border-zinc-850/60 z-10">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            <div className="h-2.5 w-24 rounded bg-zinc-200 dark:bg-zinc-800" />
          </div>
          <div className="h-4 w-12 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[8px] font-black uppercase tracking-wider flex items-center justify-center">
            Verified
          </div>
        </div>
      </div>
    );
  }

  // Feature 3: Service Portal / Catalog Mock Grid
  return (
    <div className="w-full max-w-[440px] aspect-[16/10] bg-white/70 dark:bg-zinc-900/50 border border-zinc-200/60 dark:border-zinc-850 shadow-lg rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between">
      <div className="absolute inset-0 bg-[radial-gradient(#80808008_1px,transparent_1px)] bg-[size:12px_12px]" />
      <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800/80 pb-3 z-10">
        <div className="flex items-center gap-2">
          <div className="h-2.5 w-2.5 rounded-full bg-purple-500" />
          <span className=" font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">
            Self-Service Portal
          </span>
        </div>
      </div>

      {/* Catalog items mockup */}
      <div className="grid grid-cols-2 gap-3 py-3 z-10">
        <div className="rounded-lg bg-zinc-50 dark:bg-zinc-955 p-2 border border-zinc-100 dark:border-zinc-800 flex items-center gap-2">
          <div className="h-7 w-7 rounded bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center shrink-0">
            <Cpu className="h-4 w-4 text-zinc-500" />
          </div>
          <div className="space-y-1 w-full">
            <div className="h-2 w-3/4 rounded bg-zinc-300 dark:bg-zinc-700" />
            <div className="h-1.5 w-1/2 rounded bg-zinc-200 dark:bg-zinc-800" />
          </div>
        </div>
        <div className="rounded-lg bg-zinc-50 dark:bg-zinc-955 p-2 border border-zinc-100 dark:border-zinc-800 flex items-center gap-2">
          <div className="h-7 w-7 rounded bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center shrink-0">
            <Monitor className="h-4 w-4 text-zinc-550" />
          </div>
          <div className="space-y-1 w-full">
            <div className="h-2 w-3/4 rounded bg-zinc-300 dark:bg-zinc-700" />
          </div>
        </div>
      </div>

      <div className="h-10 bg-zinc-50 dark:bg-zinc-955 rounded-xl px-3 flex items-center justify-between border border-zinc-100 dark:border-zinc-850/60 z-10">
        <div className="h-2.5 w-24 rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-6 w-16 rounded-lg bg-orange-500 text-white font-bold text-[9px] uppercase tracking-wider flex items-center justify-center shadow-sm">
          Order
        </div>
      </div>
    </div>
  );
};
