"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  Sparkles,
  Users,
  Award,
  ShieldCheck,
  ChevronDown,
} from "lucide-react";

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

      <div className="= mx-auto px-4 sm:px-6 lg:px-8 relative z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center md:mt-18">
          {/* Left Column - Content */}
          <div className="lg:col-span-6 space-y-8">
            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
              Build the Future <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-orange-600 via-amber-500 to-orange-500 bg-clip-text text-transparent">
                With Us
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg lg:text-xl text-slate-600 font-normal leading-relaxed max-w-2xl">
              Join a team of innovators, engineers, consultants, and
              problem-solvers delivering digital transformation for enterprises
              worldwide. Build impactful solutions, accelerate your career, and
              shape the future of technology.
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
            </div>

            {/* Hero Quick Highlights */}
            <div className="pt-8 border-t border-slate-100 grid grid-cols-3 gap-4 text-slate-700">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <div className=" font-bold text-slate-900">250+</div>
                  <div className=" text-slate-500">Global Experts</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className=" font-bold text-slate-900">500+</div>
                  <div className=" text-slate-500">Projects Delivered</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className=" font-bold text-slate-900">98%</div>
                  <div className=" text-slate-500">Satisfaction</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Premium Graphic & Photo Composition */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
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
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
