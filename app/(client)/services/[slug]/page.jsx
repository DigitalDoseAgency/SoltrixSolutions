"use client";

import React from "react";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { motion } from "framer-motion";
import { 
  Compass, 
  GitBranch, 
  HeartHandshake, 
  Cpu, 
  Wrench, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles,
  Zap,
  ShieldCheck,
  Code
} from "lucide-react";
import { Button } from "@/components/ui/button";

const servicesData = {
  "consulting-strategy": {
    title: "Consulting & Strategy",
    badge: "Strategic Advisory",
    icon: <Compass className="h-10 w-10 text-orange-500" />,
    tagline: "Bypass standard platform pitfalls with certified ServiceNow architects.",
    description: "Strategic IT roadmap planning and platform advisory. We analyze your current state, map dependencies, and design low-risk pathing to modern, high-performance operations.",
    detailedOverview: "Enterprise platforms are only as good as the strategy behind them. Without a clear dependency map and governance framework, custom configuration debt can stall upgrades and degrade user experience. We partner with your leadership to define an architecturally precise roadmap that aligns technical execution to core business outcomes.",
    features: [
      {
        title: "Dependency Mapping",
        desc: "Discover conflict points and legacy script dependencies before making any platform alterations."
      },
      {
        title: "Architecture & Roadmap Design",
        desc: "Create a long-term scaling blueprint tailored to high transaction volumes and clean upgrades."
      },
      {
        title: "Platform Governance",
        desc: "Establish practical structures and code quality rules to minimize custom technical debt."
      }
    ],
    stats: [
      { label: "ServiceNow Expertise", value: "18+ Yrs" },
      { label: "Strategic Alignment", value: "100%" },
      { label: "Average Upgrade Risk", value: "<1%" }
    ],
    gradient: "from-orange-500/10 to-amber-500/10"
  },
  "implementation-integration": {
    title: "Implementation & Integration",
    badge: "Platform Deployment",
    icon: <GitBranch className="h-10 w-10 text-blue-500" />,
    tagline: "Turn fragmented enterprise tools into a single, unified system of record.",
    description: "Seamless platform deployment and system integrations. We bridge ServiceNow with your legacy systems, ensuring clean data pathways and lightning-fast queries.",
    detailedOverview: "Siloed data slows down operations and introduces compliance risks. Our integration specialists build robust, secure, and performant data bridges using standard APIs and middleware, transforming your disconnected tools into a cohesive enterprise ecosystem with zero workflow disruption.",
    features: [
      {
        title: "Legacy Database Migrations",
        desc: "Secure end-to-end migrations that preserve complex data relationships and system history."
      },
      {
        title: "API & Middleware Configuration",
        desc: "Standardized, highly optimized connections to third-party services and hybrid cloud environments."
      },
      {
        title: "Service Portal Customization",
        desc: "Consumer-grade interfaces customized to your brand, making ordering and support intuitive."
      }
    ],
    stats: [
      { label: "End Users Migrated", value: "70K+" },
      { label: "Integration Success", value: "99%" },
      { label: "API Query Optimization", value: "10x Faster" }
    ],
    gradient: "from-blue-500/10 to-indigo-500/10"
  },
  "post-go-live-support": {
    title: "Post go-live Support",
    badge: "Continuous Operations",
    icon: <HeartHandshake className="h-10 w-10 text-emerald-500" />,
    tagline: "Rest easy knowing certified experts are standing by to keep operations clean.",
    description: "Ongoing maintenance, troubleshooting, and support to protect user continuity. We ensure your platforms remain optimized, fully audited, and stable post-deployment.",
    detailedOverview: "Going live is just the beginning. To maintain platform performance and ensure rapid user adoption, systems require continuous tuning, security audits, and quick responses to updates. Our support teams act as an extension of your company, providing proactive administration and immediate issue resolution.",
    features: [
      {
        title: "24/7 Monitoring & Audits",
        desc: "Proactive log scanning and instance health checks to address performance issues early."
      },
      {
        title: "Script & Conflict Resolution",
        desc: "Fast debugging and hotfixes to resolve conflicts arising from platform version upgrades."
      },
      {
        title: "Ongoing Feature Enhancements",
        desc: "Agile configuration adjustments and report additions to match evolving business demands."
      }
    ],
    stats: [
      { label: "Platform Uptime", value: "99.9%" },
      { label: "Response SLAs Met", value: "100%" },
      { label: "Support Satisfaction", value: "98.7%" }
    ],
    gradient: "from-emerald-500/10 to-teal-500/10"
  },
  "ai-workflow-automation": {
    title: "AI Workflow Automation",
    badge: "Intelligent Automation",
    icon: <Cpu className="h-10 w-10 text-purple-500" />,
    tagline: "Automate manual complexity to unlock massive team productivity.",
    description: "Intelligent business process automation and AI solutions. We leverage ServiceNow App Engine and advanced triggers to replace manual legal, IT, and HR routing.",
    detailedOverview: "Manual approvals and routing are the primary bottlenecks of enterprise speed. By embedding artificial intelligence and low-code automated workflows directly into your operational systems, we help teams bypass administrative friction, saving hours of manual labor every week.",
    features: [
      {
        title: "Automated Approvals & Routing",
        desc: "Intelligent routing that analyzes ticket text and metadata to bypass manual triaging."
      },
      {
        title: "App Engine Rapid Development",
        desc: "Build and deploy secure, tailored business applications in half the traditional lifecycle."
      },
      {
        title: "Virtual Agent Integrations",
        desc: "AI-driven self-service conversational bots that resolve standard tier-1 requests instantly."
      }
    ],
    stats: [
      { label: "Manual Steps Eliminated", value: "80%" },
      { label: "App Delivery Speed", value: "2x Faster" },
      { label: "End-User Satisfaction", value: "94%" }
    ],
    gradient: "from-purple-500/10 to-pink-500/10"
  },
  "rework": {
    title: "Rework & Rescue",
    badge: "Platform Cleanup",
    icon: <Wrench className="h-10 w-10 text-rose-500" />,
    tagline: "Rescue stalled projects and restore clean, scalable architecture.",
    description: "Re-architecting legacy setups and rescue operations. When an enterprise implementation stalls or breaks under custom code debt, we step in to rescue it.",
    detailedOverview: "Failed upgrades or overly complex configurations can paralyze critical business systems. We specialize in stepping into stalled or broken ServiceNow instances, conducting an emergency audit, separating core processes from custom code conflicts, and putting upgrades back on track with strict sandbox validation.",
    features: [
      {
        title: "Upgrade & Version Rescue",
        desc: "Identify and resolve upgrade blocks to successfully migrate stuck systems to the latest release."
      },
      {
        title: "Technical Debt Remediation",
        desc: "Refactor legacy, bloated client scripts and business rules to leverage out-of-the-box configurations."
      },
      {
        title: "Codebase Handover Audit",
        desc: "Detailed documentation of instance cleanup, ensuring complete ownership is transferred to your team."
      }
    ],
    stats: [
      { label: "Upgrade Success Rate", value: "99%" },
      { label: "Cleanup Delivery Speed", value: "10 Days Early" },
      { label: "Custom Code Reduced", value: "60%" }
    ],
    gradient: "from-rose-500/10 to-orange-500/10"
  }
};

