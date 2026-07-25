"use client";

import React, { useState, useEffect, useRef } from "react";
import { Users, CheckCircle, Lightbulb, MapPin, Activity, Radio, Cpu, Workflow } from "lucide-react";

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
    <section className="bg-zinc-950 border-t border-zinc-900/80 relative overflow-hidden py-16">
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
    const stepTime = Math.abs(Math.floor(duration / stat.targetNum));
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= stat.targetNum) {
        clearInterval(timer);
      }
    }, Math.max(stepTime, 20));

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
      className="relative group flex flex-col justify-between p-6 sm:p-8 rounded-[28px] bg-zinc-900/20 border border-zinc-800/40 hover:border-orange-500/30 shadow-[0_8px_30px_rgb(0,0,0,0.2)] backdrop-blur-md overflow-hidden transition-all duration-500 select-none"
    >
      {/* Interactive Background Glow layer */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500 z-0"
        style={{
          background: `radial-gradient(130px circle at ${coords.x}px ${coords.y}px, ${stat.glowColor}, transparent 80%)`,
        }}
      />

      {/* Card Content */}
      <div className="relative z-10 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center justify-center h-10 w-10 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 text-zinc-400 group-hover:scale-105 group-hover:bg-orange-500 group-hover:text-white group-hover:border-orange-500 transition-all duration-300">
            {stat.icon}
          </div>
          <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse" />
        </div>

        <div className="space-y-1">
          <div className="text-4xl sm:text-5xl font-black tracking-tight text-white leading-none">
            <span className="bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent group-hover:from-orange-500 group-hover:to-amber-500 transition-all duration-300">
              {count}
            </span>
            <span className="text-orange-500">{stat.suffix}</span>
          </div>

          <h3 className="font-bold uppercase tracking-wider text-zinc-500 pt-1 group-hover:text-white transition-colors duration-300">
            {stat.label}
          </h3>
        </div>
      </div>
    </div>
  );
}
