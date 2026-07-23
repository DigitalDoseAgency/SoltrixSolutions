"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Target,
  Workflow,
  ArrowRight,
  Compass,
  Cpu,
  BookOpen,
  UserCheck,
  CheckCircle,
  GitBranch,
  Layers,
  Database,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  const [activeStep, setActiveStep] = useState(0);

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const steps = [
    {
      number: "01",
      title: "We focus on user continuity first",
      description:
        "We optimize for easy transitions and quick user adoption. A platform upgrade is only successful if your 70,000+ end-users experience zero disruption on day one.",
      badge: "User Adoption",
    },
    {
      number: "02",
      title: "Then we automate the heavy lifting",
      description:
        "Focus on actual output, not manual routing. Every solution we build automatically routes workflows through administrative friction to save organizations millions.",
      badge: "Workflow Automation",
    },
    {
      number: "03",
      title: "Finally, deliver a self-service reality",
      description:
        "We build a clean, intuitive, unified system of record so that your team gets free from tedious manual work. When we finish, you own the entire ecosystem. No strings attached.",
      badge: "Ecosystem Ownership",
    },
  ];

  const missionCards = [
    {
      title: "Architectural Precision",
      description:
        "Clear migration strategies that protect end-user uptime and align to core business goals.",
      icon: <Compass className="h-6 w-6 text-orange-500" />,
      gradient: "from-orange-500/10 to-amber-500/10",
    },
    {
      title: "Technical Excellence",
      description:
        "Battle-tested platform upgrades built to scale reliably across thousands of seats.",
      icon: <Cpu className="h-6 w-6 text-indigo-500" />,
      gradient: "from-indigo-500/10 to-blue-500/10",
    },
    {
      title: "Knowledge Transfer",
      description:
        "Your team completely owns the workflow, with complete documentation and long-term control.",
      icon: <BookOpen className="h-6 w-6 text-emerald-500" />,
      gradient: "from-emerald-500/10 to-teal-500/10",
    },
  ];

  const team = [
    {
      name: "Raghu Nandan",
      role: "President",
      initials: "RN",
      image:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=256&h=256&q=80",
      color: "from-orange-500 to-amber-500",
      socials: { linkedin: "#", twitter: "#" },
      bio: "Experienced executive leading Soltrix strategic direction and client relationship success across enterprises.",
    },
    {
      name: "Kalyan Pamula",
      role: "Lead Developer",
      initials: "KP",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&h=256&q=80",
      color: "from-blue-500 to-indigo-500",
      socials: { linkedin: "#", twitter: "#" },
      bio: "Full-stack engineer crafting high-performance, automated solutions with precision and scalable code.",
    },
    {
      name: "Dr. Mohan Venkataramana",
      role: "CTO",
      initials: "MV",
      image:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=256&h=256&q=80",
      color: "from-purple-500 to-pink-500",
      socials: { linkedin: "#", twitter: "#" },
      bio: "Architecting complex technical ecosystems and guiding long-term digital transformation strategies.",
    },
    {
      name: "Gary Dockham",
      role: "VP of BD",
      initials: "GD",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=256&h=256&q=80",
      color: "from-teal-500 to-emerald-500",
      socials: { linkedin: "#", twitter: "#" },
      bio: "Driving business growth and alignment through strategic partnerships and enterprise relationship development.",
    },
    {
      name: "Waleed Salha",
      role: "PPM Solutions Architect",
      initials: "WS",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&h=256&q=80",
      color: "from-rose-500 to-orange-500",
      socials: { linkedin: "#", twitter: "#" },
      bio: "Designing intelligent portfolio management frameworks that align operations with business goals.",
    },
    {
      name: "Cesar Camacho",
      role: "Account Sales",
      initials: "CC",
      image:
        "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=256&h=256&q=80",
      color: "from-cyan-500 to-blue-500",
      socials: { linkedin: "#", twitter: "#" },
      bio: "Fostering client success by aligning Soltrix capabilities with unique enterprise operational needs.",
    },
  ];

  return (
    <div className="flex-1 bg-white dark:bg-zinc-950 overflow-hidden font-sans">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[100vh] flex items-center pt-26 pb-16 bg-gradient-to-b from-zinc-50 via-white to-white dark:from-zinc-950 dark:via-zinc-950 dark:to-zinc-950 ">
        {/* Animated background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)]" />

        {/* Ambient glow blobs */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl dark:bg-orange-500/5 pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl dark:bg-indigo-500/5 pointer-events-none" />

        <div className="mx-auto px-6 lg:px-12 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Content */}
            <motion.div
              className="lg:col-span-7 flex flex-col justify-center"
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.h1
                className="text-4xl sm:text-6xl font-black tracking-tight text-zinc-900 dark:text-white leading-none mb-6"
                variants={fadeInUp}
              >
                We help enterprises <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-orange-600 via-amber-500 to-orange-400 bg-clip-text text-transparent">
                  transition workflows
                </span>{" "}
                <br className="hidden sm:inline" />
                at scale.
              </motion.h1>

              <motion.p
                className="text-lg text-zinc-650 dark:text-zinc-400 leading-relaxed mb-8 max-w-2xl"
                variants={fadeInUp}
              >
                We&apos;ve seamlessly upgraded platform architectures for over
                70,000 end-users. Now we help businesses replace IT complexity
                with operational clarity built on battle-tested engineering, not
                theoretical roadmaps.
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row gap-4"
                variants={fadeInUp}
              >
                <Link href="/contact" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-zinc-950 text-white hover:bg-zinc-900 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100 rounded-2xl px-8 py-6 text-base font-bold shadow-lg"
                  >
                    <span>Get in touch</span>
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </motion.div>
            </motion.div>

            {/* Right Abstract Visual Element */}
            <div className="lg:col-span-5 relative w-full h-[400px] flex items-center justify-center">
              <motion.div
                className="absolute w-[320px] h-[320px] sm:w-[380px] sm:h-[380px] rounded-[48px] bg-gradient-to-tr from-orange-500/10 to-indigo-500/10 border border-zinc-200/50 dark:border-zinc-800/50 backdrop-blur-sm shadow-2xl overflow-hidden flex items-center justify-center"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Visual workflow loop mockup */}
                <div className="relative w-full h-full p-8 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <motion.div
                      className="p-3.5 rounded-2xl bg-white dark:bg-zinc-900 shadow-md border border-zinc-100 dark:border-zinc-800 text-orange-500"
                      animate={{ y: [0, -6, 0] }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <Database className="h-6 w-6" />
                    </motion.div>
                    <motion.div
                      className="p-3.5 rounded-2xl bg-white dark:bg-zinc-900 shadow-md border border-zinc-100 dark:border-zinc-800 text-indigo-500"
                      animate={{ y: [0, 6, 0] }}
                      transition={{
                        duration: 4.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <Workflow className="h-6 w-6" />
                    </motion.div>
                  </div>

                  {/* Connecting lines SVG decoration */}
                  <svg
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    style={{ zIndex: -1 }}
                  >
                    <motion.path
                      d="M 60,60 C 120,60 120,320 320,320"
                      fill="none"
                      stroke="url(#line-grad-1)"
                      strokeWidth="3"
                      strokeDasharray="6 6"
                      animate={{ strokeDashoffset: [-20, 0] }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                    <motion.path
                      d="M 320,60 C 200,60 200,320 60,320"
                      fill="none"
                      stroke="url(#line-grad-2)"
                      strokeWidth="2.5"
                      animate={{ strokeDashoffset: [0, 20] }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                    <defs>
                      <linearGradient
                        id="line-grad-1"
                        x1="0"
                        y1="0"
                        x2="1"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#f97316"
                          stopOpacity="0.8"
                        />
                        <stop
                          offset="100%"
                          stopColor="#6366f1"
                          stopOpacity="0.2"
                        />
                      </linearGradient>
                      <linearGradient
                        id="line-grad-2"
                        x1="1"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#6366f1"
                          stopOpacity="0.8"
                        />
                        <stop
                          offset="100%"
                          stopColor="#f97316"
                          stopOpacity="0.2"
                        />
                      </linearGradient>
                    </defs>
                  </svg>

                  {/* Core hub */}
                  <motion.div
                    className="self-center p-6 rounded-3xl bg-white dark:bg-zinc-900 shadow-xl border border-zinc-150 dark:border-zinc-800 flex flex-col items-center gap-1.5"
                    animate={{ scale: [1, 1.03, 1] }}
                    transition={{
                      duration: 3.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <div className="h-3 w-3 rounded-full bg-orange-500 animate-ping" />
                    <span className=" font-black tracking-wider text-zinc-400 dark:text-zinc-500 uppercase">
                      SOLTRIX SOLUTION
                    </span>
                  </motion.div>

                  <div className="flex items-center justify-between">
                    <motion.div
                      className="p-3.5 rounded-2xl bg-white dark:bg-zinc-900 shadow-md border border-zinc-100 dark:border-zinc-800 text-emerald-500"
                      animate={{ y: [0, 8, 0] }}
                      transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <GitBranch className="h-6 w-6" />
                    </motion.div>
                    <motion.div
                      className="p-3.5 rounded-2xl bg-white dark:bg-zinc-900 shadow-md border border-zinc-100 dark:border-zinc-800 text-amber-500"
                      animate={{ y: [0, -8, 0] }}
                      transition={{
                        duration: 4.8,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <Layers className="h-6 w-6" />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION & NARRATIVE */}
      <section
        id="about-soltrix"
        className="py-18 bg-white dark:bg-zinc-950  relative"
      >
        <div className="mx-auto  px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Narrative Column */}
            <div className="lg:col-span-7">
              <span className="text-xl font-bold text-orange-600 dark:text-orange-400 uppercase tracking-widest block mb-4">
                About Soltrix
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white tracking-tight mb-8">
                Turning complex workflows into reliable, high-performance
                systems.
              </h2>

              <div className="space-y-6 text-zinc-650 dark:text-zinc-400  leading-relaxed font-medium text-lg">
                <p>
                  Founded in 2005 by former software engineers from Fortune 100
                  companies, Soltrix focuses on one thing: turning complex
                  enterprise workflows into reliable, high-performance systems.
                  We believe that custom engineering must bypass standard
                  migration pitfalls and deliver tangible user continuity from
                  day one.
                </p>
                <p>
                  Today, we partner with major organizations like McKinsey & Co,
                  Oxford Immunotech, and Apollo to deploy operational
                  architectures that deliver immediate ROI, bypass migration
                  risks, and build lasting internal capability.
                </p>
              </div>

              {/* Stats Counters Row - Redesigned as a horizontal specifications bar (no cards) */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-8">
                <div className="flex items-baseline gap-2 group">
                  <span className="text-3xl sm:text-4xl font-black text-orange-600 dark:text-orange-400 tracking-tight transition-transform duration-200 group-hover:scale-102">
                    2005
                  </span>
                  <span className="uppercase tracking-wider font-extrabold text-zinc-400 dark:text-zinc-500">
                    Founded
                  </span>
                </div>

                <div className="flex items-baseline gap-2 group">
                  <span className="text-3xl sm:text-4xl font-black text-zinc-900 dark:text-white tracking-tight transition-transform duration-200 group-hover:scale-102">
                    70K+
                  </span>
                  <span className=" uppercase tracking-wider font-extrabold text-zinc-400 dark:text-zinc-500">
                    End Users Upgraded
                  </span>
                </div>

                <div className="flex items-baseline gap-2 group">
                  <span className="text-3xl sm:text-4xl font-black text-zinc-900 dark:text-white tracking-tight transition-transform duration-200 group-hover:scale-102">
                    100%
                  </span>
                  <span className=" uppercase tracking-wider font-extrabold text-zinc-400 dark:text-zinc-500">
                    Ownership Transfer
                  </span>
                </div>
              </div>
            </div>

            {/* Right Visual Timeline Column - Redesigned as a timeline list */}
            <div className="lg:col-span-5 relative pl-8 lg:pl-12 border-none">
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-8 pl-4">
                Our Partner Roster
              </h3>
              <div className="space-y-8 pl-4">
                {[
                  {
                    name: "McKinsey & Co",
                    desc: "Corporate operational workflow architectures.",
                  },
                  {
                    name: "Oxford Immunotech",
                    desc: "Regulated medical compliance transitions.",
                  },
                  {
                    name: "Apollo Global",
                    desc: "Scale automation infrastructures across multi-tenant seats.",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="relative flex flex-col group pl-8 py-1"
                  >
                    {/* Glowing Timeline Node aligned exactly on the vertical stem */}
                    <div className="absolute left-[-2.5px] lg:left-[-2.5px] top-3.5 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 group-hover:border-orange-500 group-hover:bg-orange-500 shadow-sm transition-all duration-300 z-10 flex items-center justify-center">
                      <div className="h-1 w-1 rounded-full bg-transparent group-hover:bg-white transition-all duration-300" />
                    </div>

                    <div>
                      <span className="uppercase tracking-wider font-black text-orange-500 dark:text-orange-400 block mb-1">
                        Partner 0{index + 1}
                      </span>
                      <h4 className="font-extrabold text-2xl text-zinc-900 dark:text-white  group-hover:text-orange-500 group-hover:translate-x-1 transition-all duration-300">
                        {item.name}
                      </h4>
                      <p className="text-lg text-zinc-550 dark:text-zinc-400 mt-1 leading-relaxed max-w-sm">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR MISSION */}
      <section className="py-18 bg-black border-y border-zinc-900">
        <div className="mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-lg font-bold text-orange-500 uppercase tracking-widest block mb-2">
              Our Mission
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              What We Stand For
            </h2>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            {missionCards.map((card, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="group relative pt-8 border-t border-zinc-800 hover:border-orange-500 transition-colors duration-300"
              >
                {/* Large indicator number in background */}
                <div className="absolute right-0 top-4 text-6xl font-black text-zinc-800/60 select-none group-hover:text-orange-500/10 transition-colors duration-300">
                  0{idx + 1}
                </div>

                <div className="flex items-center gap-3.5 mb-4">
                  <div
                    className={`h-10 w-10 rounded-xl bg-gradient-to-tr ${card.gradient} flex items-center justify-center border border-zinc-700/50 group-hover:scale-105 transition-transform duration-300 text-zinc-200`}
                  >
                    {card.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-orange-500 transition-colors duration-250">
                    {card.title}
                  </h3>
                </div>

                <p className="text-lg text-zinc-400 sm:text-base leading-relaxed font-medium px-4">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. HOW WE WORK */}
      <section className="py-18 bg-white dark:bg-zinc-950 ">
        <div className="mx-auto  px-6 lg:px-12">
          <div className="text-center  mx-auto mb-10">
            <span className="text-xl font-bold text-orange-600 dark:text-orange-400 uppercase tracking-widest block mb-2">
              How We Work
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
              Designed for transparency and fast execution.
            </h2>
          </div>

          {/* Stepper Process Layout - Redesigned as cardless typographical timeline list */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Active steps content switcher (Typographical Vertical Tracker) */}
            <div className="lg:col-span-6 relative pl-6 border-l border-zinc-200 dark:border-zinc-800 py-2 space-y-6">
              {steps.map((step, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className="group cursor-pointer text-left relative pl-6"
                >
                  {/* Sliding active Y line indicator */}
                  {activeStep === idx && (
                    <motion.div
                      layoutId="activeStepLine"
                      className="absolute left-[-26px]  w-[3px] h-7 bg-orange-500 rounded-full"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 28,
                      }}
                    />
                  )}

                  <div className="flex items-baseline gap-2.5">
                    <span
                      className={` uppercase  font-bold transition-colors duration-200 ${
                        activeStep === idx ? "text-orange-500" : "text-zinc-400"
                      }`}
                    >
                      {step.badge}
                    </span>
                    <span
                      className={`font-black transition-colors duration-200 ${
                        activeStep === idx
                          ? "text-orange-500/80"
                          : "text-zinc-300 dark:text-zinc-700"
                      }`}
                    >
                      {step.number}
                    </span>
                  </div>

                  <h1
                    className={`text-2xl lg:text-3xl font-black tracking-tight transition-colors duration-200 ${
                      activeStep === idx
                        ? "text-zinc-900 dark:text-white"
                        : "text-zinc-500 hover:text-zinc-700 dark:text-zinc-550 dark:hover:text-zinc-400"
                    }`}
                  >
                    {step.title}
                  </h1>

                  <AnimatePresence initial={false}>
                    {activeStep === idx && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="text-zinc-650 text-lg dark:text-zinc-400  leading-relaxed mt-2"
                      >
                        {step.description}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Right: Abstract Dynamic Illustration representing current active step (Card-less floating graphic) */}
            <div className="lg:col-span-6 flex items-center justify-center relative min-h-[350px]">
              {/* Background gradient blur highlight */}
              <div className="absolute inset-0 pointer-events-none opacity-20 dark:opacity-10 flex items-center justify-center">
                <div className="w-72 h-72 rounded-full bg-gradient-to-tr from-orange-500 to-indigo-500 blur-3xl animate-pulse" />
              </div>

              <div className="w-full max-w-[420px] flex flex-col justify-between py-6 relative z-10">
                {/* Meta header */}
                <div className="flex justify-between items-center border-b border-zinc-100 dark:border-zinc-900 pb-4 mb-8">
                  <span className=" font-black text-zinc-400 dark:text-zinc-550 uppercase tracking-widest">
                    Active Workspace
                  </span>
                  <div className="flex gap-1.5">
                    <span
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${activeStep >= 0 ? "bg-orange-500 scale-110 shadow-[0_0_8px_rgba(249,115,22,0.4)]" : "bg-zinc-200 dark:bg-zinc-800"}`}
                    />
                    <span
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${activeStep >= 1 ? "bg-orange-500 scale-110 shadow-[0_0_8px_rgba(249,115,22,0.4)]" : "bg-zinc-200 dark:bg-zinc-800"}`}
                    />
                    <span
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${activeStep >= 2 ? "bg-orange-500 scale-110 shadow-[0_0_8px_rgba(249,115,22,0.4)]" : "bg-zinc-200 dark:bg-zinc-800"}`}
                    />
                  </div>
                </div>

                {/* Switcher graphic container */}
                <div className="my-auto py-4 flex flex-col items-center text-center min-h-[160px]">
                  <AnimatePresence mode="wait">
                    {activeStep === 0 && (
                      <motion.div
                        key="step0"
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        className="flex flex-col items-center gap-4"
                      >
                        <div className="p-5 rounded-2xl bg-orange-100/50 dark:bg-orange-950/20 text-orange-500 border border-orange-200/20 dark:border-orange-900/30 shadow-sm">
                          <UserCheck className="h-10 w-10 animate-bounce" />
                        </div>
                        <h4 className="font-extrabold text-zinc-900 dark:text-white text-xl">
                          Continuous Operations
                        </h4>
                        <p className=" text-zinc-650 dark:text-zinc-400 max-w-xs leading-relaxed">
                          Zero drop-off migration ensuring that all workflow
                          activities stay online.
                        </p>
                      </motion.div>
                    )}
                    {activeStep === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        className="flex flex-col items-center gap-4"
                      >
                        <div className="p-5 rounded-2xl bg-indigo-100/50 dark:bg-indigo-950/20 text-indigo-500 border border-indigo-200/20 dark:border-indigo-900/30 shadow-sm">
                          <Workflow className="h-10 w-10 animate-pulse" />
                        </div>
                        <h4 className="font-extrabold text-zinc-900 dark:text-white text-lg">
                          Heavy Lifting Automation
                        </h4>
                        <p className=" text-zinc-650 dark:text-zinc-400 max-w-xs leading-relaxed">
                          Intelligent workflow router processing files and
                          tickets instantly.
                        </p>
                      </motion.div>
                    )}
                    {activeStep === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        className="flex flex-col items-center gap-4"
                      >
                        <div className="p-5 rounded-2xl bg-emerald-100/50 dark:bg-emerald-950/20 text-emerald-500 border border-emerald-200/20 dark:border-emerald-900/30 shadow-sm">
                          <CheckCircle className="h-10 w-10" />
                        </div>
                        <h4 className="font-extrabold text-zinc-900 dark:text-white text-lg">
                          Total Ecosystem Control
                        </h4>
                        <p className=" text-zinc-650 dark:text-zinc-400 max-w-xs leading-relaxed">
                          Complete codebase handover and self-service reality.
                          You control the stack.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. MEET OUR EXPERTS */}
      <section className="py-18 bg-white dark:bg-zinc-950">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-16 text-left">
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
              <span className="text-orange-500">Our</span> Team
            </h2>
            <div className="w-32 h-1 bg-orange-500 mt-4" />
          </div>

          {/* Profile grid - Redesigned as cardless team listings */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-12"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            {team.map((member, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="group flex flex-col items-center text-center relative"
              >
                {/* Square grayscale avatar wrapper with solid orange bar */}
                <div className="w-full max-w-[280px] aspect-square relative bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-md overflow-hidden flex flex-col justify-between">
                  <div className="flex-1 overflow-hidden relative">
                    {member.image ? (
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        unoptimized
                        className="object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500 select-none pointer-events-none"
                        sizes="280px"
                      />
                    ) : (
                      <div
                        className={`h-full w-full bg-gradient-to-tr ${member.color} flex items-center justify-center text-white text-3xl font-black tracking-tight`}
                      >
                        {member.initials}
                      </div>
                    )}
                  </div>
                  {/* Solid orange bar directly under the image */}
                  <div className="w-full h-2 bg-orange-500 shrink-0" />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-zinc-900 dark:text-white transition-colors duration-250">
                  {member.name}
                </h3>
                <p className="mt-1 font-bold text-orange-500 uppercase tracking-wider">
                  {member.role}
                </p>

                <p className="mt-4 text-zinc-650 dark:text-zinc-400 text-sm leading-relaxed max-w-[280px]">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 6. CALL TO ACTION */}
      <section className="py-18 bg-black border-t border-zinc-900 relative">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-[40px] border border-zinc-800 shadow-2xl p-8 sm:p-16 text-center relative overflow-hidden bg-zinc-950"
          >
            {/* Glowing blur effects */}
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
              <span className="uppercase tracking-widest font-black text-zinc-400 block mb-6 bg-white/5 px-4 py-1.5 rounded-full w-fit">
                Career Opportunities
              </span>

              <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-none mb-6">
                Join us in building workflows <br />
                that actually perform.
              </h2>

              <p className="text-zinc-400 text-base sm:text-lg font-semibold max-w-xl mb-10 leading-relaxed">
                Work on large-scale infrastructure systems that solve real-world
                enterprise problems.
              </p>

              <div>
                <Link href="/contact">
                  <Button
                    size="lg"
                    className="group bg-white text-zinc-950 hover:bg-zinc-100 rounded-full font-bold uppercase tracking-wider px-10 py-6 shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200"
                  >
                    <span>Apply Now</span>
                    <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
