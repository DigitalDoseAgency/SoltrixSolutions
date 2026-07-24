"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Users, Award, ShieldCheck, ChevronDown } from "lucide-react";

export default function CareerHero() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-28 pb-12 bg-white overflow-hidden">
      {/* Background Grid & Ambient Glows */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-60 pointer-events-none" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[30rem] h-[30rem] bg-orange-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 space-y-8"
          >
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full">
              <Sparkles className="w-4 h-4 text-orange-600 animate-pulse" />
              <span className="text-xs sm:text-sm font-semibold text-orange-700 tracking-wide uppercase">
                We&apos;re Hiring Top Tech Talent
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
              Build the Future <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-orange-600 via-amber-500 to-orange-500 bg-clip-text text-transparent">
                With Us
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg lg:text-xl text-slate-600 font-normal leading-relaxed max-w-2xl">
              Join a team of innovators, engineers, consultants, and problem-solvers delivering digital transformation for enterprises worldwide. Build impactful solutions, accelerate your career, and shape the future of technology.
            </p>

            {/* Call to Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={() => scrollToSection("open-positions")}
                className="px-8 py-4 bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-bold rounded-2xl shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-3 text-base group"
              >
                <span>View Open Positions</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => scrollToSection("life-at-soltrix")}
                className="px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-2xl border border-slate-800 shadow-lg shadow-slate-900/10 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center text-base"
              >
                Explore Life at Soltrix
              </button>
            </div>

            {/* Hero Quick Highlights */}
            <div className="pt-8 border-t border-slate-100 grid grid-cols-3 gap-4 text-slate-700">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">250+</div>
                  <div className="text-xs text-slate-500">Global Experts</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">500+</div>
                  <div className="text-xs text-slate-500">Projects Delivered</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">98%</div>
                  <div className="text-xs text-slate-500">Satisfaction</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Premium Graphic & Photo Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="lg:col-span-6 relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-lg lg:max-w-none">
              
              {/* Outer Glowing Tech Ring */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-orange-500/20 via-amber-400/20 to-orange-600/10 rounded-3xl blur-2xl pointer-events-none" />

              {/* Main Image Grid Composition */}
              <div className="relative grid grid-cols-12 gap-4">
                
                {/* Main Large Photo */}
                <div className="col-span-8 relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] group">
                  <Image
                    src="/career/HeroBanner1.jpg"
                    alt="Soltrix Engineering Team Collaboration"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white text-xs font-semibold backdrop-blur-md bg-slate-900/40 p-3 rounded-xl border border-white/20">
                    🚀 Building Enterprise Cloud & ServiceNow Systems
                  </div>
                </div>

                {/* Secondary Top Photo */}
                <div className="col-span-4 relative rounded-3xl overflow-hidden shadow-xl border-4 border-white aspect-[3/4] mt-6 group">
                  <Image
                    src="/career/HeroBanner2.jpg"
                    alt="IT Consultant"
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* Third Bottom Banner Photo */}
                <div className="col-span-12 relative rounded-3xl overflow-hidden shadow-xl border-4 border-white h-44 group -mt-2">
                  <Image
                    src="/career/HeroBanner3.jpg"
                    alt="Global Tech Workplace"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-950/70 via-slate-900/40 to-transparent flex items-center px-6">
                    <div>
                      <div className="text-orange-400 font-bold text-xs uppercase tracking-wider">Innovation Culture</div>
                      <div className="text-white font-extrabold text-lg">Diverse. Empowered. Global.</div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Floating Framer Motion Glass Cards */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -left-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3.5 z-20"
              >
                <div className="w-12 h-12 rounded-xl bg-orange-500 text-white flex items-center justify-center font-bold text-xl shadow-lg shadow-orange-500/30">
                  ⚡
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Career Acceleration</div>
                  <div className="text-sm font-extrabold text-slate-900">Fast-Track Leadership</div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-4 -right-4 bg-slate-900/90 text-white backdrop-blur-md p-4 rounded-2xl shadow-2xl border border-slate-800 flex items-center gap-3.5 z-20"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-bold">
                  ✓
                </div>
                <div>
                  <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">100% Sponsored</div>
                  <div className="text-sm font-bold text-white">AWS & ServiceNow Certs</div>
                </div>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="container mx-auto px-4 text-center mt-6">
        <button
          onClick={() => scrollToSection("why-join")}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-orange-500 transition-colors cursor-pointer group"
        >
          <span>DISCOVER WHY JOIN SOLTRIX</span>
          <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
        </button>
      </div>
    </section>
  );
}
