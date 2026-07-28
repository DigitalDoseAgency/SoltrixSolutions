"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { getHomePageCMSAction } from "@/actions/cms";

export default function CEOQuote() {
  const [ceoBadgeTitle, setCeoBadgeTitle] = useState("Looking Forward");
  const [ceoQuoteTitle, setCeoQuoteTitle] = useState(
    "In ServiceNow management, the biggest challenge is engineering intelligent workflows for operational excellence.",
  );
  const [ceoMessage, setCeoMessage] = useState(
    "We believe that no operational challenge is insurmountable with the right strategy and expertise. Overcoming them simply demands an unwavering commitment to innovation, and that is precisely what Soltrix delivers.",
  );

  useEffect(() => {
    async function loadCMSData() {
      try {
        const res = await getHomePageCMSAction();
        if (res?.success && res?.data) {
          if (res.data.ceoBadgeTitle) setCeoBadgeTitle(res.data.ceoBadgeTitle);
          if (res.data.ceoQuoteTitle) setCeoQuoteTitle(res.data.ceoQuoteTitle);
          if (res.data.ceoMessage) setCeoMessage(res.data.ceoMessage);
        }
      } catch (err) {
        console.error("Error loading CEO Quote CMS data:", err);
      }
    }
    loadCMSData();
  }, []);

  return (
    <section className="bg-zinc-50 dark:bg-zinc-950/20">
      <div>
        <div className="relative overflow-hidden bg-zinc-950   min-h-[450px] grid grid-cols-1 lg:grid-cols-12">
          {/* Background Image with Dark Blue / Orange overlay */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/city_skyline.png"
              alt="City Skyline"
              fill
              sizes="100vw"
              className="object-cover opacity-75 filter"
            />
            {/* Themed Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-black via-black/75 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/[0.03] to-transparent pointer-events-none" />
          </div>

          {/* Left Column: Text Content */}
          <div className="relative z-10 lg:col-span-7 flex flex-col justify-center px-8 py-12 sm:p-12 lg:pl-16 space-y-6">
            <span className="text-orange-500 text-xl font-bold uppercase tracking-wider">
              {ceoBadgeTitle}
            </span>

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
              &ldquo;{ceoQuoteTitle}&rdquo;
            </h3>

            <p className="text-white md:text-xl leading-relaxed italic">
              {ceoMessage}
            </p>

            <div className="pt-4 border-t border-white/20">
              <h4 className="text-2xl font-bold text-white">Raghu Nanadan</h4>
              <p className="text-zinc-300 text-lg mt-1">
                CEO & Co-Founder, Soltrix Solutions
              </p>
            </div>
          </div>

          {/* Right Column: CEO Image */}
          <div className="relative z-10 lg:col-span-5 h-[320px] sm:h-[400px] lg:h-auto flex items-start md:items-end  justify-center lg:justify-end lg:pr-8 overflow-hidden">
            <div className="relative w-full h-full min-h-[300px] lg:h-[480px] aspect-[4/5] sm:aspect-auto">
              <Image
                src="/images/CEO.png"
                alt="Sagar Pelaprolu, CEO"
                fill
                className="object-contain object-bottom filter drop-shadow-[0_20px_50px_rgba(249,115,22,0.15)]"
                sizes="(max-w-lg) 100vw, 450px"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
