import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { servicesData } from "../_data/service";
import { getServicesPageCMSAction } from "@/actions/cms";
import {
  ServiceCapabilities,
  ServiceShowcaseTabs,
  ServiceApproachStepper,
} from "@/components/client/services/ServiceInteractiveSections";
import FAQLayout from "@/components/client/FAQLayout";
import CTABanner from "@/components/client/CTABanner";

export async function generateStaticParams() {
  try {
    const res = await getServicesPageCMSAction();
    if (res?.success && res?.data && Object.keys(res.data).length > 0) {
      return Object.keys(res.data).map((slug) => ({
        slug,
      }));
    }
  } catch (err) {
    console.error("Error generating static params from DB for services:", err);
  }
  return Object.keys(servicesData).map((slug) => ({
    slug,
  }));
}

const clientLogos = [
  { name: "Logo 1" },
  { name: "Logo 2" },
  { name: "Logo 3" },
  { name: "Logo 4" },
  { name: "Logo 5" },
];

export default async function ServiceDetailPage({ params }) {
  const resolvedParams = params ? await params : {};
  const rawSlug = resolvedParams?.slug
    ? decodeURIComponent(resolvedParams.slug)
    : "";
  const slugKey = rawSlug.trim().toLowerCase();

  let cmsServiceData = null;
  try {
    const cmsRes = await getServicesPageCMSAction();
    if (cmsRes?.success && cmsRes?.data) {
      const data = cmsRes.data;
      const matchedKey = Object.keys(data).find(
        (k) => k.toLowerCase() === slugKey,
      );
      cmsServiceData = matchedKey ? data[matchedKey] : data[rawSlug];
    }
  } catch (err) {
    console.error("Failed to load CMS service data from database:", err);
  }

  const baseService = servicesData[slugKey] || servicesData[rawSlug];

  if (!cmsServiceData && !baseService) {
    notFound();
  }

  const service = {
    ...(baseService || {}),
    ...(cmsServiceData || {}),
    title:
      cmsServiceData?.title ||
      cmsServiceData?.name ||
      baseService?.title ||
      baseService?.name,
    tagline:
      cmsServiceData?.hero?.tagline ||
      cmsServiceData?.tagline ||
      baseService?.tagline,
    description:
      cmsServiceData?.hero?.description ||
      cmsServiceData?.description ||
      baseService?.description,
    heroImage:
      cmsServiceData?.hero?.heroImage ||
      cmsServiceData?.heroImage ||
      baseService?.heroImage,
    whyChooseTitle:
      cmsServiceData?.whyChooseTitle || baseService?.whyChooseTitle,
    stats:
      cmsServiceData?.stats && cmsServiceData.stats.length > 0
        ? cmsServiceData.stats
        : baseService?.stats || [],
    capabilities:
      cmsServiceData?.capabilities && cmsServiceData.capabilities.length > 0
        ? cmsServiceData.capabilities
        : baseService?.capabilities || [],
    sectionFourHeading:
      cmsServiceData?.sectionFourHeading || baseService?.sectionFourHeading,
    sectionFourSubheading:
      cmsServiceData?.sectionFourSubheading ||
      baseService?.sectionFourSubheading,
    sectionFourTabs:
      cmsServiceData?.sectionFourTabs &&
      cmsServiceData.sectionFourTabs.length > 0
        ? cmsServiceData.sectionFourTabs
        : baseService?.sectionFourTabs || [],
    sectionSixSteps:
      cmsServiceData?.approachCards && cmsServiceData.approachCards.length > 0
        ? cmsServiceData.approachCards
        : cmsServiceData?.sectionSixSteps &&
            cmsServiceData.sectionSixSteps.length > 0
          ? cmsServiceData.sectionSixSteps
          : baseService?.sectionSixSteps || [],
    faqs:
      cmsServiceData?.faqs && cmsServiceData.faqs.length > 0
        ? cmsServiceData.faqs
        : baseService?.faqs && baseService.faqs.length > 0
          ? baseService.faqs
          : cmsServiceData?.faq?.items || baseService?.faq?.items || [],
  };

  return (
    <div className="flex-1 bg-white dark:bg-zinc-955 overflow-hidden font-sans">
      {/* 1. HERO SECTION */}
      <section className="relative pt-24 pb-6 md:pt-32 md:pb-20 lg:pt-36 lg:pb-24 bg-white dark:bg-zinc-955 text-zinc-900 dark:text-white overflow-hidden">
        {/* Fine background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_90%)]" />

        <div className="mx-auto px-6 lg:px-16 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-14 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 flex flex-col justify-center py-4">
              <div className="relative pl-6 sm:pl-8 lg:pl-10 flex flex-col items-start text-left">
                {/* Orange Vertical Accent Line */}
                <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-orange-500 via-amber-500 to-orange-600 rounded-full shadow-[0_0_12px_rgba(249,115,22,0.6)]" />

                <div className="w-full flex flex-col items-start">
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight text-zinc-900 dark:text-white leading-[1.2] md:mb-6 mb-2">
                    {service.tagline || service.title}
                  </h1>

                  <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed md:mb-8 mb-3 max-w-xl font-normal">
                    {service.description}
                  </p>

                  {/* Hero CTAs */}
                  <div className="flex flex-wrap gap-4 pt-2">
                    <Link href="/contact">
                      <Button
                        size="lg"
                        className="bg-orange-500 hover:bg-orange-600 text-white rounded-none px-8 py-5.5 font-bold uppercase tracking-wider shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2"
                      >
                        <span>Request Demo</span>
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Visual Graphic Column */}
            <div className="lg:col-span-5 w-full h-full min-h-[360px] sm:min-h-[440px] lg:min-h-[520px] flex items-center justify-center relative py-4">
              <div className="absolute -inset-4 bg-gradient-to-tr from-orange-500/20 via-amber-500/20 to-orange-600/10 rounded-3xl blur-2xl opacity-80 pointer-events-none" />

              <div className="relative w-full h-full min-h-[360px] sm:min-h-[440px] lg:min-h-[480px] rounded-2xl sm:rounded-3xl border-2 border-zinc-200/80 dark:border-zinc-700/80 shadow-xl overflow-hidden bg-white dark:bg-zinc-900 group">
                <Image
                  src={service.heroImage || "/solutions/hero_minimal.png"}
                  alt={service.title || "Service visual"}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/5 via-transparent to-white/30 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY CHOOSE STATS SECTION */}
      {service.stats && service.stats.length > 0 && (
        <section className="py-8 md:py-16 relative overflow-hidden bg-white dark:bg-zinc-950">
          {service.whyChooseTitle && (
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-6 md:mb-10 lg:mb-12">
              <div className="text-center max-w-3xl mx-auto">
                <h3 className="text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-tight uppercase">
                  {(() => {
                    const parts = service.whyChooseTitle.split("\n");
                    if (parts.length > 1) {
                      return (
                        <>
                          <span className="block">{parts[0]}</span>
                          <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent block mt-1">
                            {parts[1]}
                          </span>
                        </>
                      );
                    }
                    return service.whyChooseTitle;
                  })()}
                </h3>
              </div>
            </div>
          )}

          <div className="w-full bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 py-6 sm:py-8 lg:py-16 shadow-inner relative overflow-hidden">
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-orange-700/20 rounded-full blur-3xl pointer-events-none" />

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
              <div
                className={`grid grid-cols-1 sm:grid-cols-2 ${
                  service.stats.length === 1
                    ? "lg:grid-cols-1 max-w-md mx-auto"
                    : service.stats.length === 2
                      ? "lg:grid-cols-2 max-w-3xl mx-auto"
                      : service.stats.length === 3
                        ? "lg:grid-cols-3"
                        : "lg:grid-cols-4"
                } gap-4 sm:gap-6 lg:gap-8 items-stretch justify-center`}
              >
                {service.stats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="group relative bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 sm:p-7 lg:p-8 flex flex-col justify-between transition-all duration-300 hover:bg-white/20 hover:border-white/40 hover:-translate-y-1 shadow-lg hover:shadow-2xl overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-white/80 via-white to-white/40 group-hover:h-1.5 transition-all duration-300" />
                    <div className="flex items-center justify-between mb-3 sm:mb-4">
                      <span className=" font-mono font-bold tracking-widest text-white/70 uppercase">
                        0{idx + 1}
                      </span>
                      <div className="w-2 h-2 rounded-full bg-white/60 group-hover:bg-white group-hover:scale-125 transition-all duration-300" />
                    </div>

                    <div className="flex flex-col mt-auto">
                      <span className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight sm:leading-none drop-shadow-sm group-hover:scale-[1.02] transition-transform duration-300 origin-left break-words">
                        {stat.value}
                      </span>
                      <div className="w-10 sm:w-12 h-0.5 bg-white/40 my-2.5 sm:my-3 group-hover:w-20 group-hover:bg-white/70 transition-all duration-300" />
                      <span className=" sm: font-medium text-white/95 leading-snug tracking-wide">
                        {stat.label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. OUR CAPABILITIES SECTION (CLIENT LEAF) */}
      <ServiceCapabilities capabilities={service.capabilities} />

      {/* 4. SHOWCASE TABS SECTION (CLIENT LEAF) */}
      <ServiceShowcaseTabs
        sectionFourHeading={service.sectionFourHeading}
        sectionFourSubheading={service.sectionFourSubheading}
        sectionFourTabs={service.sectionFourTabs}
      />

      {/* 5. LOGOS ROW SECTION */}
      <section className="py-16 md:py-24 bg-white dark:bg-zinc-955 text-zinc-900 dark:text-white relative overflow-hidden border-t border-zinc-200/50 dark:border-zinc-800/60">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808006_1px,transparent_1px),linear-gradient(to_bottom,#80808006_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] pointer-events-none" />

        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-4xl mx-auto text-center mb-10 lg:mb-14">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight uppercase leading-tight mb-4 text-zinc-900 dark:text-white">
              Our <span className="text-orange-500">Happy Customers</span>
            </h2>
            <div className="w-16 h-1 bg-orange-500 mx-auto shadow-[0_2px_10px_rgba(249,115,22,0.4)] mb-4" />
            {service.sectionFiveSubheading && (
              <p className="text-base sm:text-lg text-zinc-650 dark:text-zinc-400 font-medium">
                {service.sectionFiveSubheading}
              </p>
            )}
          </div>

          <div className="mb-14">
            <div className="flex flex-wrap items-center justify-center gap-6">
              {clientLogos.map((logo, index) => (
                <div
                  key={`sec5-logo-${index}`}
                  className="px-8 py-4 rounded-2xl bg-zinc-900 border border-zinc-800 text-zinc-300 font-bold uppercase tracking-wider text-base sm:text-lg flex items-center justify-center hover:border-orange-500/50 hover:text-orange-400 transition-all duration-300 hover:scale-105 shadow-lg cursor-pointer min-w-[140px] group"
                >
                  {logo.src ? (
                    <div className="relative h-12 w-28">
                      <Image
                        src={logo.src}
                        alt={logo.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-contain transition-all duration-300"
                      />
                    </div>
                  ) : (
                    <span className="font-extrabold text-zinc-300 dark:text-zinc-200 group-hover:text-orange-400 transition-colors">
                      {logo.name}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. STEP-BY-STEP PROCESS SECTION (CLIENT LEAF) */}
      <ServiceApproachStepper sectionSixSteps={service.sectionSixSteps} />

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      {service.faqs && service.faqs.length > 0 && (
        <FAQLayout
          title="Frequently Asked Questions"
          subtitle={`Everything you need to know about our ${service.title || "service"}.`}
          items={service.faqs}
        />
      )}

      {/* 8. CALL TO ACTION BANNER */}
      <CTABanner />
    </div>
  );
}
