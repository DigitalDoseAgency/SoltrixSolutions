"use client";

import { motion } from "framer-motion";
import { HIRING_PROCESS_STEPS } from "./careerData";
import { FileText, Search, MessageSquare, Code, Cpu, UserCheck, Award, Rocket } from "lucide-react";

const ICON_MAP = {
  FileText: FileText,
  Search: Search,
  MessageSquare: MessageSquare,
  Code: Code,
  Cpu: Cpu,
  UserCheck: UserCheck,
  Award: Award,
  Rocket: Rocket,
};

export default function HiringProcess() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background Subtle Accent */}
      <div className="absolute top-1/2 -left-32 w-80 h-80 bg-orange-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-orange-50 border border-orange-200/60 rounded-full text-xs font-bold text-orange-600 uppercase tracking-widest"
          >
            Transparent Evaluation
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight"
          >
            Our Simple <span className="text-orange-500">Hiring Process</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-base sm:text-lg leading-relaxed"
          >
            We respect your time. Our streamlined 8-step journey is designed to be transparent, collaborative, and completed within 10–14 business days.
          </motion.p>
        </div>

        {/* Timeline Desktop Grid / Mobile Stack */}
        <div className="relative">
          
          {/* Connector Line for Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-slate-100 -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {HIRING_PROCESS_STEPS.map((step, idx) => {
              const IconComponent = ICON_MAP[step.iconName] || FileText;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={{ y: -6 }}
                  className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xl shadow-slate-200/40 hover:border-orange-500/40 hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-300 flex flex-col justify-between group relative"
                >
                  {/* Top Step Number & Icon */}
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-3xl font-black text-slate-200 group-hover:text-orange-500 transition-colors">
                        {step.number}
                      </span>
                      <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-600 border border-orange-200/60 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300 shadow-md shadow-orange-500/10">
                        <IconComponent className="w-6 h-6" />
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-orange-600 transition-colors mb-2">
                      {step.title}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Step status footer */}
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-400">
                    <span>Stage {step.number} of 08</span>
                    <span className="text-orange-500 font-bold opacity-0 group-hover:opacity-100 transition-opacity">Fast Feedback →</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
