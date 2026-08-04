"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

export function ServiceShowcaseTabs({
  sectionFourHeading,
  sectionFourSubheading,
  sectionFourTabs,
}) {
  const [activeTab, setActiveTab] = useState(0);

  if (!sectionFourTabs || sectionFourTabs.length === 0) return null;

  const activeTabData = sectionFourTabs[activeTab] || sectionFourTabs[0];

  return (
    <section className="py-10 md:py-28 bg-white dark:bg-zinc-955 text-zinc-900 dark:text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808006_1px,transparent_1px),linear-gradient(to_bottom,#80808006_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] pointer-events-none" />
      <div className="absolute top-1/3 -left-40 w-[500px] h-[500px] rounded-full bg-orange-500/5 dark:bg-orange-500/10 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 -right-40 w-[500px] h-[500px] rounded-full bg-amber-500/5 dark:bg-amber-500/10 blur-[140px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10 w-full">
        {(sectionFourHeading || sectionFourSubheading) && (
          <div className="max-w-4xl mx-auto text-center mb-8 lg:mb-16">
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
              {tab.title}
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
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-white tracking-tight leading-tight">
                  {activeTabData.title}
                </h3>
                <div className="w-14 h-1 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full mt-2 mb-4" />
              </div>
              <p className="text-sm sm:text-base text-zinc-650 dark:text-zinc-300 leading-relaxed font-normal">
                {activeTabData.description}
              </p>
              {activeTabData.image && (
                <div className="relative w-full h-52 sm:h-64 rounded-2xl overflow-hidden mt-6 border border-zinc-200 dark:border-zinc-800 shadow-md">
                  <Image
                    src={activeTabData.image}
                    alt={activeTabData.title || "Tab image"}
                    fill
                    className="object-cover"
                    sizes="100vw"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Desktop View */}
        <div className="hidden lg:grid grid-cols-12 gap-8 items-stretch">
          <div className="col-span-5 space-y-3 my-auto">
            {sectionFourTabs.map((tab, idx) => {
              const isActive = activeTab === idx;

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
                  <span className="font-bold text-base lg:text-lg">
                    {tab.title}
                  </span>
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
              className="relative p-8 lg:p-10 rounded-3xl bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800/80 shadow-xl dark:shadow-2xl overflow-hidden flex flex-col justify-between h-full"
            >
              <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-orange-500/5 dark:bg-orange-500/10 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-amber-500/5 dark:bg-amber-500/10 blur-3xl pointer-events-none" />
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600" />

              <div className="relative z-10 flex flex-col justify-between h-full">
                <div>
                  <h3 className="text-2xl lg:text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight leading-tight">
                    {activeTabData.title}
                  </h3>
                  <div className="w-16 h-1 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full mt-3 mb-5" />
                  <p className="text-base lg:text-lg text-zinc-650 dark:text-zinc-300 leading-relaxed font-normal">
                    {activeTabData.description}
                  </p>
                </div>
                {activeTabData.image && (
                  <div className="relative w-full h-64 lg:h-72 rounded-2xl overflow-hidden mt-6 border border-zinc-200 dark:border-zinc-800 shadow-md">
                    <Image
                      src={activeTabData.image}
                      alt={activeTabData.title || "Tab visual"}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServiceShowcaseTabs;
