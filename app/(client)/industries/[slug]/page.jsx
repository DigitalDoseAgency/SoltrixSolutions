"use client";

import React from "react";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { motion } from "framer-motion";
import { 
  Landmark, 
  Building2, 
  Activity, 
  GraduationCap, 
  Factory, 
  Fuel, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles,
  ShieldCheck,
  Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";

const industriesData = {
  "financial-services-insurance": {
    title: "Financial Services & Insurance",
    badge: "Financial Core",
    icon: <Landmark className="h-10 w-10 text-emerald-500" />,
    tagline: "Secure, compliant financial operational systems.",
    description: "Automate loan approvals, claims routing, and regulatory audits with secure, low-latency records systems built to strict SEC, GDPR, and PCI-DSS compliance requirements.",
    detailedOverview: "Financial systems require high security and transaction accuracy. We configure ServiceNow platforms to automate credit evaluations and claims processing loops while maintaining auditable, role-based database records that eliminate compliance risks.",
    features: [
      {
        title: "Automated Credit & Claims Routing",
        desc: "Automated verification triggers that reduce manual loan and insurance processing timelines by 40%."
      },
      {
        title: "Audit & Regulatory Trails",
        desc: "Role-based logging and immutable database updates ensuring clean compliance audits."
      },
      {
        title: "Secure Customer Data Sync",
        desc: "High-grade tokenized connections to banking and CRM databases with complete data validation."
      }
    ],
    stats: [
      { label: "Claims Cycle Reduced", value: "-45%" },
      { label: "Audit Compliance", value: "100%" },
      { label: "Security Incidents", value: "Zero" }
    ],
    gradient: "from-emerald-500/10 to-teal-500/10"
  },
  "public-sector": {
    title: "Public Sector",
    badge: "Government Portals",
    icon: <Building2 className="h-10 w-10 text-blue-500" />,
    tagline: "Modern citizens' portals & secure state data.",
    description: "Streamline citizen requests, digitize legacy municipal files, and secure departmental communications under FEDRAMP and state-level safety guidelines.",
    detailedOverview: "Government offices deserve modern, fast citizen support. We design and build public service desks that catalog permit requests, coordinate municipal dispatches, and secure data access according to public safety standards.",
    features: [
      {
        title: "Citizen Request Portals",
        desc: "Sleek public-facing portals for license ordering, permit tracking, and issue reporting."
      },
      {
        title: "Cross-Agency Dispatch",
        desc: "Automated ticket routing between municipal divisions to accelerate response speed."
      },
      {
        title: "FEDRAMP Compliance Config",
        desc: "Platform configurations designed to meet strict security and access controls for public data."
      }
    ],
    stats: [
      { label: "Permit Wait Time", value: "-60%" },
      { label: "Citizen Satisfaction", value: "92%" },
      { label: "FEDRAMP Aligned", value: "100%" }
    ],
    gradient: "from-blue-500/10 to-indigo-500/10"
  },
  "healthcare": {
    title: "Healthcare",
    badge: "Medical Workflows",
    icon: <Activity className="h-10 w-10 text-rose-500" />,
    tagline: "HIPAA-compliant workflows & medical portals.",
    description: "Digitize patient intake loops, coordinate clinical staff scheduling, and automate supplier transactions safely under rigid HIPAA privacy regulations.",
    detailedOverview: "Patient care operations must be fast, accurate, and completely secure. We build medical support systems that integrate hospital scheduling with device supply lines, reducing administrative tasks so doctors can focus on care.",
    features: [
      {
        title: "HIPAA-Compliant Case Management",
        desc: "Role-based records encryption protecting patient health information (PHI) across all channels."
      },
      {
        title: "Device Supply Chain Automation",
        desc: "Automated ordering alerts when critical clinical items drop below minimum supply limits."
      },
      {
        title: "Clinical Service Desk",
        desc: "Central support portals for doctors and nurses to report system errors and request setup support."
      }
    ],
    stats: [
      { label: "Admin Tasks Reduced", value: "-35%" },
      { label: "HIPAA Alignment", value: "100%" },
      { label: "Device Uptime SLA", value: "99.9%" }
    ],
    gradient: "from-rose-500/10 to-orange-500/10"
  },
  "higher-education": {
    title: "Higher Education",
    badge: "Campus Ecosystem",
    icon: <GraduationCap className="h-10 w-10 text-purple-500" />,
    tagline: "Scalable student enrollment & support tracks.",
    description: "Automate student registration, manage multi-building equipment maintenance, and optimize financial aid processing loops.",
    detailedOverview: "Colleges coordinate complex student, faculty, and maintenance networks. We deploy university portals that let students order technical equipment, request housing maintenance, and contact academic advisors.",
    features: [
      {
        title: "Student Support Hubs",
        desc: "Interactive portals for advising requests, transcript orders, and tech equipment checkout."
      },
      {
        title: "Facilities & Dorm Maintenance",
        desc: "Proactive building inspection triggers and automated contractor dispatch programs."
      },
      {
        title: "Admissions Workflow Routing",
        desc: "Accelerate application reviews by automatically routing transcripts to department review heads."
      }
    ],
    stats: [
      { label: "Housing Ticket Speed", value: "2x Faster" },
      { label: "Student Portal Seats", value: "85K+" },
      { label: "Admissions Review Lag", value: "-50%" }
    ],
    gradient: "from-purple-500/10 to-pink-500/10"
  },
  "manufacturing": {
    title: "Manufacturing",
    badge: "Factory Operations",
    icon: <Factory className="h-10 w-10 text-orange-500" />,
    tagline: "Automated logistics & production tracking.",
    description: "Integrate assembly floor incidents directly into supply chain ordering, minimizing factory downtime through predictive machinery alerts.",
    detailedOverview: "Factory floors require high uptime. We connect machinery incident systems directly to supplier ordering portals, triggering parts procurement automatically when equipment diagnostics indicate failure risk.",
    features: [
      {
        title: "Predictive Equipment Alerts",
        desc: "Automate repair tickets when hardware heat or vibration metrics cross safety boundaries."
      },
      {
        title: "Supply Chain Ordering Sync",
        desc: "Automatically alert parts suppliers when production lines log hardware faults."
      },
      {
        title: "Assembly Floor Service Desk",
        desc: "Ruggedized, simple mobile incident reporting applications for floor workers."
      }
    ],
    stats: [
      { label: "Factory Downtime Cut", value: "-30%" },
      { label: "Supplier Lead Time", value: "-25%" },
      { label: "Floor Safety Compliance", value: "100%" }
    ],
    gradient: "from-orange-500/10 to-amber-500/10"
  },
  "energy-utilities": {
    title: "Energy & Utilities",
    badge: "Utility Infrastructure",
    icon: <Fuel className="h-10 w-10 text-amber-500" />,
    tagline: "High-uptime utility incident response portals.",
    description: "Coordinate field maintenance dispatches, automate grid health reports, and deploy fast citizen power/water failure tickets.",
    detailedOverview: "Grid maintenance requires immediate action. We configure ServiceNow platforms to organize emergency field dispatch dispatches, optimizing travel pathing and device delivery during power, water, or gas incidents.",
    features: [
      {
        title: "Emergency Field Dispatch",
        desc: "Automated technician scheduling and navigation planning during grid incident reports."
      },
      {
        title: "Grid Diagnostic Automation",
        desc: "Consolidate telemetry feeds from sub-stations directly into actionable operations dashboards."
      },
      {
        title: "Citizen Outage Reporting",
        desc: "High-scale, load-tested reporting forms that update interactive utility outage maps in real time."
      }
    ],
    stats: [
      { label: "Field Response Time", value: "-40%" },
      { label: "System Hydration", value: "10x Faster" },
      { label: "Dispatcher Load Cut", value: "50%" }
    ],
    gradient: "from-amber-500/10 to-yellow-500/10"
  }
};

export default function IndustryDetailPage() {
  const params = useParams();
  const slug = params.slug;

  const industry = industriesData[slug];

  if (!industry) {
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
        
        <div className={`absolute top-20 left-1/4 w-96 h-96 bg-gradient-to-tr ${industry.gradient} opacity-[0.2] rounded-full blur-3xl pointer-events-none`} />
        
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
              <span>{industry.badge}</span>
            </motion.div>

            <motion.div 
              className="h-16 w-16 rounded-2xl bg-white dark:bg-zinc-900 shadow-xl border border-zinc-150 dark:border-zinc-800 flex items-center justify-center mb-6"
              variants={fadeInUp}
            >
              {industry.icon}
            </motion.div>

            <motion.h1 
              className="text-4xl sm:text-6xl font-black tracking-tight text-zinc-900 dark:text-white leading-none mb-6 uppercase"
              variants={fadeInUp}
            >
              {industry.title}
            </motion.h1>

            <motion.p 
              className="text-xl sm:text-2xl font-bold text-zinc-800 dark:text-zinc-300 leading-tight mb-6 max-w-2xl"
              variants={fadeInUp}
            >
              {industry.tagline}
            </motion.p>

            <motion.p 
              className="text-lg text-zinc-650 dark:text-zinc-400 leading-relaxed mb-8 max-w-3xl"
              variants={fadeInUp}
            >
              {industry.description}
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
                Industry Solutions
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white tracking-tight mb-6">
                Designed for high compliance & continuous runtime.
              </h2>
              
              <p className="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8 font-medium">
                {industry.detailedOverview}
              </p>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-zinc-100 dark:border-zinc-900">
                {industry.stats.map((stat, idx) => (
                  <div key={idx} className="flex flex-col group">
                    <span className="text-2xl sm:text-3xl font-black text-orange-600 dark:text-orange-400 tracking-tight transition-transform duration-200 group-hover:scale-105">
                      {stat.value}
                    </span>
                    <span className="text-[10px] sm: uppercase tracking-wider font-extrabold text-zinc-400 dark:text-zinc-550 mt-1">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Features Column */}
            <div className="lg:col-span-6 space-y-8 pl-0 lg:pl-8">
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-6 uppercase tracking-wider">Operational Focus</h3>
              <div className="space-y-6">
                {industry.features.map((feature, index) => (
                  <div key={index} className="relative flex gap-4 p-5 rounded-2xl border border-zinc-150 dark:border-zinc-800 bg-white/40 dark:bg-zinc-900/10 backdrop-blur-sm shadow-sm hover:border-orange-500/30 transition-colors duration-300">
                    <div className="shrink-0 mt-1">
                      <CheckCircle2 className="h-6 w-6 text-orange-500" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-lg text-zinc-900 dark:text-white mb-1">
                        {feature.title}
                      </h4>
                      <p className="text-zinc-655 dark:text-zinc-400  leading-relaxed">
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
                Consult an Architect
              </span>
              
              <h2 className="text-3xl sm:text-5xl font-black text-zinc-900 dark:text-white tracking-tight leading-none mb-6">
                Let&apos;s build a compliance-ready platform.
              </h2>
              
              <p className="text-zinc-800 dark:text-zinc-300 text-base sm:text-lg font-semibold max-w-xl mb-10 leading-relaxed">
                Connect with our certified architects to design your compliance system map.
              </p>
              
              <div>
                <Link href="/contact">
                  <Button 
                    size="lg" 
                    className="group bg-zinc-950 text-white hover:bg-zinc-900 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100 rounded-full font-bold uppercase tracking-wider  px-10 py-6 shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200"
                  >
                    <span>Connect with industry lead</span>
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