export default function ServiceDetailPage() {
  const params = useParams();
  const slug = params.slug;

  const service = servicesData[slug];

  if (!service) {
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
        {/* Animated background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)]" />
        
        {/* Ambient glow blobs */}
        <div className={`absolute top-20 left-1/4 w-96 h-96 bg-gradient-to-tr ${service.gradient} opacity-[0.2] rounded-full blur-3xl pointer-events-none`} />
        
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
              <span>{service.badge}</span>
            </motion.div>

            <motion.div 
              className="h-16 w-16 rounded-2xl bg-white dark:bg-zinc-900 shadow-xl border border-zinc-150 dark:border-zinc-800 flex items-center justify-center mb-6"
              variants={fadeInUp}
            >
              {service.icon}
            </motion.div>

            <motion.h1 
              className="text-4xl sm:text-6xl font-black tracking-tight text-zinc-900 dark:text-white leading-none mb-6 uppercase"
              variants={fadeInUp}
            >
              {service.title}
            </motion.h1>

            <motion.p 
              className="text-xl sm:text-2xl font-bold text-zinc-800 dark:text-zinc-300 leading-tight mb-6 max-w-2xl"
              variants={fadeInUp}
            >
              {service.tagline}
            </motion.p>

            <motion.p 
              className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8 max-w-3xl"
              variants={fadeInUp}
            >
              {service.description}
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
                Service Overview
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white tracking-tight mb-6 animate-pulse-slow">
                Why enterprise architecture requires certified precision.
              </h2>
              
              <p className="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8 font-medium">
                {service.detailedOverview}
              </p>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-zinc-100 dark:border-zinc-900">
                {service.stats.map((stat, idx) => (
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
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-6 uppercase tracking-wider">Key Focus Areas</h3>
              <div className="space-y-6">
                {service.features.map((feature, index) => (
                  <div key={index} className="relative flex gap-4 p-5 rounded-2xl border border-zinc-150 dark:border-zinc-800 bg-white/40 dark:bg-zinc-900/10 backdrop-blur-sm shadow-sm hover:border-orange-500/30 transition-colors duration-300">
                    <div className="shrink-0 mt-1">
                      <CheckCircle2 className="h-6 w-6 text-orange-500" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-lg text-zinc-900 dark:text-white mb-1">
                        {feature.title}
                      </h4>
                      <p className="text-zinc-600 dark:text-zinc-400  leading-relaxed">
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
                Ready to Optimize?
              </span>
              
              <h2 className="text-3xl sm:text-5xl font-black text-zinc-900 dark:text-white tracking-tight leading-none mb-6">
                Let&apos;s architect a high-performance solution.
              </h2>
              
              <p className="text-zinc-800 dark:text-zinc-300 text-base sm:text-lg font-semibold max-w-xl mb-10 leading-relaxed">
                Connect with our team to solve your platform complexities.
              </p>
              
              <div>
                <Link href="/contact">
                  <Button 
                    size="lg" 
                    className="group bg-zinc-950 text-white hover:bg-zinc-900 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100 rounded-full font-bold uppercase tracking-wider  px-10 py-6 shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200"
                  >
                    <span>Request a consultation</span>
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
