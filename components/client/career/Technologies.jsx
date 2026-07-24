"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TECHNOLOGIES_LIST } from "./careerData";
import { Server, Cloud, CloudLightning, Globe2, Code2, Layers, Cpu, FileCode, Terminal, Box, Network, Workflow, Bot, GitMerge, CloudCog, Cpu as CpuIcon } from "lucide-react";

const ICON_MAP = {
  Server: Server,
  Cloud: Cloud,
  CloudLightning: CloudLightning,
  Globe2: Globe2,
  Code2: Code2,
  Layers: Layers,
  Cpu: Cpu,
  FileCode: FileCode,
  Terminal: Terminal,
  Box: Box,
  Network: Network,
  Workflow: Workflow,
  Bot: Bot,
  GitMerge: GitMerge,
  CloudCog: CloudCog,
};

const TECH_CATEGORIES = ["All Tech", "Enterprise Platform", "Cloud & DevOps", "Frontend & Mobile", "Backend & Data", "AI & Data"];

export default function Technologies() {
  const [selectedCategory, setSelectedCategory] = useState("All Tech");

  const filteredTech = selectedCategory === "All Tech"
    ? TECHNOLOGIES_LIST
    : TECHNOLOGIES_LIST.filter((t) => t.category === selectedCategory);

  return (
    <section className="py-24 bg-slate-950 text-white relative overflow-hidden">
      {/* Background Glow Overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-orange-500/20 border border-orange-500/30 rounded-full text-xs font-bold text-orange-400 uppercase tracking-widest"
          >
            <CpuIcon className="w-3.5 h-3.5" /> Modern Engineering Stack
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight"
          >
            Technologies We <span className="text-orange-500">Work With</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg leading-relaxed"
          >
            Master cutting-edge platforms and modern architectures. We partner with industry leaders to deliver cloud-native, AI-driven digital transformation.
          </motion.p>
        </div>

        {/* Tech Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {TECH_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 ${
                selectedCategory === cat
                  ? "bg-orange-500 text-white shadow-lg shadow-orange-500/30"
                  : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 lg:gap-6">
          {filteredTech.map((tech, idx) => {
            const IconComponent = ICON_MAP[tech.iconName] || Code2;

            return (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                whileHover={{ y: -6, scale: 1.03 }}
                className="bg-slate-900/80 backdrop-blur-md p-6 rounded-2xl border border-slate-800 hover:border-orange-500/50 hover:bg-slate-900 shadow-xl hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-300 flex flex-col items-center text-center group"
              >
                {/* Tech Icon Container */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${tech.color} text-white flex items-center justify-center shadow-lg mb-4 group-hover:rotate-6 transition-transform duration-300`}>
                  <IconComponent className="w-7 h-7" />
                </div>

                {/* Tech Title */}
                <h3 className="text-base font-extrabold text-white group-hover:text-orange-400 transition-colors">
                  {tech.name}
                </h3>

                {/* Tech Level Badge */}
                <span className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wider">
                  {tech.level}
                </span>

                {/* Category tag */}
                <span className="mt-3 text-[9px] font-semibold text-slate-500 bg-slate-950 px-2 py-0.5 rounded-full border border-slate-800">
                  {tech.category}
                </span>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
