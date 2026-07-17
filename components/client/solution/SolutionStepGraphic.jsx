"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Rocket, Activity } from "lucide-react";

export const SolutionStepGraphic = ({ index, category }) => {
  // index points to activeStep: 0, 1, 2, 3, 4, 5
  return (
    <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-3xl border border-zinc-800 bg-zinc-955/80 shadow-2xl overflow-hidden flex flex-col items-center justify-center p-6 select-none">
      {/* Background radial gradient glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 pointer-events-none" />
      <div className="absolute -top-12 -left-12 w-48 h-48 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="w-full h-full flex items-center justify-center relative z-10"
        >
          {index === 0 && (
            <div className="relative flex items-center justify-center w-full h-full">
              <div className="h-24 w-24 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center relative animate-pulse">
                <Search className="h-10 w-10 text-emerald-400" />
                <div className="absolute -top-2 -right-2 h-7 w-7 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center text-[9px] text-zinc-400 font-bold">100%</div>
              </div>
            </div>
          )}
          {index === 1 && (
            <div className="relative flex flex-col items-center justify-center w-full h-full gap-4">
              <div className="flex gap-4 items-center">
                <div className="h-14 w-14 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-lg">
                  <div className="h-2 w-2 rounded-full bg-orange-500 animate-ping" />
                </div>
                <div className="h-1 w-12 bg-gradient-to-r from-orange-500 to-indigo-500" />
                <div className="h-16 w-16 rounded-2xl bg-zinc-900 border border-zinc-750 flex flex-col items-center justify-center shadow-xl p-2 relative overflow-hidden">
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-orange-500 to-indigo-500" />
                  <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider">Flow</span>
                  <div className="h-1.5 w-10 bg-indigo-500/20 rounded mt-1.5" />
                </div>
              </div>
            </div>
          )}
          {index === 2 && (
            <div className="relative flex items-center justify-center w-full h-full">
              <div className="grid grid-cols-3 gap-4 relative z-10 w-4/5">
                <div className="rounded-xl border border-zinc-850 p-2.5 bg-zinc-900/50 flex flex-col items-center justify-center gap-1 shadow-md">
                  <div className="h-2 w-10 rounded bg-zinc-800" />
                  <div className="h-1 w-12 rounded bg-zinc-850" />
                </div>
                <div className="rounded-xl border border-emerald-500/30 p-2.5 bg-emerald-500/5 flex flex-col items-center justify-center gap-1 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                  <div className="h-2 w-10 rounded bg-emerald-500/20" />
                  <div className="h-1 w-12 rounded bg-emerald-500/10" />
                </div>
                <div className="rounded-xl border border-zinc-850 p-2.5 bg-zinc-900/50 flex flex-col items-center justify-center gap-1 shadow-md">
                  <div className="h-2 w-10 rounded bg-zinc-800" />
                  <div className="h-1 w-12 rounded bg-zinc-850" />
                </div>
              </div>
            </div>
          )}
          {index === 3 && (
            <div className="relative flex flex-col items-center justify-center w-full h-full gap-4">
              <div className="w-4/5 rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 font-mono text-[8px] sm:text-[9px] text-zinc-400 space-y-2 shadow-lg">
                <div className="flex items-center gap-2 border-b border-zinc-855 pb-2 mb-1">
                  <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-zinc-555 uppercase tracking-widest text-[8px]">Automation Trigger</span>
                </div>
                <div><span className="text-emerald-400">if</span> (ticket.isBottleneck) &#123;</div>
                <div className="pl-4">await <span className="text-indigo-400">ServiceNow.routeToAgent</span>(ticket.agentAI);</div>
                <div>&#125;</div>
              </div>
            </div>
          )}
          {index === 4 && (
            <div className="relative flex items-center justify-center w-full h-full">
              <div className="h-20 w-20 rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.2)] animate-bounce">
                <Rocket className="h-8 w-8 text-indigo-400" />
              </div>
              <div className="absolute top-8 right-12 h-6 w-16 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center px-2 text-[7px] text-emerald-400 font-bold uppercase tracking-wider">Deploy OK</div>
            </div>
          )}
          {index === 5 && (
            <div className="relative flex flex-col items-center justify-center w-full h-full gap-2">
              <div className="h-10 w-20 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-xs font-bold text-white shadow-md relative">
                <Activity className="h-4 w-4 text-indigo-500 mr-1 animate-pulse" />
                <span>99.9%</span>
              </div>
              <span className="text-[7px] uppercase tracking-widest font-black text-zinc-550 mt-1">Platform Performance</span>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
