"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  BarChart3,
  Compass,
  TrendingUp,
  ShieldCheck,
  Sliders,
  Database,
  Network,
  CheckCircle2,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  FolderCheck,
  Users,
  Laptop,
  Trophy,
  Briefcase,
} from "lucide-react";

const sectionFourIcons = [
  Briefcase,
  Users,
  ShieldCheck,
  Trophy,
  Compass,
  Sparkles,
  Laptop,
  FolderCheck,
];

function CapabilityGraphic({ type, image, title }) {
  if (image) {
    return (
      <div className="relative w-full h-full rounded-2xl shadow-inner overflow-hidden">
        <Image
          src={image}
          alt={title || "Capability graphic"}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover"
        />
      </div>
    );
  }

  const iconMap = {
    assessment: {
      Icon: BarChart3,
      badge: "Assessment",
      color: "from-orange-500/20 to-amber-500/20",
      accent: "text-orange-500",
    },
    roadmap: {
      Icon: Compass,
      badge: "Roadmap",
      color: "from-amber-500/20 to-orange-600/20",
      accent: "text-amber-500",
    },
    roi: {
      Icon: TrendingUp,
      badge: "ROI Growth",
      color: "from-emerald-500/20 to-teal-500/20",
      accent: "text-emerald-500",
    },
    governance: {
      Icon: ShieldCheck,
      badge: "Governance",
      color: "from-indigo-500/20 to-blue-500/20",
      accent: "text-indigo-400",
    },
    configuration: {
      Icon: Sliders,
      badge: "Configuration",
      color: "from-orange-500/20 to-rose-500/20",
      accent: "text-orange-500",
    },
    migration: {
      Icon: Database,
      badge: "Data Stream",
      color: "from-blue-500/20 to-indigo-500/20",
      accent: "text-blue-400",
    },
    integration: {
      Icon: Network,
      badge: "Integration",
      color: "from-violet-500/20 to-purple-500/20",
      accent: "text-violet-400",
    },
    qa: {
      Icon: CheckCircle2,
      badge: "QA & Audit",
      color: "from-emerald-500/20 to-green-500/20",
      accent: "text-emerald-400",
    },
  };

  const config = iconMap[type] || {
    Icon: Sparkles,
    badge: "Capability",
    color: "from-orange-500/20 to-amber-500/20",
    accent: "text-orange-500",
  };

  const IconComponent = config.Icon;

  return (
    <div
      className={`w-full h-full rounded-2xl bg-gradient-to-br ${config.color} border border-zinc-200/50 dark:border-zinc-800/60 p-4 flex flex-col items-center justify-center relative overflow-hidden backdrop-blur-sm`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(#8080800a_1px,transparent_1px)] bg-[size:12px_12px]" />
      <div
        className={`w-24 h-24 rounded-full bg-gradient-to-tr ${config.color} blur-xl opacity-60 absolute`}
      />
      <div className="relative z-10 p-4 rounded-2xl bg-white/80 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 shadow-md flex items-center justify-center mb-2">
        <IconComponent className={`h-10 w-10 ${config.accent}`} />
      </div>
      <span className="relative z-10  font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
        {config.badge}
      </span>
    </div>
  );
}

export function ServiceCapabilities({ capabilities }) {
  const [flippedCapability, setFlippedCapability] = useState(null);

  if (!capabilities || capabilities.length === 0) return null;

  return (
    <section className="py-10 md:py-24 bg-zinc-50/50 dark:bg-zinc-950/40 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808006_1px,transparent_1px),linear-gradient(to_bottom,#80808006_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-zinc-900 dark:text-white text-center mb-6 lg:mb-16 uppercase">
          Our <span className="text-orange-500">Capabilities</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {capabilities.map((item, idx) => {
            const isFlipped = flippedCapability === idx;

            return (
              <div
                key={idx}
                onClick={() =>
                  setFlippedCapability((prev) => (prev === idx ? null : idx))
                }
                className="group relative h-[350px] rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 p-6 overflow-hidden shadow-sm hover:shadow-xl hover:border-orange-500/40 transition-all duration-500 cursor-pointer flex flex-col justify-between"
              >
                <div
                  className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-orange-500 to-amber-500 transition-opacity duration-300 ${
                    isFlipped
                      ? "opacity-100"
                      : "opacity-0 group-hover:opacity-100"
                  }`}
                />

                <h3
                  className={`text-lg lg:text-xl font-bold transition-colors duration-300 z-10 text-center leading-snug mb-2 md:min-h-[56px] flex items-center justify-center ${
                    isFlipped
                      ? "text-orange-500"
                      : "text-zinc-900 dark:text-white group-hover:text-orange-500"
                  }`}
                >
                  {item.title}
                </h3>

                <div className="relative flex-1 md:mt-3 flex items-center justify-center overflow-hidden">
                  <div
                    className={`absolute inset-0 flex items-center justify-center transition-all duration-500 pointer-events-none ${
                      isFlipped
                        ? "opacity-0 scale-95"
                        : "group-hover:opacity-0 group-hover:scale-95"
                    }`}
                  >
                    <CapabilityGraphic
                      type={item.iconType}
                      image={item.image}
                      title={item.title}
                    />
                  </div>

                  <div
                    className={`absolute inset-0 flex items-center justify-center p-4 transition-all duration-500 bg-white/95 dark:bg-zinc-900/95 rounded-2xl ${
                      isFlipped
                        ? "opacity-100 pointer-events-auto"
                        : "opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto"
                    }`}
                  >
                    <p className="text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed text-center font-medium">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ServiceShowcaseTabs({
  sectionFourHeading,
  sectionFourSubheading,
  sectionFourTabs,
}) {
  const [activeTab, setActiveTab] = useState(0);

  if (!sectionFourTabs || sectionFourTabs.length === 0) return null;

  const activeTabData = sectionFourTabs[activeTab] || sectionFourTabs[0];
  const ActiveIcon =
    sectionFourIcons[activeTab % sectionFourIcons.length] || Briefcase;

  return (
    <section className="py-10 md:py-28 bg-white dark:bg-zinc-955 text-zinc-900 dark:text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808006_1px,transparent_1px),linear-gradient(to_bottom,#80808006_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] pointer-events-none" />
      <div className="absolute top-1/3 -left-40 w-[500px] h-[500px] rounded-full bg-orange-500/5 dark:bg-orange-500/10 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 -right-40 w-[500px] h-[500px] rounded-full bg-amber-500/5 dark:bg-amber-500/10 blur-[140px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10 w-full">
        {(sectionFourHeading || sectionFourSubheading) && (
          <div className="max-w-4xl mx-auto text-center mb-4 lg:mb-20">
            {sectionFourHeading && (
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-zinc-900 dark:text-white leading-tight mb-5 uppercase">
                {sectionFourHeading}
              </h2>
            )}
            {sectionFourSubheading && (
              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed font-normal max-w-3xl mx-auto">
                {sectionFourSubheading}
              </p>
            )}
          </div>
        )}

        {/* Mobile View Tab Selector Buttons */}
        <div className="flex lg:hidden overflow-x-auto snap-x snap-mandatory gap-3 pb-4 px-1 scrollbar-none -mx-2 mb-6">
          {sectionFourTabs.map((tab, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`snap-center flex-shrink-0 px-4 py-2.5 sm:px-5 sm:py-3 rounded-2xl font-bold transition-all duration-300 border text-sm sm:text-base cursor-pointer ${
                activeTab === idx
                  ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white border-transparent shadow-lg shadow-orange-500/20"
                  : "bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800"
              }`}
            >
              {tab.menuName || tab.title}
            </button>
          ))}
        </div>

        {/* Mobile View Tab Content Showcase */}
        <div className="block lg:hidden">
          <div
            key={`mobile-${activeTab}`}
            className="relative p-6 sm:p-8 rounded-3xl bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800/80 shadow-xl dark:shadow-2xl overflow-hidden flex flex-col justify-between transition-all duration-300"
          >
            <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-orange-500/5 dark:bg-orange-500/10 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-amber-500/5 dark:bg-amber-500/10 blur-3xl pointer-events-none" />
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600" />

            <div className="relative z-10">
              <div className="flex items-start gap-4 ">
                <div className="p-3.5 rounded-2xl bg-gradient-to-br from-orange-500 via-amber-500 to-orange-600 text-white shadow-xl shadow-orange-500/30 flex-shrink-0">
                  <ActiveIcon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-white tracking-tight leading-tight">
                    {activeTabData.title || activeTabData.menuName}
                  </h3>
                  <div className="w-14 h-1 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full mt-2" />
                </div>
              </div>
              <p className="text-sm sm:text-base text-zinc-650 dark:text-zinc-300 leading-relaxed font-normal">
                {activeTabData.description || activeTabData.content}
              </p>
            </div>
          </div>
        </div>

        {/* Desktop View */}
        <div className="hidden lg:grid grid-cols-12 gap-8 items-center">
          <div className="col-span-5 space-y-3">
            {sectionFourTabs.map((tab, idx) => {
              const isActive = activeTab === idx;
              const Icon =
                sectionFourIcons[idx % sectionFourIcons.length] || Briefcase;

              return (
                <button
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between group cursor-pointer ${
                    isActive
                      ? "bg-orange-500/10 dark:bg-orange-500/15 border-orange-500/50 text-zinc-900 dark:text-white shadow-md shadow-orange-500/5"
                      : "bg-zinc-50 dark:bg-zinc-900/40 border-zinc-200 dark:border-zinc-800/80 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900/80 hover:border-zinc-300 dark:hover:border-zinc-700 hover:text-zinc-900 dark:hover:text-zinc-200"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`p-3 rounded-xl transition-all duration-300 ${
                        isActive
                          ? "bg-orange-500 text-white shadow-md shadow-orange-500/30"
                          : "bg-zinc-200 dark:bg-zinc-800/60 text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-base lg:text-lg">
                      {tab.menuName || tab.title}
                    </span>
                  </div>
                  <ChevronRight
                    className={`w-5 h-5 transition-transform duration-300 ${
                      isActive
                        ? "translate-x-1 text-orange-500"
                        : "text-zinc-400 dark:text-zinc-600 group-hover:text-zinc-600 dark:group-hover:text-zinc-400"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="col-span-7 flex flex-col">
            <div
              key={`desktop-${activeTab}`}
              className="relative p-8 lg:p-11 rounded-3xl bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800/80 shadow-xl dark:shadow-2xl overflow-hidden flex flex-col justify-between"
            >
              <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-orange-500/5 dark:bg-orange-500/10 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-amber-500/5 dark:bg-amber-500/10 blur-3xl pointer-events-none" />
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600" />

              <div className="relative z-10 my-auto">
                <div className="flex items-start gap-5 mb-6">
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-orange-500 via-amber-500 to-orange-600 text-white shadow-xl shadow-orange-500/30 flex-shrink-0">
                    <ActiveIcon className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl lg:text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight leading-tight">
                      {activeTabData.title || activeTabData.menuName}
                    </h3>
                    <div className="w-16 h-1 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full mt-3" />
                  </div>
                </div>
                <p className="text-base lg:text-xl text-zinc-650 dark:text-zinc-300 leading-relaxed font-normal mb-8">
                  {activeTabData.description || activeTabData.content}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceApproachStepper({ sectionSixSteps }) {
  const [activeStep, setActiveStep] = useState(0);

  if (!sectionSixSteps || sectionSixSteps.length === 0) return null;

  return (
    <section className="py-10 md:py-24 bg-white dark:bg-zinc-955 text-zinc-900 dark:text-white relative overflow-hidden border-t border-zinc-200/50 dark:border-zinc-800/60">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808006_1px,transparent_1px),linear-gradient(to_bottom,#80808006_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] pointer-events-none" />

      <div className="mx-auto max-w-6xl px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase leading-tight mb-3 text-zinc-900 dark:text-white">
            Our <span className="text-orange-500">Approach</span>
          </h2>
          <div className="w-16 h-1 bg-orange-500 mx-auto shadow-[0_2px_10px_rgba(249,115,22,0.4)] mb-4" />
        </div>

        {/* Mobile Navigation */}
        <div className="block md:hidden w-full max-w-sm mx-auto mb-8 px-2">
          <div className="flex items-center justify-between bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-3 rounded-2xl shadow-sm">
            <button
              onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
              disabled={activeStep === 0}
              className={`p-2.5 rounded-xl transition-all cursor-pointer ${
                activeStep === 0
                  ? "opacity-30 cursor-not-allowed bg-zinc-200 dark:bg-zinc-800 text-zinc-400"
                  : "bg-orange-500 text-white shadow-md shadow-orange-500/30 active:scale-95"
              }`}
              aria-label="Previous step"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-500 text-white font-black text-base flex items-center justify-center shadow-md shadow-orange-500/20 shrink-0">
                {activeStep + 1}
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-orange-500 dark:text-orange-400">
                  Step {activeStep + 1} of {sectionSixSteps.length}
                </span>
                <span className=" font-bold text-zinc-900 dark:text-white line-clamp-1">
                  {sectionSixSteps[activeStep]?.stepTitle ||
                    sectionSixSteps[activeStep]?.title}
                </span>
              </div>
            </div>

            <button
              onClick={() =>
                setActiveStep((prev) =>
                  Math.min(sectionSixSteps.length - 1, prev + 1),
                )
              }
              disabled={activeStep === sectionSixSteps.length - 1}
              className={`p-2.5 rounded-xl transition-all cursor-pointer ${
                activeStep === sectionSixSteps.length - 1
                  ? "opacity-30 cursor-not-allowed bg-zinc-200 dark:bg-zinc-800 text-zinc-400"
                  : "bg-orange-500 text-white shadow-md shadow-orange-500/30 active:scale-95"
              }`}
              aria-label="Next step"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:block w-full max-w-3xl mx-auto mb-12 sm:mb-16 px-2">
          <div className="flex items-center justify-between relative">
            {sectionSixSteps.map((step, idx) => {
              const isActive = activeStep === idx;
              const isCompleted = activeStep > idx;

              return (
                <button
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className="group flex flex-col items-center focus:outline-none cursor-pointer select-none relative z-10"
                >
                  <div
                    className={`h-10 w-10 sm:h-12 sm:w-12 rounded-2xl border-2 transition-all duration-300 flex items-center justify-center font-bold ${
                      isActive
                        ? "border-orange-500 bg-orange-500 text-white shadow-[0_0_16px_rgba(249,115,22,0.4)] scale-110"
                        : isCompleted
                          ? "border-orange-500/60 text-orange-500 bg-orange-500/10"
                          : "border-zinc-200 dark:border-zinc-800 text-zinc-400 dark:text-zinc-600"
                    }`}
                  >
                    {idx + 1}
                  </div>
                  <span
                    className={` font-bold uppercase tracking-wider mt-3 ${
                      isActive
                        ? "text-orange-500"
                        : "text-zinc-400 dark:text-zinc-500"
                    }`}
                  >
                    {step.stepTitle || step.title || `Step ${idx + 1}`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step details display */}
        <div className="w-full max-w-3xl mx-auto p-8 rounded-3xl bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 text-center">
          <div
            key={activeStep}
            className="space-y-3 transition-all duration-300"
          >
            <span className=" font-bold uppercase tracking-widest text-orange-500 block">
              Step 0{activeStep + 1}
            </span>
            <h3 className="text-2xl font-black text-zinc-900 dark:text-white">
              {sectionSixSteps[activeStep]?.stepTitle ||
                sectionSixSteps[activeStep]?.title}
            </h3>
            <p className="text-zinc-600 dark:text-zinc-300 text-base leading-relaxed max-w-xl mx-auto">
              {sectionSixSteps[activeStep]?.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
