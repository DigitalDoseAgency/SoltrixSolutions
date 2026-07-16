"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Landmark, 
  Building2, 
  Activity, 
  GraduationCap, 
  Factory, 
  Fuel,
  ArrowRight, 
  Sparkles,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";

const industriesList = [
  {
    slug: "financial-services-insurance",
    title: "Financial Services & Insurance",
    icon: <Landmark className="h-8 w-8 text-emerald-500" />,
    tagline: "Secure, compliant financial operational systems.",
    description: "Automate loan approvals, claims routing, and regulatory audits with secure, low-latency records systems tailored to strict compliance requirements.",
    gradient: "from-emerald-500/10 to-teal-500/10",
    borderHover: "hover:border-emerald-500/30"
  },
  {
    slug: "public-sector",
    title: "Public Sector",
    icon: <Building2 className="h-8 w-8 text-blue-500" />,
    tagline: "Modern citizens' portals & secure state data.",
    description: "Streamline citizen requests, digitize legacy municipal files, and secure departmental communications under FEDRAMP and state-level safety guidelines.",
    gradient: "from-blue-500/10 to-indigo-500/10",
    borderHover: "hover:border-blue-500/30"
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    icon: <Activity className="h-8 w-8 text-rose-500" />,
    tagline: "HIPAA-compliant workflows & medical portals.",
    description: "Digitize patient intake loops, coordinate clinical staff scheduling, and automate supplier transactions safely under rigid privacy regulations.",
    gradient: "from-rose-500/10 to-orange-500/10",
    borderHover: "hover:border-rose-500/30"
  },
  {
    slug: "higher-education",
    title: "Higher Education",
    icon: <GraduationCap className="h-8 w-8 text-purple-500" />,
    tagline: "Scalable student enrollment & support tracks.",
    description: "Automate student registration, manage multi-building equipment maintenance, and optimize financial aid processing loops.",
    gradient: "from-purple-500/10 to-pink-500/10",
    borderHover: "hover:border-purple-500/30"
  },
  {
    slug: "manufacturing",
    title: "Manufacturing",
    icon: <Factory className="h-8 w-8 text-orange-500" />,
    tagline: "Automated logistics & production tracking.",
    description: "Integrate assembly floor incidents directly into supply chain ordering, minimizing factory downtime through predictive machinery alerts.",
    gradient: "from-orange-500/10 to-amber-500/10",
    borderHover: "hover:border-orange-500/30"
  },
  {
    slug: "energy-utilities",
    title: "Energy & Utilities",
    icon: <Fuel className="h-8 w-8 text-amber-500" />,
    tagline: "High-uptime utility incident response portals.",
    description: "Coordinate field maintenance dispatches, automate grid health reports, and deploy fast citizen power/water failure tickets.",
    gradient: "from-amber-500/10 to-yellow-500/10",
    borderHover: "hover:border-amber-500/30"
  }
];

export default function IndustriesPage() {
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 25 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <div className="flex-1 bg-white dark:bg-zinc-955 overflow-hidden font-sans pb-16">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-24 pb-16 bg-gradient-to-b from-zinc-50 via-white to-white dark:from-zinc-950 dark:via-zinc-950 dark:to-zinc-950 border-b border-zinc-100 dark:border-zinc-900/60">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)]" />
        
        <div className="absolute top-20 left-1/3 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl dark:bg-orange-500/5 pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl dark:bg-indigo-500/5 pointer-events-none" />

        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10 w-full">
          <div className="text-center max-w-3xl mx-auto">
            <motion.div 
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-orange-500/20 bg-orange-500/5 text-orange-600 dark:text-orange-400  font-semibold mb-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Sparkles className="h-4 w-4" />
              <span>Targeted Expertise</span>
            </motion.div>

            <motion.h1 
              className="text-4xl sm:text-6xl font-black tracking-tight text-zinc-900 dark:text-white leading-none mb-6 uppercase"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.7 }}
            >
              Industries We Serve
            </motion.h1>

            <motion.p 
              className="text-lg sm:text-xl text-zinc-650 dark:text-zinc-400 leading-relaxed max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
            >
              Learn how we configure high-compliance ServiceNow platform solutions for specific industry standards, keeping critical infrastructure systems operating seamlessly.
            </motion.p>
          </div>
        </div>
      </section>

      {/* 2. INDUSTRIES GRID */}
      <section className="py-20 relative">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            {industriesList.map((ind) => (
              <motion.div
                key={ind.slug}
                variants={fadeInUp}
                className={`group flex flex-col justify-between p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/40 backdrop-blur-sm shadow-md hover:shadow-xl transition-all duration-300 ${ind.borderHover} hover:-translate-y-1`}
              >
                <div>
                  <div className={`h-14 w-14 rounded-2xl bg-gradient-to-tr ${ind.gradient} flex items-center justify-center border border-zinc-150 dark:border-zinc-800 group-hover:scale-105 transition-transform duration-300 mb-6`}>
                    {ind.icon}
                  </div>
                  
                  <h3 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tight mb-2 group-hover:text-orange-500 transition-colors">
                    {ind.title}
                  </h3>

                  <p className="text-zinc-800 dark:text-zinc-300  font-bold leading-tight mb-4">
                    {ind.tagline}
                  </p>

                  <p className="text-zinc-650 dark:text-zinc-400  leading-relaxed mb-6 font-medium">
                    {ind.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800/80 mt-auto">
                  <Link 
                    href={`/industries/${ind.slug}`}
                    className="inline-flex items-center gap-1.5  font-bold uppercase tracking-wider text-orange-500 hover:text-orange-600 transition-colors group-link"
                  >
                    <span>Learn More</span>
                    <ChevronRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-200" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 3. CALL TO ACTION */}
      <section className="py-12 bg-white dark:bg-zinc-955 relative">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-[40px] border border-zinc-200/50 dark:border-zinc-800/50 shadow-2xl p-8 sm:p-16 text-center relative overflow-hidden bg-[linear-gradient(135deg,#ffdcd0_0%,#f7e3e7_50%,#d7e2ff_100%)] dark:bg-[linear-gradient(135deg,#2e1c16_0%,#19191e_50%,#15192c_100%)]"
          >
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
              <span className=" uppercase tracking-widest font-black text-zinc-850 dark:text-zinc-300 block mb-6 bg-zinc-900/5 dark:bg-white/5 px-4 py-1.5 rounded-full w-fit">
                Get in Touch
              </span>
              
              <h2 className="text-3xl sm:text-5xl font-black text-zinc-900 dark:text-white tracking-tight leading-none mb-6">
                Need an industry-specialized solution?
              </h2>
              
              <p className="text-zinc-800 dark:text-zinc-300 text-base sm:text-lg font-semibold max-w-xl mb-10 leading-relaxed">
                Connect with our certified architects to design a platform tailored to your industry regulations.
              </p>
              
              <div>
                <Link href="/contact">
                  <Button 
                    size="lg" 
                    className="group bg-zinc-950 text-white hover:bg-zinc-900 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100 rounded-full font-bold uppercase tracking-wider  px-10 py-6 shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200"
                  >
                    <span>Contact Industry Expert</span>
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
