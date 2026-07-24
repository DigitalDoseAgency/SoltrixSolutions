"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CULTURE_VALUES, CULTURE_STATS } from "./careerData";
import { Sparkles, Share2, Heart, BookOpen, ShieldCheck, GraduationCap, CheckCircle2 } from "lucide-react";

const ICON_MAP = {
  Sparkles: Sparkles,
  Share2: Share2,
  Heart: Heart,
  BookOpen: BookOpen,
  ShieldCheck: ShieldCheck,
  GraduationCap: GraduationCap,
};

export default function CompanyCulture() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Soft Ambient Background Glow */}
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-orange-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Culture Content & Bullets */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-8"
          >
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-orange-50 border border-orange-200/60 rounded-full text-xs font-bold text-orange-600 uppercase tracking-widest">
                Our Ethos
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Our Culture & <span className="text-orange-500">Core Values</span>
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                At Soltrix, culture isn&apos;t a poster on the wall&mdash;it&apos;s how we code, collaborate, solve problems, and celebrate wins together. We foster an environment where autonomy meets accountability and bold ideas turn into enterprise realities.
              </p>
            </div>

            {/* 6 Culture Pillar Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CULTURE_VALUES.map((val, idx) => {
                const IconComponent = ICON_MAP[val.iconName] || CheckCircle2;

                return (
                  <motion.div
                    key={val.title}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.07 }}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-orange-500/30 hover:bg-orange-50/20 transition-all duration-300 group flex items-start gap-3.5"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white text-orange-600 border border-slate-200/80 flex items-center justify-center shrink-0 shadow-sm group-hover:bg-orange-500 group-hover:text-white group-hover:border-orange-500 transition-colors">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 group-hover:text-orange-600 transition-colors mb-1">
                        {val.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Office Photo & Floating Statistics */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] group">
              <Image
                src="/career/companyculture1.jpg"
                alt="Soltrix Corporate Culture and Office Collaboration"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/10 to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-xs font-bold uppercase tracking-widest text-orange-400 bg-slate-900/80 px-3 py-1 rounded-full backdrop-blur-md">
                  Life Inside Soltrix
                </span>
                <p className="mt-2 text-sm sm:text-base font-semibold text-slate-100">
                  State-of-the-art innovation centers built for creative problem solving.
                </p>
              </div>
            </div>

            {/* Floating Statistics Grid overlay */}
            <div className="grid grid-cols-2 gap-4 mt-6 sm:-mt-12 relative z-20 sm:px-6">
              {CULTURE_STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="bg-white/90 backdrop-blur-md p-5 rounded-2xl border border-slate-200/80 shadow-xl shadow-slate-900/5 hover:border-orange-500/40 hover:-translate-y-1 transition-all"
                >
                  <div className="text-3xl font-extrabold text-orange-500 tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-sm font-bold text-slate-900 mt-1">
                    {stat.label}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {stat.description}
                  </div>
                </motion.div>
              ))}
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
