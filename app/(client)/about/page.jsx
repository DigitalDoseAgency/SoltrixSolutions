import React from "react";
import Link from "next/link";
import Image from "next/image";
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
import HowWeWorkStepper from "@/components/client/about/HowWeWorkStepper";
import { getAllTeamMembersAction } from "@/actions/companyDetails";
import { getAboutPageCMSAction } from "@/actions/cms";

export default async function AboutPage() {
  let cmsData = null;
  try {
    const cmsRes = await getAboutPageCMSAction();
    if (cmsRes?.success && cmsRes?.data) {
      cmsData = cmsRes.data;
    }
  } catch (err) {
    console.error("Error fetching CMS data in AboutPage:", err);
  }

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

  const defaultMissionCards = [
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

  const missionIcons = [
    <Compass key="1" className="h-6 w-6 text-orange-500" />,
    <Cpu key="2" className="h-6 w-6 text-indigo-500" />,
    <BookOpen key="3" className="h-6 w-6 text-emerald-500" />,
  ];
  const missionGradients = [
    "from-orange-500/10 to-amber-500/10",
    "from-indigo-500/10 to-blue-500/10",
    "from-emerald-500/10 to-teal-500/10",
  ];

  const missionCards =
    Array.isArray(cmsData?.missionSteps) && cmsData.missionSteps.length > 0
      ? cmsData.missionSteps.map((step, idx) => ({
          title:
            step.title || defaultMissionCards[idx]?.title || `Step ${idx + 1}`,
          description:
            step.description || defaultMissionCards[idx]?.description || "",
          icon: missionIcons[idx % missionIcons.length],
          gradient: missionGradients[idx % missionGradients.length],
        }))
      : defaultMissionCards;

  // const fallbackTeam = [
  //   {
  //     name: "Raghu Nandan",
  //     role: "President",
  //     initials: "RN",
  //     image:
  //       "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=256&h=256&q=80",
  //     color: "from-orange-500 to-amber-500",
  //     socials: { linkedin: "#", twitter: "#" },
  //     bio: "Experienced executive leading Soltrix strategic direction and client relationship success across enterprises.",
  //   },
  //   {
  //     name: "Kalyan Pamula",
  //     role: "Lead Developer",
  //     initials: "KP",
  //     image:
  //       "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&h=256&q=80",
  //     color: "from-blue-500 to-indigo-500",
  //     socials: { linkedin: "#", twitter: "#" },
  //     bio: "Full-stack engineer crafting high-performance, automated solutions with precision and scalable code.",
  //   },
  //   {
  //     name: "Dr. Mohan Venkataramana",
  //     role: "CTO",
  //     initials: "MV",
  //     image:
  //       "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=256&h=256&q=80",
  //     color: "from-purple-500 to-pink-500",
  //     socials: { linkedin: "#", twitter: "#" },
  //     bio: "Architecting complex technical ecosystems and guiding long-term digital transformation strategies.",
  //   },
  //   {
  //     name: "Gary Dockham",
  //     role: "VP of BD",
  //     initials: "GD",
  //     image:
  //       "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=256&h=256&q=80",
  //     color: "from-teal-500 to-emerald-500",
  //     socials: { linkedin: "#", twitter: "#" },
  //     bio: "Driving business growth and alignment through strategic partnerships and enterprise relationship development.",
  //   },
  //   {
  //     name: "Waleed Salha",
  //     role: "PPM Solutions Architect",
  //     initials: "WS",
  //     image:
  //       "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&h=256&q=80",
  //     color: "from-rose-500 to-orange-500",
  //     socials: { linkedin: "#", twitter: "#" },
  //     bio: "Designing intelligent portfolio management frameworks that align operations with business goals.",
  //   },
  //   {
  //     name: "Cesar Camacho",
  //     role: "Account Sales",
  //     initials: "CC",
  //     image:
  //       "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=256&h=256&q=80",
  //     color: "from-cyan-500 to-blue-500",
  //     socials: { linkedin: "#", twitter: "#" },
  //     bio: "Fostering client success by aligning Soltrix capabilities with unique enterprise operational needs.",
  //   },
  // ];

  let team = [];
  try {
    const res = await getAllTeamMembersAction();
    if (res?.success && Array.isArray(res?.data) && res.data.length > 0) {
      const colorGradients = [
        "from-orange-500 to-amber-500",
        "from-blue-500 to-indigo-500",
        "from-purple-500 to-pink-500",
        "from-teal-500 to-emerald-500",
        "from-rose-500 to-orange-500",
        "from-cyan-500 to-blue-500",
      ];
      team = res.data.map((member, idx) => {
        const nameStr = member.name || "Team Member";
        const initials = nameStr
          .split(" ")
          .filter(Boolean)
          .map((n) => n[0])
          .join("")
          .toUpperCase()
          .slice(0, 2);

        return {
          ...member,
          name: nameStr,
          role: member.role || "Team Member",
          bio: member.bio || "",
          image: member.image || member.avatar || "",
          initials: initials || "ST",
          color: member.color || colorGradients[idx % colorGradients.length],
        };
      });
    }
  } catch (err) {
    console.error("Error fetching team from database in AboutPage:", err);
  }

  return (
    <div className="flex-1 bg-white dark:bg-zinc-950 overflow-hidden font-sans">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[100vh] flex items-center pt-26 bg-gradient-to-b from-zinc-50 via-white to-white dark:from-zinc-950 dark:via-zinc-950 dark:to-zinc-950 ">
        {/* Animated background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)]" />

        {/* Ambient glow blobs */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl dark:bg-orange-500/5 pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl dark:bg-indigo-500/5 pointer-events-none" />

        <div className="mx-auto px-6 lg:px-12 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-zinc-900 dark:text-white leading-none mb-6">
                {cmsData?.aboutHeroHeading ? (
                  cmsData.aboutHeroHeading
                ) : (
                  <>
                    We help enterprises <br className="hidden sm:inline" />
                    <span className="bg-gradient-to-r from-orange-600 via-amber-500 to-orange-400 bg-clip-text text-transparent">
                      transition workflows
                    </span>{" "}
                    <br className="hidden sm:inline" />
                    at scale.
                  </>
                )}
              </h1>

              <p className="text-lg text-zinc-650 dark:text-zinc-400 leading-relaxed mb-8 max-w-2xl">
                {cmsData?.aboutHeroSubheading ||
                  "We've seamlessly upgraded platform architectures for over 70,000 end-users. Now we help businesses replace IT complexity with operational clarity built on battle-tested engineering, not theoretical roadmaps."}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-zinc-950 text-white hover:bg-zinc-900 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100 rounded-2xl px-8 py-6 text-base font-bold shadow-lg"
                  >
                    <span>Get in touch</span>
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Abstract Visual Element */}
            <div className="lg:col-span-5 relative w-full h-[400px] flex items-center justify-center">
              <div className="absolute w-[320px] h-[320px] sm:w-[380px] sm:h-[380px] rounded-[48px] bg-gradient-to-tr from-orange-500/10 to-indigo-500/10 border border-zinc-200/50 dark:border-zinc-800/50 backdrop-blur-sm shadow-2xl overflow-hidden flex items-center justify-center">
                {/* Visual workflow loop mockup */}
                <div className="relative w-full h-full p-8 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <div className="p-3.5 rounded-2xl bg-white dark:bg-zinc-900 shadow-md border border-zinc-100 dark:border-zinc-800 text-orange-500">
                      <Database className="h-6 w-6" />
                    </div>
                    <div className="p-3.5 rounded-2xl bg-white dark:bg-zinc-900 shadow-md border border-zinc-100 dark:border-zinc-800 text-indigo-500">
                      <Workflow className="h-6 w-6" />
                    </div>
                  </div>

                  {/* Connecting lines SVG decoration */}
                  <svg
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    style={{ zIndex: -1 }}
                  >
                    <path
                      d="M 60,60 C 120,60 120,320 320,320"
                      fill="none"
                      stroke="url(#line-grad-1)"
                      strokeWidth="3"
                      strokeDasharray="6 6"
                    />
                    <path
                      d="M 320,60 C 200,60 200,320 60,320"
                      fill="none"
                      stroke="url(#line-grad-2)"
                      strokeWidth="2.5"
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
                  <div className="self-center p-6 rounded-3xl bg-white dark:bg-zinc-900 shadow-xl border border-zinc-150 dark:border-zinc-800 flex flex-col items-center gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-orange-500 animate-ping" />
                    <span className=" font-black tracking-wider text-zinc-400 dark:text-zinc-500 uppercase">
                      SOLTRIX SOLUTION
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="p-3.5 rounded-2xl bg-white dark:bg-zinc-900 shadow-md border border-zinc-100 dark:border-zinc-800 text-emerald-500">
                      <GitBranch className="h-6 w-6" />
                    </div>
                    <div className="p-3.5 rounded-2xl bg-white dark:bg-zinc-900 shadow-md border border-zinc-100 dark:border-zinc-800 text-amber-500">
                      <Layers className="h-6 w-6" />
                    </div>
                  </div>
                </div>
              </div>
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
                {cmsData?.aboutTitle}
              </h2>

              <div className="space-y-6 text-zinc-655 dark:text-zinc-400  leading-relaxed font-medium text-lg">
                <p>{cmsData?.aboutParagraph1}</p>
                <p>{cmsData?.aboutParagraph2}</p>
              </div>

              {/* Stats Counters Row */}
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

            {/* Right Visual Timeline Column */}
            <div className="lg:col-span-5 relative pl-8 lg:pl-12 border-none my-auto">
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-8 pl-4">
                Our Partner Roster
              </h3>
              <div className="space-y-8 pl-4 ">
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
                    {/* Glowing Timeline Node */}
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
      <section className="py-18">
        <div className="mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-lg font-bold text-orange-500 uppercase tracking-widest block mb-2">
              Our Mission
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              What We Stand For
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
            {missionCards.map((card, idx) => (
              <div
                key={idx}
                className="group relative pt-8 hover:border-t  hover:border-orange-500 transition-colors duration-300"
              >
                <div className="absolute right-0 top-4 text-6xl font-black  select-none group-hover:text-orange-600 transition-colors duration-300">
                  0{idx + 1}
                </div>

                <div className="flex items-center gap-3.5 mb-4">
                  <div
                    className={`h-10 w-10 rounded-xl bg-gradient-to-tr ${card.gradient} flex items-center justify-center border border-[${card.gradient}] group-hover:scale-105 transition-transform duration-300 text-zinc-200`}
                  >
                    {card.icon}
                  </div>
                  <h3 className="text-2xl font-bold  group-hover:text-orange-500 transition-colors duration-250">
                    {card.title}
                  </h3>
                </div>

                <p className="text-lg text-zinc-600 hover:text-black sm:text-base leading-relaxed font-medium px-4">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW WE WORK (CLIENT INTERACTIVE STEPPER) */}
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

          <HowWeWorkStepper steps={steps} />
        </div>
      </section>

      {/* 5. MEET OUR EXPERTS */}
      <section className="py-18 bg-white dark:bg-zinc-950">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
              <span className="text-orange-500">Our</span> Team
            </h2>
            <div className="w-40 h-1 bg-orange-500 mt-4 mx-auto" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-12">
            {team.map((member, idx) => (
              <div
                key={idx}
                className="group flex flex-col items-center text-center relative"
              >
                <div className="w-full max-w-[280px] aspect-square relative bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-md overflow-hidden flex flex-col justify-between">
                  <div className="flex-1 overflow-hidden relative">
                    {member.image ? (
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        unoptimized
                        className="object-cover filter transition-all duration-500 select-none pointer-events-none"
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
                  <div className="w-full h-2 bg-orange-500 shrink-0" />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-zinc-900 dark:text-white transition-colors duration-250">
                  {member.name}
                </h3>
                <p className="mt-1 font-bold text-orange-500 uppercase tracking-wider">
                  {member.role}
                </p>

                <p className="mt-4 text-zinc-655 dark:text-zinc-400  leading-relaxed max-w-[280px]">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION */}
      <section className="py-10 sm:py-14 relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="rounded-[2rem] sm:rounded-[2.5rem] border border-orange-200/70 dark:border-zinc-800/80 shadow-xl p-6 sm:py-10 sm:px-12 lg:py-12 lg:px-16 text-center relative overflow-hidden bg-gradient-to-br from-orange-100/50 via-white to-amber-100/30 dark:from-zinc-900 dark:via-zinc-950 dark:to-zinc-900 backdrop-blur-xl">
            {/* Static Top Accent Gradient Line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-80" />

            {/* Static Background Soft Blurs */}
            <div className="absolute -top-16 -right-16 w-72 h-72 bg-orange-500/10 dark:bg-orange-500/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-72 h-72 bg-amber-500/10 dark:bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

            {/* Static Geometric Corner Vector Arcs (No Grid) */}
            <svg
              className="absolute -top-10 -left-10 w-48 h-48 text-orange-500/10 dark:text-orange-500/15 pointer-events-none"
              viewBox="0 0 200 200"
              fill="none"
            >
              <circle
                cx="0"
                cy="0"
                r="140"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <circle
                cx="0"
                cy="0"
                r="90"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>
            <svg
              className="absolute -bottom-10 -right-10 w-48 h-48 text-orange-500/10 dark:text-orange-500/15 pointer-events-none"
              viewBox="0 0 200 200"
              fill="none"
            >
              <circle
                cx="200"
                cy="200"
                r="140"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <circle
                cx="200"
                cy="200"
                r="90"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>

            <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
              {/* Static Live Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-widest text-orange-600 dark:text-orange-400 bg-orange-500/10 border border-orange-500/20 mb-4 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-orange-500" />
                Career Opportunities
              </div>

              {/* Unique Gradient Headline */}
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-zinc-900 dark:text-white tracking-tight leading-[1.15] mb-4">
                Join us in building <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 bg-clip-text text-transparent">
                  workflows that perform.
                </span>
              </h2>

              {/* Subtitle */}
              <p className="text-zinc-600 dark:text-zinc-400  font-medium max-w-xl mb-6 leading-relaxed">
                Work on large-scale infrastructure systems that solve real-world
                enterprise problems with an engineering-first team.
              </p>

              {/* Culture / Benefit Feature Pills */}
              <div className="flex flex-wrap items-center justify-center gap-2.5 mb-7">
                <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/80 dark:bg-zinc-900/80 border border-zinc-200/80 dark:border-zinc-800/80  font-bold text-zinc-700 dark:text-zinc-300 shadow-sm">
                  <span className="text-orange-500">⚡</span> Remote-First
                  Culture
                </div>
                <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/80 dark:bg-zinc-900/80 border border-zinc-200/80 dark:border-zinc-800/80  font-bold text-zinc-700 dark:text-zinc-300 shadow-sm">
                  <span className="text-orange-500">🚀</span> Enterprise Scale
                </div>
                <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/80 dark:bg-zinc-900/80 border border-zinc-200/80 dark:border-zinc-800/80  font-bold text-zinc-700 dark:text-zinc-300 shadow-sm">
                  <span className="text-orange-500">💡</span> High Ownership
                </div>
              </div>

              {/* CTA Action Button */}
              <div>
                <Link href="/contact">
                  <Button
                    size="lg"
                    className="group bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-full font-bold uppercase tracking-wider px-8 py-5 shadow-xl shadow-orange-500/25 hover:shadow-2xl hover:shadow-orange-500/35 hover:scale-105 active:scale-95 transition-all duration-200"
                  >
                    <span>Apply Now</span>
                    <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1.5 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
