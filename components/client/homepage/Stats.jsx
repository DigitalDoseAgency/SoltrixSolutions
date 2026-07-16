"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Users, CheckCircle, Lightbulb, MapPin, Activity, Radio, Cpu, Workflow } from "lucide-react";

export default function Stats() {
  const stats = [
    {
      targetNum: 530,
      suffix: "+",
      label: "Global Clients",
      icon: <Users className="h-5 w-5" />,
      type: "network",
      glowColor: "rgba(249,115,22,0.12)", // Orange glow
    },
    {
      targetNum: 99,
      suffix: "%",
      label: "Success Rate",
      icon: <CheckCircle className="h-5 w-5" />,
      type: "ring",
      glowColor: "rgba(16,185,129,0.12)", // Emerald glow
    },
    {
      targetNum: 18,
      suffix: "+",
      label: "Years of Service",
      icon: <Lightbulb className="h-5 w-5" />,
      type: "timeline",
      glowColor: "rgba(99,102,241,0.12)", // Indigo glow
    },
  ];

  return (
    <section className="relative overflow-hidden bg-zinc-50 dark:bg-zinc-950 py-24 sm:py-32">
      {/* High-tech Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808006_1px,transparent_1px),linear-gradient(to_bottom,#80808006_1px,transparent_1px)] bg-[size:24px_24px] dark:bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] pointer-events-none" />
      
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-orange-500/[0.03] dark:bg-orange-500/[0.015] rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-indigo-500/[0.03] dark:bg-indigo-500/[0.015] rounded-full blur-[100px] pointer-events-none" />

      <div className="mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <InteractiveStatCard key={index} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function InteractiveStatCard({ stat, index }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-60px" });
  const [count, setCount] = useState(0);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Smooth mouse-tracking glow coordinates
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoords({ x, y });
  };

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = stat.targetNum;
    const duration = 2.0;
    const totalSteps = 60;
    const increment = Math.ceil(end / totalSteps);
    const stepTime = (duration * 1000) / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, stat.targetNum]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        delay: index * 0.08,
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative group flex flex-col justify-between p-6 sm:p-8 rounded-[28px] bg-white/40 dark:bg-zinc-900/15 border border-zinc-200/60 dark:border-zinc-800/40 hover:border-orange-500/30 dark:hover:border-orange-500/20 shadow-[0_8px_30px_rgb(0,0,0,0.015)] backdrop-blur-md overflow-hidden transition-all duration-500 select-none"
    >
      {/* Interactive Background Glow layer */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500 z-0"
        style={{
          background: `radial-gradient(130px circle at ${coords.x}px ${coords.y}px, ${stat.glowColor}, transparent 80%)`,
        }}
      />

      {/* Embedded Custom SVG Micro-visualizations in Card Background */}
      <div className="absolute right-4 bottom-4 w-32 h-32 opacity-10 dark:opacity-[0.06] pointer-events-none z-0 transition-transform duration-500 group-hover:scale-105">
        {stat.type === "ring" && (
          <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
            <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-zinc-300 dark:text-zinc-700" />
            <motion.circle
              cx="50"
              cy="50"
              r="40"
              stroke="currentColor"
              strokeWidth="6"
              fill="transparent"
              className="text-emerald-500"
              strokeDasharray={251.2}
              initial={{ strokeDashoffset: 251.2 }}
              animate={isInView ? { strokeDashoffset: 251.2 - (251.2 * stat.targetNum) / 100 } : {}}
              transition={{ duration: 2.0, ease: "easeOut" }}
            />
          </svg>
        )}
        {stat.type === "network" && (
          <svg viewBox="0 0 100 100" className="w-full h-full text-orange-500">
            <circle cx="20" cy="30" r="4" fill="currentColor" />
            <circle cx="80" cy="25" r="4.5" fill="currentColor" />
            <circle cx="50" cy="70" r="5" fill="currentColor" />
            <circle cx="75" cy="75" r="3.5" fill="currentColor" />
            <motion.path
              d="M20 30 L50 70 M80 25 L50 70 M75 75 L50 70"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={isInView ? { pathLength: 1 } : {}}
              transition={{ duration: 1.8, ease: "easeInOut" }}
            />
            <circle cx="50" cy="70" r="7" stroke="currentColor" strokeWidth="1" fill="none" className="animate-ping" style={{ transformOrigin: "50px 70px" }} />
          </svg>
        )}
        {stat.type === "timeline" && (
          <svg viewBox="0 0 100 100" className="w-full h-full text-indigo-500">
            <motion.path
              d="M10 80 Q 30 20, 50 60 T 90 20"
              stroke="currentColor"
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={isInView ? { pathLength: 1 } : {}}
              transition={{ duration: 2.0, ease: "easeInOut" }}
            />
            <circle cx="90" cy="20" r="5" fill="currentColor" className="animate-pulse" />
          </svg>
        )}
        {stat.type === "map" && (
          <svg viewBox="0 0 100 100" className="w-full h-full text-amber-500">
            <motion.path
              d="M15 50 A 35 35 0 0 1 85 50"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="4 4"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={isInView ? { pathLength: 1 } : {}}
              transition={{ duration: 2.0 }}
            />
            <circle cx="15" cy="50" r="4" fill="currentColor" />
            <circle cx="85" cy="50" r="4" fill="currentColor" />
            <motion.circle
              cx="50"
              cy="15"
              r="4.5"
              fill="currentColor"
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 1.0, duration: 0.5 }}
            />
            <path d="M15 50 L50 15 L85 50" stroke="currentColor" strokeWidth="1" fill="none" className="opacity-40" />
          </svg>
        )}
      </div>

      {/* Card Content */}
      <div className="relative z-10 space-y-6">
        {/* Header Icon Frame */}
        <div className="flex items-center justify-between">
          <div className="flex items-center justify-center h-10 w-10 rounded-2xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200/50 dark:border-zinc-700/40 text-zinc-700 dark:text-zinc-300 group-hover:scale-105 group-hover:bg-orange-500 group-hover:text-white group-hover:border-orange-500 transition-all duration-300">
            {stat.icon}
          </div>
          
          {/* Micro activity indicator */}
          <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse" />
        </div>

        {/* Counter Metric */}
        <div className="space-y-1">
          <div className="text-4xl sm:text-5xl font-black tracking-tight text-zinc-900 dark:text-white leading-none">
            <span className="bg-gradient-to-r from-zinc-900 to-zinc-700 dark:from-white dark:to-zinc-350 bg-clip-text text-transparent group-hover:from-orange-500 group-hover:to-amber-500 transition-all duration-300">
              {count}
            </span>
            <span className="text-orange-500">{stat.suffix}</span>
          </div>
          
          <h3 className=" font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 pt-1 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors duration-300">
            {stat.label}
          </h3>
        </div>

      </div>

      {/* Top Decorative Border Highlight */}
      <div className="absolute top-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-orange-500/20 dark:via-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  );
}
