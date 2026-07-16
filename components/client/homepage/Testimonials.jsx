"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import Image from "next/image";

export default function Testimonials() {
  const reviews = [
    {
      quote: "Their success rate was stellar, over 99%, and the upgrade was seamless to our 70,000+ end-users due in large part to Soltrix's diligence and technical expertise.",
      author: "Wes Rodriguez",
      role: "ServiceNow Team Lead",
      company: "MassGeneral Brigham",
      image: "/images/wes_rodriguez.png"
    },
    {
      quote: "We really value the Amazon-style look and feel of ServiceNow because it relieves the end-user of all the hard work.",
      author: "Zach Gauss",
      role: "IT Service Delivery Manager",
      company: "Delta Dental",
      image: "/images/zach_gauss.png"
    },
    {
      quote: "Now our legal-related work is close to 100% — saving the company millions. This has truly been a godsend for my department.",
      author: "Kristine Fontaine",
      role: "Senior Counsel",
      company: "TRC Companies",
      image: "/images/kristine_fontaine.png"
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      const cards = cardRefs.current;
      if (!cards || cards.length === 0) return;

      // Track scroll positions only on desktop/tablet layout (>= 1024px)
      if (window.innerWidth < 1024) return;

      const viewportCenter = window.innerHeight / 2;
      let closestIndex = 0;
      let closestDistance = Infinity;

      cards.forEach((card, index) => {
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.top + rect.height / 2;
        const distance = Math.abs(cardCenter - viewportCenter);

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      setActiveIndex(closestIndex);
    };

    // Listen to scroll events
    window.addEventListener("scroll", handleScroll, { passive: true });
    // Run initially to set the correct active state on load
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section className="relative bg-zinc-50/50 dark:bg-zinc-950/20 py-8 lg:py-12 overflow-x-clip">
      <div className="mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 lg:mb-10">
          <h2 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-5xl leading-tight">
            Feedback That <span className="italic font-serif text-orange-600 dark:text-orange-400">Matters</span>
          </h2>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400 text-lg leading-relaxed">
           From the People We Support
          </p>
        </div>

        {/* DESKTOP LAYOUT (Split Sticky) */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-5 items-start">
          
          {/* Left Column - Sticky Active Image */}
          <div className="lg:col-span-5 sticky top-32 flex flex-col items-center gap-4">
            {/* Active Image Card */}
            <div className="relative aspect-[4/5] lg:aspect-auto w-full max-w-[360px] lg:h-[450px] overflow-hidden rounded-[32px] border border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-100 dark:bg-zinc-900 shadow-2xl">
              {reviews.map((rev, index) => (
                <motion.div
                  key={index}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{
                    opacity: activeIndex === index ? 1 : 0,
                    scale: activeIndex === index ? 1 : 1.05,
                  }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Image
                    src={rev.image}
                    alt={rev.author}
                    fill
                    className="object-cover"
                    sizes="(max-w-lg) 100vw, 360px"
                    priority={index === 0}
                  />
                </motion.div>
              ))}

             
            </div>
          </div>

          {/* Right Column - Scrollable Cards */}
          <div className="lg:col-span-7 space-y-10 pt-0 pb-[5vh]">
            {reviews.map((rev, index) => (
              <div
                key={index}
                ref={(el) => (cardRefs.current[index] = el)}
                data-index={index}
                className={`transition-all duration-700 ease-out transform ${
                  activeIndex === index
                    ? "opacity-100 blur-0 scale-100 translate-x-0"
                    : "opacity-30 blur-[2px] scale-[0.96] translate-x-1"
                }`}
              >
                <div className="relative overflow-hidden rounded-[32px] border border-zinc-200/80 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-900/50 backdrop-blur-md p-8 lg:p-10 shadow-xl flex flex-col justify-between min-h-[300px] lg:h-[450px]">
                  
                  {/* Rating Stars & Quote Icon */}
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex gap-1 text-orange-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-6 w-6 fill-orange-500 text-orange-500" />
                      ))}
                    </div>
                    <Quote className="h-12 w-12 text-orange-500/10 dark:text-orange-400/10" />
                  </div>

                  {/* Review Quote Text */}
                  <p className="text-zinc-900 dark:text-zinc-100 text-xl lg:text-2xl font-medium leading-relaxed italic mb-2 select-none">
                    &ldquo;{rev.quote}&rdquo;
                  </p>

                  {/* Author Details */}
                  <div className="flex items-center gap-4">
                    <Image
                      src={rev.image}
                      alt={rev.author}
                      width={70}
                      height={70}
                      className="rounded-full object-cover border-2 border-orange-500/25 shrink-0 select-none"
                    />
                    <div>
                      <h4 className="font-bold text-zinc-900 dark:text-white text-xl  mb-1">
                        {rev.author}
                      </h4>
                      <p className="text-zinc-500 dark:text-zinc-400">
                        {rev.role}, <span className="font-semibold text-orange-600 dark:text-orange-400">{rev.company}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* MOBILE & TABLET LAYOUT (Stacked) */}
        <div className="lg:hidden block space-y-12">
          {/* Sequential Stack of [Image -> Card] */}
          <div className="space-y-16">
            {reviews.map((rev, index) => (
              <div key={index} className="space-y-6">
                
                {/* Mobile Client Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px] border border-zinc-200/80 dark:border-zinc-800/80 shadow-md">
                  <Image
                    src={rev.image}
                    alt={rev.author}
                    fill
                    className="object-cover"
                    sizes="(max-w-md) 100vw, 400px"
                  />
                  
                  {/* Company watermark badge on mobile image */}
                  <span className="absolute bottom-4 right-4 bg-zinc-950/70 backdrop-blur-sm text-[10px] font-bold text-white px-2.5 py-1 rounded-full border border-white/10 uppercase tracking-widest select-none">
                    {rev.company}
                  </span>
                </div>

                {/* Mobile Testimonial Card */}
                <div className="relative overflow-hidden rounded-[24px] border border-zinc-200/80 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-900/50 backdrop-blur-md p-6 shadow-lg flex flex-col justify-between">
                  {/* Stars & Quote */}
                  <div className="flex justify-between items-center mb-6">
                    <div className="flex gap-1 text-orange-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-orange-500 text-orange-500" />
                      ))}
                    </div>
                    <Quote className="h-10 w-10 text-orange-500/10 dark:text-orange-400/10" />
                  </div>

                  {/* Review Text */}
                  <p className="text-zinc-800 dark:text-zinc-200 text-base md:text-lg font-medium leading-relaxed italic mb-6 select-none">
                    &ldquo;{rev.quote}&rdquo;
                  </p>

                  {/* Author Details */}
                  <div className="flex items-center gap-3 border-t border-zinc-100 dark:border-zinc-800/80 pt-4">
                    <Image
                      src={rev.image}
                      alt={rev.author}
                      width={48}
                      height={48}
                      className="rounded-full object-cover border-2 border-orange-500/25 shrink-0 select-none"
                    />
                    <div>
                      <h4 className="font-extrabold text-zinc-900 dark:text-white  md:text-base leading-none mb-1">
                        {rev.author}
                      </h4>
                      <p className=" md: text-zinc-500 dark:text-zinc-400">
                        {rev.role}, <span className="font-semibold text-orange-600 dark:text-orange-400">{rev.company}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
