import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  TrendingUp,
  Zap,
  CheckCircle2,
} from "lucide-react";
import solutionsData from "../_data/solution.json";
import { SolutionRowGraphic } from "@/components/client/solution/SolutionRowGraphic";
import {
  SolutionHeroSlider,
  SolutionTabsShowcase,
  SolutionStepProcess,
  SolutionFAQAccordion,
} from "@/components/client/solution/SolutionInteractiveSections";

export default async function SolutionDetailPage({ params }) {
  const resolvedParams = await params;
  const slugArray = resolvedParams?.slug || [];
  const slugStr = Array.isArray(slugArray) ? slugArray.join("/") : slugArray;

  const data = solutionsData[slugStr];

  if (!data) {
    notFound();
  }

  // Theme Gradients mapping for Section 3 features
  const titleGradients = [
    "from-orange-500 via-amber-500 to-orange-600",
    "from-orange-500 via-amber-500 to-orange-600",
    "from-orange-500 via-amber-500 to-orange-600",
    "from-orange-500 via-amber-500 to-orange-600",
  ];

  const svgGradients = [
    { stop1: "#f97316", stop2: "#f59e0b" },
    { stop1: "#f97316", stop2: "#f59e0b" },
    { stop1: "#f97316", stop2: "#f59e0b" },
    { stop1: "#f97316", stop2: "#f59e0b" },
  ];

  return (
    <div className="flex-1 bg-white dark:bg-zinc-955 overflow-hidden font-sans">
      {/* 1. HERO SECTION (WITH CLIENT SLIDER LEAF) */}
      <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 bg-zinc-50 dark:bg-zinc-950/80 border-b border-zinc-200/60 dark:border-zinc-850">
        <div className="absolute inset-0 bg-[radial-gradient(#8080800a_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Hero Slider */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <SolutionHeroSlider slides={data.hero?.slides || data.slides || []} />
            </div>

            {/* Right Column: Hero Graphic */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <div className="relative w-full max-w-[460px] aspect-[4/3] rounded-3xl bg-zinc-900 border border-zinc-800 shadow-2xl p-6 overflow-hidden flex flex-col justify-between group">
                <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/10 via-transparent to-transparent pointer-events-none" />
                <div className="flex items-center justify-between border-b border-zinc-800 pb-4 z-10">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-orange-500 animate-pulse" />
                    <span className=" font-bold text-zinc-400 uppercase tracking-widest">Live Engine</span>
                  </div>
                  <span className=" font-bold text-orange-400 uppercase tracking-wider">v4.8 Ready</span>
                </div>

                <div className="space-y-4 my-auto py-6 z-10">
                  <div className="h-4 w-3/4 rounded bg-zinc-800" />
                  <div className="h-3 w-1/2 rounded bg-zinc-800/80" />
                  <div className="h-10 w-full rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center px-4 justify-between">
                    <span className=" font-bold text-orange-400">Automated Pipeline</span>
                    <span className=" font-bold text-emerald-400">Active</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-zinc-500 text-xs border-t border-zinc-800/80 pt-4 z-10">
                  <span>Soltrix Core</span>
                  <span>100% Continuity</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS SECTION */}
      {data.stats && data.stats.length > 0 && (
        <section className="py-12 bg-white dark:bg-zinc-955 border-b border-zinc-150 dark:border-zinc-900">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {data.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="group relative p-8 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/30 border border-zinc-200/80 dark:border-zinc-800/80 hover:border-orange-500/40 transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-4">
                    {idx === 0 && <TrendingUp className="h-6 w-6 text-orange-500" />}
                    {idx === 1 && <Zap className="h-6 w-6 text-amber-500" />}
                    {idx === 2 && <CheckCircle2 className="h-6 w-6 text-emerald-500" />}
                    <span className=" font-black text-zinc-300 dark:text-zinc-700">0{idx + 1}</span>
                  </div>
                  <div>
                    <h3 className="text-4xl font-extrabold text-zinc-900 dark:text-white tracking-tight mb-2 group-hover:text-orange-500 transition-colors">
                      {stat.value}
                    </h3>
                    <p className="text-zinc-600 dark:text-zinc-400 font-bold uppercase tracking-wider">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. DETAILED FEATURES ROW */}
      {data.sectionThree && data.sectionThree.features && (
        <section id="overview-details" className="py-12 md:py-18 dark:bg-zinc-955">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="space-y-12 sm:space-y-16 lg:space-y-24">
              {data.sectionThree.features.map((feature, idx) => {
                const isEven = idx % 2 === 0;

                return (
                  <div
                    key={idx}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center"
                  >
                    <div
                      className={`lg:col-span-7 space-y-6 ${
                        isEven ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <span className="text-orange-500 font-extrabold uppercase tracking-widest block">
                        Feature 0{idx + 1}
                      </span>
                      <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white tracking-tight leading-tight">
                        {feature.title}
                      </h2>
                      <p className="text-zinc-655 dark:text-zinc-400 text-lg leading-relaxed font-medium">
                        {feature.description}
                      </p>
                    </div>

                    <div
                      className={`lg:col-span-5 flex justify-center items-center ${
                        isEven ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <SolutionRowGraphic
                        type={feature.graphicType}
                        index={idx}
                        titleGradients={titleGradients}
                        svgGradients={svgGradients[idx % svgGradients.length]}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 4. SHOWCASE TABS SECTION (CLIENT LEAF) */}
      {data.sectionFour && data.sectionFour.tabs && (
        <SolutionTabsShowcase
          tabs={data.sectionFour.tabs}
          sectionFourHeading={data.sectionFour.heading}
          sectionFourSubheading={data.sectionFour.subheading}
          slugStr={slugStr}
        />
      )}

      {/* 5. STEP PROCESS FLOW SECTION (CLIENT LEAF) */}
      {data.sectionSix && data.sectionSix.steps && (
        <SolutionStepProcess steps={data.sectionSix.steps} slugStr={slugStr} />
      )}

      {/* 6. FAQ ACCORDION SECTION (CLIENT LEAF) */}
      {data.faqs && data.faqs.length > 0 && (
        <SolutionFAQAccordion faqs={data.faqs} />
      )}

      {/* 7. CTA BANNER SECTION */}
      <section className="py-12 md:py-18 dark:bg-zinc-955">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="rounded-[40px] bg-zinc-900 border border-zinc-800 p-8 sm:p-16 text-center relative overflow-hidden shadow-2xl">
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
              <span className="uppercase tracking-widest font-black text-orange-500 block mb-4">
                Get Started
              </span>

              <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight leading-none mb-6">
                Ready to deploy {data.hero?.title || data.slides?.[0]?.title || "this solution"}?
              </h2>

              <p className="text-zinc-400 text-lg font-medium max-w-xl mb-10 leading-relaxed">
                Connect with our implementation team to tailor this architecture to your business.
              </p>

              <div>
                <Link href="/contact">
                  <Button
                    size="lg"
                    className="bg-orange-500 hover:bg-orange-600 text-white rounded-full font-bold uppercase tracking-wider px-10 py-6 shadow-xl hover:scale-105 transition-all duration-200"
                  >
                    <span>Request Demo</span>
                    <ArrowRight className="ml-2 h-4 w-4" />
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
