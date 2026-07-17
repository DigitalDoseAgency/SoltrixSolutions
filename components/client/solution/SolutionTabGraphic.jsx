"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Sparkles, CheckCircle2, Cpu, Monitor } from "lucide-react";

export const SolutionTabGraphic = ({ index, category, titleGradients, svgGradients }) => {
  // index points to activeTab: 0, 1, 2, 3
  return (
    <div className="relative w-full aspect-[4/3] rounded-2xl border border-zinc-800 bg-zinc-955/90 shadow-2xl overflow-hidden flex flex-col select-none">
      {/* Mock Browser Header */}
      <div className="h-10 border-b border-zinc-850/80 bg-zinc-950 px-4 flex items-center justify-between shrink-0">
        <div className="flex gap-1.5">
          <div className="h-3 w-3 rounded-full bg-rose-500/60" />
          <div className="h-3 w-3 rounded-full bg-amber-500/60" />
          <div className="h-3 w-3 rounded-full bg-emerald-500/60" />
        </div>
        <div className="text-[10px] text-zinc-500 font-mono tracking-wider">soltrix-diagnostic-suite.io</div>
        <div className="w-12" />
      </div>

      {/* Screen Canvas */}
      <div className="relative w-full h-[calc(100%-40px)] bg-zinc-950/40 p-5 flex flex-col justify-between overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff02_1px,transparent_1px)] bg-[size:16px_16px]" />

        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full flex flex-col justify-between relative z-10"
          >
            {category === "customer-workflows" ? (
              <>
                {index === 0 && (
                  <div className="w-full h-full flex flex-col justify-between gap-4">
                    <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[9px] uppercase tracking-widest font-black text-zinc-400">Customer Support Desk</span>
                      </div>
                      <div className="h-4 w-16 bg-emerald-500/10 text-emerald-400 text-[8px] font-bold rounded flex items-center justify-center border border-emerald-500/20">Omnichannel</div>
                    </div>
                    <div className="grid grid-cols-12 gap-3 grow py-2 items-center">
                      <div className="col-span-5 rounded-xl border border-zinc-900 p-3 bg-zinc-900/25 flex flex-col gap-2">
                        <div className="h-2.5 w-12 rounded bg-zinc-800" />
                        <div className="space-y-1.5">
                          <div className="h-1.5 w-full rounded bg-zinc-850" />
                          <div className="h-1.5 w-5/6 rounded bg-zinc-850" />
                          <div className="h-1.5 w-4/5 rounded bg-zinc-850" />
                        </div>
                      </div>
                      <div className="col-span-7 rounded-xl border border-zinc-900 p-3 bg-zinc-900/20 space-y-2 relative overflow-hidden">
                        <div className="h-2.5 w-20 rounded bg-zinc-800" />
                        <div className="h-1.5 w-full rounded bg-zinc-850" />
                        <div className="h-6 w-full rounded bg-zinc-950/60 border border-zinc-900 flex items-center px-2.5 text-[8px] text-zinc-400 font-mono">
                          AI: Suggesting solution KB-9022
                        </div>
                      </div>
                    </div>
                    <div className="h-10 bg-zinc-900/35 border border-zinc-900 rounded-xl px-3 flex items-center justify-between shrink-0">
                      <div className="h-2 w-32 rounded bg-zinc-800" />
                      <div className="h-4 w-16 bg-emerald-500/10 text-emerald-400 text-[8px] font-bold rounded flex items-center justify-center border border-emerald-500/20">FCR Synced</div>
                    </div>
                  </div>
                )}
                {index === 1 && (
                  <div className="w-full h-full flex flex-col justify-between gap-4">
                    <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
                        <span className="text-[9px] uppercase tracking-widest font-black text-zinc-400">Dispatch Map Grid</span>
                      </div>
                      <div className="h-3.5 w-14 bg-zinc-900 rounded" />
                    </div>
                    <div className="grow relative flex items-center justify-center py-2">
                      <div className="h-8 w-8 rounded-full bg-orange-500/20 border border-orange-500/30 flex items-center justify-center shadow-lg relative">
                        <div className="h-2 w-2 rounded-full bg-orange-500 animate-ping absolute" />
                        <div className="h-2.5 w-2.5 rounded-full bg-orange-500 z-10" />
                      </div>
                      <div className="absolute top-2 right-4 rounded-lg bg-zinc-900 border border-zinc-800 p-2 text-[7px] text-zinc-400 font-bold space-y-1 z-10">
                        <div>Asset: Turbine-X</div>
                        <div className="text-emerald-400">Health: Proactive OK</div>
                      </div>
                      <svg className="absolute inset-0 w-full h-full p-4" viewBox="0 0 300 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10 80 Q 75 10, 150 80 T 290 80" stroke="#ffffff05" strokeWidth="2" strokeDasharray="4 4" />
                        <path d="M50 20 L 250 130" stroke="#ffffff05" strokeWidth="1" />
                      </svg>
                    </div>
                    <div className="h-10 bg-zinc-900/35 border border-zinc-900 rounded-xl px-3 flex items-center justify-between shrink-0">
                      <div className="h-2.5 w-24 rounded bg-zinc-800" />
                      <div className="h-4 w-16 bg-orange-500/10 text-orange-400 text-[8px] font-bold rounded flex items-center justify-center border border-orange-500/20">ETA: 18 mins</div>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <>
                {index === 0 && (
                  <div className="w-full h-full flex flex-col justify-between gap-4">
                    <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[9px] uppercase tracking-widest font-black text-zinc-400">Active AI Model Governance</span>
                      </div>
                      <div className="h-3.5 w-16 bg-zinc-900 rounded" />
                    </div>
                    <div className="grid grid-cols-3 gap-3 w-full grow items-center py-2">
                      <div className="rounded-xl border border-zinc-900 p-3 bg-zinc-900/20 space-y-1.5">
                        <div className="h-2 w-12 rounded bg-zinc-800" />
                        <div className="h-3.5 w-8 rounded bg-orange-500/20" />
                        <div className="h-1.5 w-full rounded bg-zinc-850" />
                      </div>
                      <div className="rounded-xl border border-zinc-900 p-3 bg-zinc-900/20 space-y-1.5 relative overflow-hidden">
                        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-orange-500 to-indigo-500" />
                        <div className="h-2 w-16 rounded bg-zinc-800" />
                        <div className="h-3.5 w-10 rounded bg-indigo-500/20" />
                        <div className="h-1.5 w-5/6 rounded bg-zinc-850" />
                      </div>
                      <div className="rounded-xl border border-zinc-900 p-3 bg-zinc-900/20 space-y-1.5">
                        <div className="h-2 w-10 rounded bg-zinc-800" />
                        <div className="h-3.5 w-6 rounded bg-emerald-500/20" />
                        <div className="h-1.5 w-3/4 rounded bg-zinc-850" />
                      </div>
                    </div>
                    <div className="h-10 bg-zinc-900/35 border border-zinc-900 rounded-xl px-3 flex items-center justify-between shrink-0">
                      <div className="h-2 w-20 rounded bg-zinc-800" />
                      <div className="h-4 w-12 bg-emerald-500/10 text-emerald-400 text-[8px] font-bold rounded flex items-center justify-center border border-emerald-500/20">Compliant</div>
                    </div>
                  </div>
                )}

                {index === 1 && (
                  // IT Service Management ticket list
                  <div className="w-full h-full flex flex-col justify-between gap-4">
                    <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
                        <span className="text-[9px] uppercase tracking-widest font-black text-zinc-400">Active Incidents Triage</span>
                      </div>
                    </div>
                    <div className="space-y-2 grow py-1">
                      <div className="h-10 bg-zinc-900/30 border border-zinc-900 rounded-xl px-3 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="h-4 w-4 bg-orange-500/20 border border-orange-500/30 text-orange-400 text-[8px] font-bold rounded flex items-center justify-center">P1</div>
                          <div className="h-2.5 w-36 rounded bg-zinc-800" />
                        </div>
                        <div className="h-3.5 w-12 rounded bg-zinc-800" />
                      </div>
                      <div className="h-10 bg-zinc-900/30 border border-zinc-900 rounded-xl px-3 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="h-4 w-4 bg-amber-500/20 border border-amber-500/30 text-amber-400 text-[8px] font-bold rounded flex items-center justify-center">P2</div>
                          <div className="h-2.5 w-24 rounded bg-zinc-800" />
                        </div>
                        <div className="h-3.5 w-10 rounded bg-zinc-800" />
                      </div>
                      <div className="h-10 bg-zinc-900/30 border border-zinc-900 rounded-xl px-3 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="h-4 w-4 bg-zinc-850 text-zinc-400 text-[8px] font-bold rounded flex items-center justify-center">P3</div>
                          <div className="h-2.5 w-28 rounded bg-zinc-800" />
                        </div>
                        <div className="h-3.5 w-12 rounded bg-zinc-800" />
                      </div>
                    </div>
                    <div className="h-6 w-24 bg-orange-500/10 text-orange-400 text-[8px] font-bold uppercase tracking-wider rounded-lg flex items-center justify-center border border-orange-500/20 shrink-0">Automating log</div>
                  </div>
                )}

                {index === 2 && (
                  // Digital End-User Experience telemetry
                  <div className="w-full h-full flex flex-col justify-between gap-4">
                    <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-purple-500 animate-pulse" />
                        <span className="text-[9px] uppercase tracking-widest font-black text-zinc-400">End-User Device Telemetry</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 grow py-2 items-center">
                      <div className="rounded-xl border border-zinc-900 p-3 bg-zinc-900/25 flex flex-col gap-2">
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] text-zinc-500 font-bold">Workspace CPU</span>
                          <span className="text-[10px] text-emerald-400 font-extrabold">24%</span>
                        </div>
                        <div className="h-2 w-full bg-zinc-900 rounded overflow-hidden">
                          <div className="h-full w-1/4 bg-emerald-500" />
                        </div>
                      </div>
                      <div className="rounded-xl border border-zinc-900 p-3 bg-zinc-900/25 flex flex-col gap-2">
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] text-zinc-555 font-bold">App Latency</span>
                          <span className="text-[10px] text-orange-400 font-extrabold">12ms</span>
                        </div>
                        <div className="h-2 w-full bg-zinc-900 rounded overflow-hidden">
                          <div className="h-full w-1/3 bg-orange-500" />
                        </div>
                      </div>
                    </div>
                    <div className="h-10 bg-zinc-900/35 border border-zinc-900 rounded-xl px-3 flex items-center justify-between shrink-0">
                      <div className="h-2 w-32 rounded bg-zinc-800" />
                      <div className="h-4 w-16 bg-purple-500/10 text-purple-400 text-[8px] font-bold rounded flex items-center justify-center border border-purple-500/20">Self-Healed</div>
                    </div>
                  </div>
                )}

                {index === 3 && (
                  // IT Operations Management service map
                  <div className="w-full h-full flex flex-col justify-between gap-4">
                    <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
                        <span className="text-[9px] uppercase tracking-widest font-black text-zinc-400">Estate Topology Map</span>
                      </div>
                    </div>
                    {/* Node graphic representation */}
                    <div className="grow relative flex items-center justify-center py-2">
                      {/* Central Node */}
                      <div className="h-10 w-10 rounded-full bg-orange-500 border border-orange-400 flex items-center justify-center shadow-[0_0_15px_rgba(249,115,22,0.35)] z-10">
                        <Cpu className="h-5 w-5 text-white" />
                      </div>
                      
                      {/* Surrounding Nodes */}
                      <div className="absolute top-2 left-6 h-8 w-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center z-10">
                        <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      </div>
                      <div className="absolute bottom-2 left-10 h-8 w-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center z-10">
                        <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      </div>
                      <div className="absolute top-4 right-10 h-8 w-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center z-10">
                        <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      </div>
                      
                      {/* Topology vector mapping lines */}
                      <svg className="absolute inset-0 w-full h-full p-4" viewBox="0 0 300 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <line x1="50" y1="30" x2="150" y2="75" stroke="#ffffff10" strokeWidth="2" strokeDasharray="3 3" />
                        <line x1="60" y1="120" x2="150" y2="75" stroke="#ffffff10" strokeWidth="2" strokeDasharray="3 3" />
                        <line x1="240" y1="40" x2="150" y2="75" stroke="#ffffff10" strokeWidth="2" strokeDasharray="3 3" />
                      </svg>
                    </div>
                    <div className="h-10 bg-zinc-900/35 border border-zinc-900 rounded-xl px-3 flex items-center justify-between shrink-0">
                      <div className="h-2.5 w-24 rounded bg-zinc-800" />
                      <div className="h-4 w-12 bg-blue-500/10 text-blue-400 text-[8px] font-bold rounded flex items-center justify-center border border-blue-500/20">Synced</div>
                    </div>
                  </div>
                )}
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
