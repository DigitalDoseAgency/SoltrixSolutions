"use client";

import { motion } from "framer-motion";
import { WHY_JOIN_CARDS } from "./careerData";
import { TrendingUp, Laptop, Globe, Zap, Award, Trophy, HeartPulse, Users, ArrowUpRight } from "lucide-react";

const ICON_MAP = {
  TrendingUp: TrendingUp,
  Laptop: Laptop,
  Globe: Globe,
  Zap: Zap,
  Award: Award,
  Trophy: Trophy,
  HeartPulse: HeartPulse,
  Users: Users,
};

export default function WhyJoin() {
  return (
    <section id="why-join" className="py-24 bg-slate-50/50 relative overflow-hidden">
      {/* Subtle Grid Background Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-orange-50 border border-orange-200/60 rounded-full text-xs font-bold text-orange-600 uppercase tracking-widest"
          >
            Empowering Talent
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight"
          >
            Why Join <span className="text-orange-500">Soltrix?</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-600 text-base sm:text-lg leading-relaxed"
          >
            We combine the agility of an innovation hub with the scale and security of a global enterprise consultancy. Build extraordinary technology with people who inspire you.
          </motion.p>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {WHY_JOIN_CARDS.map((card, idx) => {
            const IconComponent = ICON_MAP[card.iconName] || Zap;

            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -8 }}
                className="group relative bg-white/80 backdrop-blur-md rounded-3xl p-8 border border-slate-200/80 shadow-xl shadow-slate-200/40 hover:border-orange-500/40 hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Background Hover Accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-bl-full pointer-events-none group-hover:bg-orange-500/10 transition-colors" />

                <div>
                  {/* Top Bar: Icon + Highlight Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-lg group-hover:bg-orange-500 group-hover:scale-110 transition-all duration-300">
                      <IconComponent className="w-7 h-7" />
                    </div>

                    <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 bg-slate-100 text-slate-700 rounded-full border border-slate-200 group-hover:bg-orange-50 group-hover:text-orange-600 group-hover:border-orange-200 transition-colors">
                      {card.highlight}
                    </span>
                  </div>

                  {/* Card Title */}
                  <h3 className="text-xl font-extrabold text-slate-900 mb-3 group-hover:text-orange-600 transition-colors">
                    {card.title}
                  </h3>

                  {/* Card Description */}
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {card.description}
                  </p>
                </div>

                {/* Footer Arrow Link Indicator */}
                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center text-xs font-bold text-slate-400 group-hover:text-orange-500 transition-colors">
                  <span>Learn more</span>
                  <ArrowUpRight className="w-4 h-4 ml-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
