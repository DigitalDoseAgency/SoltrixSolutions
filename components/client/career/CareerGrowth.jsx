"use client";

import { motion } from "framer-motion";
import { CAREER_GROWTH_PILLARS, CAREER_PROGRESSION_STEPS } from "./careerData";
import { ShieldCheck, Target, Users, Presentation, Lightbulb, GitBranch, ArrowRight, CheckCircle2 } from "lucide-react";

const ICON_MAP = {
  ShieldCheck: ShieldCheck,
  Target: Target,
  Users: Users,
  Presentation: Presentation,
  Lightbulb: Lightbulb,
  GitBranch: GitBranch,
};

export default function CareerGrowth() {
  return (
    <section className="py-24 bg-slate-50/70 relative overflow-hidden">
      {/* Background Dot Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#d1d5db_1px,transparent_1px)] [background-size:20px_20px] opacity-40 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-orange-50 border border-orange-200/60 rounded-full text-xs font-bold text-orange-600 uppercase tracking-widest"
          >
            Continuous Advancement
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight"
          >
            Learning & <span className="text-orange-500">Career Growth</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-base sm:text-lg leading-relaxed"
          >
            Your career trajectory is fully in your hands with transparent progression frameworks, unlimited sponsored learning, and executive mentorship.
          </motion.p>
        </div>

        {/* Split Layout: Left Pillars, Right Progression Roadmap */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Grid: Growth Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {CAREER_GROWTH_PILLARS.map((pillar, idx) => {
              const IconComponent = ICON_MAP[pillar.iconName] || ShieldCheck;

              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-lg shadow-slate-200/50 hover:border-orange-500/40 hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center mb-4 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-orange-600 transition-colors mb-2">
                    {pillar.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Right Visual: Step-by-Step Career Progression Pathway */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-8 rounded-3xl shadow-2xl border border-slate-800 relative overflow-hidden"
          >
            {/* Ambient Background Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-700/60">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-orange-400">Progression Framework</span>
                <h3 className="text-xl font-extrabold text-white mt-1">Career Roadmap</h3>
              </div>
              <div className="w-10 h-10 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center font-bold">
                📈
              </div>
            </div>

            {/* Progression Timeline List */}
            <div className="space-y-6 relative before:absolute before:left-5 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-700">
              {CAREER_PROGRESSION_STEPS.map((step, index) => (
                <motion.div
                  key={step.stage}
                  initial={{ opacity: 0, x: 15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="relative flex items-start gap-4 pl-1 group"
                >
                  <div className="w-10 h-10 rounded-full bg-slate-800 text-orange-400 border-2 border-orange-500/50 flex items-center justify-center font-bold text-xs shrink-0 z-10 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                    {index + 1}
                  </div>

                  <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700/60 w-full group-hover:border-orange-500/40 transition-colors">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-extrabold text-orange-400 uppercase tracking-wider">{step.stage}</span>
                      <span className="text-slate-400 bg-slate-900 px-2 py-0.5 rounded-full text-[10px] font-medium">{step.timeframe}</span>
                    </div>
                    <h4 className="text-sm font-bold text-white mb-1">{step.role}</h4>
                    <p className="text-xs text-slate-300">{step.focus}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-slate-700/60 flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                <CheckCircle2 className="w-4 h-4" /> Bi-Annual Compensation Reviews
              </span>
              <span className="text-slate-400 font-medium">Clear KPIs & Goals</span>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
