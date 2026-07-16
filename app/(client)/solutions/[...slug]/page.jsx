"use client";

import React from "react";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { motion } from "framer-motion";
import { 
  Monitor, 
  Users, 
  HeartHandshake, 
  Cpu, 
  Layers, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles,
  Zap,
  ShieldCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";

const solutionsData = {
  "it-workflows": {
    title: "IT Workflows",
    badge: "Operations Center",
    icon: <Monitor className="h-10 w-10 text-blue-500" />,
    tagline: "Proactive engines for high-performance digital operations.",
    description: "Modernize legacy IT service management and operations into a single, automated system of record. Replace manual ticketing bottlenecking with smart, 1-click self-service.",
    detailedOverview: "IT service desks are often weighed down by legacy databases and disconnected operational processes. We re-engineer IT operational tracks to leverage automated categorization, predictive incident routing, and clean, certified ServiceNow ITSM dashboards that keep user workflows moving.",
    features: [
      {
        title: "Predictive Incident Triage",
        desc: "Machine learning algorithms that analyze ticket descriptions to route issues to the correct team instantly."
      },
      {
        title: "Configuration Management Database (CMDB)",
        desc: "Build a single, clean system of record with fully verified configuration item dependencies."
      },
      {
        title: "1-Click Service Catalog",
        desc: "Intuitive IT provisioning systems allowing employees to order hardware or request access with ease."
      }
    ],
    stats: [
      { label: "Deployment Success Rate", value: "99%" },
      { label: "Support Ticket Cost Cut", value: "40%" },
      { label: "Uptime SLA Maintained", value: "99.99%" }
    ],
    gradient: "from-blue-500/10 to-indigo-500/10"
  },
  "hr-workflows": {
    title: "HR Workflows",
    badge: "Employee Experience",
    icon: <Users className="h-10 w-10 text-orange-500" />,
    tagline: "Transform manual HR requests into streamlined digital tracks.",
    description: "Transform manual employee service tracks into intuitive, structured, and fast-acting digital workflows. Deliver standard HR requests instantly without administrative delay.",
    detailedOverview: "Employee satisfaction relies on transparent, rapid support. By digitizing onboarding, document signatures, benefits elections, and general HR queries, we replace complex paperwork with automated, secure, and user-friendly employee service portals.",
    features: [
      {
        title: "Automated Onboarding Tracks",
        desc: "Coordinate IT setup, legal clearance, and HR verification tasks simultaneously on day one."
      },
      {
        title: "Secure Case Management",
        desc: "Protected channels for sensitive employee issues, ensuring strict compliance and privacy."
      },
      {
        title: "HR Knowledge Bases",
        desc: "Centralized self-service hubs to resolve standard employee policy questions instantly."
      }
    ],
    stats: [
      { label: "Onboarding Cycle Time Cut", value: "50%" },
      { label: "Onboarded Seats Deployed", value: "70k+" },
      { label: "Manual Forms Automated", value: "100%" }
    ],
    gradient: "from-orange-500/10 to-amber-500/10"
  },
  "customer-workflows": {
    title: "Customer Workflows",
    badge: "Customer Operations",
    icon: <HeartHandshake className="h-10 w-10 text-emerald-500" />,
    tagline: "Scalable customer operations and increased agent productivity.",
    description: "End-to-end customer service workflows that turn complex, disconnected customer requests into structured, transparent solutions.",
    detailedOverview: "Customer retention requires fast, transparent support. We bridge customer service channels with backend operations, enabling agents to track root causes directly and resolve incidents with complete cross-team visibility.",
    features: [
      {
        title: "Omnichannel Engagement",
        desc: "Support customer cases seamlessly across email, portals, chat, and phone channels."
      },
      {
        title: "Backend Root Cause Sync",
        desc: "Link customer support cases directly to engineering and operations tasks for fast fixes."
      },
      {
        title: "Visual Customer Portals",
        desc: "Enable customers to track case status, request services, and view order histories online."
      }
    ],
    stats: [
      { label: "Customer Retention", value: "90%" },
      { label: "Resolution Speed", value: "3x Faster" },
      { label: "Agent Productivity Boost", value: "35%" }
    ],
    gradient: "from-emerald-500/10 to-teal-500/10"
  },
  "automation/app-engine": {
    title: "Automation: App Engine",
    badge: "Custom App Builder",
    icon: <Cpu className="h-10 w-10 text-purple-500" />,
    tagline: "Build custom, scalable applications in half the standard time.",
    description: "Quickly build custom low-code tools on ServiceNow App Engine, streamlining proprietary processes with zero legacy technical debt.",
    detailedOverview: "Every business has unique operational processes that do not fit off-the-shelf software. We leverage ServiceNow App Engine to build secure, robust, and mobile-friendly custom applications that automate your specific operational logic in half the time.",
    features: [
      {
        title: "Low-Code Process Workflows",
        desc: "Visual flowchart engines that let your team structure approval loops and notifications easily."
      },
      {
        title: "Scalable Schema Design",
        desc: "Define custom database tables and relationships that integrate cleanly with core platform APIs."
      },
      {
        title: "Rapid Deployment Pipelines",
        desc: "Sandbox validation pipelines to launch enterprise tools without deployment risks."
      }
    ],
    stats: [
      { label: "Development Speed", value: "2x Faster" },
      { label: "Deployment Security", value: "100%" },
      { label: "Technical Debt", value: "Zero" }
    ],
    gradient: "from-purple-500/10 to-pink-500/10"
  },
  "automation/service-portal": {
    title: "Automation: Service Portal",
    badge: "Consumer Experience",
    icon: <Layers className="h-10 w-10 text-rose-500" />,
    tagline: "Consumer-grade interfaces customized to your brand.",
    description: "Sleek, responsive service portal widgets that match modern consumer aesthetics, drastically increasing end-user platform adoption.",
    detailedOverview: "Enterprise tools do not have to look outdated. We design and build modern, responsive Service Portals utilizing custom HTML, CSS, and AngularJS widgets, transforming rigid interfaces into slick portals that employees actually enjoy using.",
    features: [
      {
        title: "Custom Widget Development",
        desc: "Interactive visual widgets designed to streamline ordering, approvals, and incident logging."
      },
      {
        title: "Mobile-First Design",
        desc: "Fully responsive interfaces optimized for seamless operation on tablets and mobile screens."
      },
      {
        title: "Advanced Brand Integration",
        desc: "Custom layouts and styles that match your company's design system and logo specifications."
      }
    ],
    stats: [
      { label: "User Adoption Rate", value: "+85%" },
      { label: "IT ordering steps cut", value: "60%" },
      { label: "Mobile Accessibility", value: "100%" }
    ],
    gradient: "from-rose-500/10 to-orange-500/10"
  }
};

export default function SolutionDetailPage() {
  const params = useParams();
  
  // Join the [...slug] catch-all parameters
  const slugArray = params.slug || [];
  const slugStr = slugArray.join("/");

  const solution = solutionsData[slugStr];

  if (!solution) {
    notFound();
  }

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  return (
    <div className="flex-1 bg-white dark:bg-zinc-955 overflow-hidden font-sans pb-16">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-24 pb-16 bg-gradient-to-b from-zinc-50 via-white to-white dark:from-zinc-950 dark:via-zinc-950 dark:to-zinc-950 border-b border-zinc-100 dark:border-zinc-900/60">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)]" />
        
        <div className={`absolute top-20 left-1/4 w-96 h-96 bg-gradient-to-tr ${solution.gradient} opacity-[0.2] rounded-full blur-3xl pointer-events-none`} />
        
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10 w-full">
          <motion.div 
            className="max-w-4xl mx-auto flex flex-col items-center text-center"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div 
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-orange-500/20 bg-orange-500/5 text-orange-600 dark:text-orange-400  font-semibold mb-6"
              variants={fadeInUp}
            >
              <Sparkles className="h-4 w-4" />
              <span>{solution.badge}</span>
            </motion.div>

            <motion.div 
              className="h-16 w-16 rounded-2xl bg-white dark:bg-zinc-900 shadow-xl border border-zinc-150 dark:border-zinc-800 flex items-center justify-center mb-6"
              variants={fadeInUp}
            >
              {solution.icon}
            </motion.div>

            <motion.h1 
              className="text-4xl sm:text-6xl font-black tracking-tight text-zinc-900 dark:text-white leading-none mb-6 uppercase"
              variants={fadeInUp}
            >
              {solution.title}
            </motion.h1>

            <motion.p 
              className="text-xl sm:text-2xl font-bold text-zinc-800 dark:text-zinc-300 leading-tight mb-6 max-w-2xl"
              variants={fadeInUp}
            >
              {solution.tagline}
            </motion.p>

            <motion.p 
              className="text-lg text-zinc-650 dark:text-zinc-400 leading-relaxed mb-8 max-w-3xl"
              variants={fadeInUp}
            >
              {solution.description}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* 2. OVERVIEW & FEATURES */}
      <section className="py-20 relative">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Narrative Column */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <span className="text-base font-bold text-orange-600 dark:text-orange-400 uppercase tracking-widest block mb-4">
                Solution Details
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white tracking-tight mb-6">
                Automating workflows with certified architectural design.
              </h2>
              
              <p className="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8 font-medium">
                {solution.detailedOverview}
              </p>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-zinc-100 dark:border-zinc-900">
                {solution.stats.map((stat, idx) => (
                  <div key={idx} className="flex flex-col group">
                    <span className="text-2xl sm:text-3xl font-black text-orange-600 dark:text-orange-400 tracking-tight transition-transform duration-200 group-hover:scale-105">
                      {stat.value}
                    </span>
                    <span className="text-[10px] sm: uppercase tracking-wider font-extrabold text-zinc-400 dark:text-zinc-500 mt-1">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Features Column */}
            <div className="lg:col-span-6 space-y-8 pl-0 lg:pl-8">
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-6 uppercase tracking-wider">Key Benefits</h3>
              <div className="space-y-6">
                {solution.features.map((feature, index) => (
                  <div key={index} className="relative flex gap-4 p-5 rounded-2xl border border-zinc-150 dark:border-zinc-800 bg-white/40 dark:bg-zinc-900/10 backdrop-blur-sm shadow-sm hover:border-orange-500/30 transition-colors duration-300">
                    <div className="shrink-0 mt-1">
                      <CheckCircle2 className="h-6 w-6 text-orange-500" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-lg text-zinc-900 dark:text-white mb-1">
                        {feature.title}
                      </h4>
                      <p className="text-zinc-605 dark:text-zinc-400  leading-relaxed">
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. CALL TO ACTION */}
      <section className="py-12 bg-white dark:bg-zinc-950 relative">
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
                Ready to Implement?
              </span>
              
              <h2 className="text-3xl sm:text-5xl font-black text-zinc-900 dark:text-white tracking-tight leading-none mb-6">
                Let&apos;s build a custom workflow engine.
              </h2>
              
              <p className="text-zinc-800 dark:text-zinc-300 text-base sm:text-lg font-semibold max-w-xl mb-10 leading-relaxed">
                Connect with our certified experts to map your migration logic.
              </p>
              
              <div>
                <Link href="/contact">
                  <Button 
                    size="lg" 
                    className="group bg-zinc-950 text-white hover:bg-zinc-900 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100 rounded-full font-bold uppercase tracking-wider  px-10 py-6 shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200"
                  >
                    <span>Request solution demo</span>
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
