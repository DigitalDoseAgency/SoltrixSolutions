"use client";

import { motion } from "framer-motion";
import { BENEFITS_LIST } from "./careerData";
import { Shield, Calendar, Home, Clock, BookMarked, CheckCircle2, DollarSign, Star, Smile, Monitor, Activity, Compass } from "lucide-react";

const ICON_MAP = {
  Shield: Shield,
  Calendar: Calendar,
  Home: Home,
  Clock: Clock,
  BookMarked: BookMarked,
  CheckCircle2: CheckCircle2,
  DollarSign: DollarSign,
  Star: Star,
  Smile: Smile,
  Monitor: Monitor,
  Activity: Activity,
  Compass: Compass,
};

export default function EmployeeBenefits() {
  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Ambient Gradient Mesh Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-orange-600/20 via-slate-900 to-slate-950 pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-orange-500/20 border border-orange-500/30 rounded-full text-xs font-bold text-orange-400 uppercase tracking-widest"
          >
            Comprehensive Rewards
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight"
          >
            Perks & <span className="text-orange-500">Employee Benefits</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg leading-relaxed"
          >
            We take care of our team members so they can do their best work. Here is a snapshot of our global benefit ecosystem designed for your health, wealth, and work-life balance.
          </motion.p>
        </div>

        {/* 12 Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {BENEFITS_LIST.map((benefit, idx) => {
            const IconComponent = ICON_MAP[benefit.iconName] || Shield;

            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ y: -6 }}
                className="bg-slate-800/60 backdrop-blur-md p-6 rounded-2xl border border-slate-700/80 hover:border-orange-500/50 hover:bg-slate-800/90 hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/30 text-orange-400 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-900/60 px-2.5 py-1 rounded-full border border-slate-700">
                      {benefit.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-orange-400 transition-colors mb-2">
                    {benefit.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
