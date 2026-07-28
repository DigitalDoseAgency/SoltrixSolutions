"use client";

import React, { useState, useEffect } from "react";
import { Users, CheckCircle, Lightbulb, MapPin } from "lucide-react";

export default function Stats() {
  const stats = [
    {
      targetNum: 530,
      suffix: "+",
      label: "Global Projects",
      icon: <Users className="h-5 w-5" />,
      type: "network",
      glowColor: "rgba(249,115,22,0.12)",
    },
    {
      targetNum: 99,
      suffix: "%",
      label: "Deployment Success Rate",
      icon: <CheckCircle className="h-5 w-5" />,
      type: "ring",
      glowColor: "rgba(16,185,129,0.12)",
    },
    {
      targetNum: 18,
      suffix: "+",
      label: "Years Service Excellence",
      icon: <Lightbulb className="h-5 w-5" />,
      type: "timeline",
      glowColor: "rgba(99,102,241,0.12)",
    },
    {
      targetNum: 50,
      suffix: "+",
      label: "Countries Served",
      icon: <MapPin className="h-5 w-5" />,
      type: "map",
      glowColor: "rgba(245,158,11,0.12)",
    },
  ];

  return (
    <section className="relative pt-14 md:py-8 lg:py-20 bg-slate-50/70 dark:bg-zinc-950/40  overflow-hidden">
      {/* Subtle background ambient mesh glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-orange-500/5 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-amber-500/5 blur-3xl rounded-full pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <StatCard key={index} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({ stat, index }) {
  const [count, setCount] = useState(0);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const stepTime = Math.max(Math.floor(duration / stat.targetNum), 16);
    const increment = Math.max(
      1,
      Math.floor(stat.targetNum / (duration / stepTime)),
    );

    const timer = setInterval(() => {
      start += increment;
      if (start >= stat.targetNum) {
        setCount(stat.targetNum);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [stat.targetNum]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative group flex flex-col justify-between p-7 sm:p-8 rounded-3xl bg-white dark:bg-zinc-900/90  shadow-[0_4px_25px_-5px_rgba(0,0,0,0.05)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.3)] hover:shadow-2xl hover:shadow-orange-500/10 hover:border-orange-500/40 backdrop-blur-md overflow-hidden transition-all duration-500 hover:-translate-y-1.5 select-none"
    >
      {/* Top hover accent bar */}
      <div className="absolute top-0 left-8 right-8 h-0.5 bg-gradient-to-r from-orange-500 via-amber-400 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />

      {/* Interactive Spotlight Glow layer */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500 z-0"
        style={{
          background: `radial-gradient(160px circle at ${coords.x}px ${coords.y}px, ${stat.glowColor}, transparent 80%)`,
        }}
      />

      {/* Card Content: 2-Column Row inside card on Mobile ONLY, Vertical Stack on Desktop */}
      <div className="relative z-10 flex flex-row sm:flex-col items-center sm:items-start gap-4 sm:gap-6">
        {/* Column 1: Icon */}
        <div className="flex-shrink-0">
          <div className="flex items-center justify-center h-12 w-12 rounded-2xl bg-orange-50 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400 border border-orange-100/80 dark:border-orange-900/40 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-orange-500 group-hover:to-amber-500 group-hover:text-white group-hover:border-transparent transition-all duration-300 shadow-xs">
            {stat.icon}
          </div>
        </div>

        {/* Column 2: Count, Suffix, & Label */}
        <div className="flex flex-col space-y-1 sm:space-y-1.5 min-w-0">
          <div className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-zinc-900 dark:text-white leading-none">
            <span className="text-zinc-900 dark:text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:to-amber-500 transition-all duration-300">
              {count}
            </span>
            <span className="text-orange-500 ml-0.5">{stat.suffix}</span>
          </div>

          <h3 className="font-bold uppercase text-zinc-500 dark:text-zinc-400 text-xs sm:text-base pt-0.5 sm:pt-1 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors duration-300 leading-snug sm:leading-normal">
            {stat.label}
          </h3>
        </div>
      </div>
    </div>
  );
}
