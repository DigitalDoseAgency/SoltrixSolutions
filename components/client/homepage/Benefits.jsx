"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Play, Pause, ChevronLeft, ChevronRight } from "lucide-react";

const caseStudies = [
  {
    name: "MassGeneral Brigham",
    logo: "/client_logos/massGB.webp",
    metric: "70K+",
    desc: "End-users transitioned with a 99% success rate.",
    bgImage: "/images/modern_healthcare.png"
  },
  {
    name: "TRC Companies",
    logo: "/client_logos/trc.webp",
    metric: "100%",
    desc: "Successful automated workflow routing saved millions.",
    bgImage: "/images/city_skyline.png"
  },
  {
    name: "Delta Dental",
    logo: "/client_logos/deltadental.webp",
    metric: "One",
    desc: "Unified, Amazon-style self-service IT catalogue built in record time.",
    bgImage: "/images/smiling_executive.png"
  }
];

export default function Benefits() {
  const INITIAL_INDEX = 2; // Start with center card (TRC Companies, index 2 in extended array)
  const [currentIndex, setCurrentIndex] = useState(INITIAL_INDEX);
  const [isPlaying, setIsPlaying] = useState(true);
  
  const containerRef = useRef(null);
  const timerRef = useRef(null);

  const extendedCaseStudies = [
    caseStudies[caseStudies.length - 1], // Clone of last
    ...caseStudies,
    caseStudies[0]                       // Clone of first
  ];

  const activeOriginalIndex = (currentIndex - 1 + caseStudies.length) % caseStudies.length;

  const handleScrollToContact = (e) => {
    e.preventDefault();
    const contactSection = document.getElementById("contact-section");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToCard = (index) => {
    const container = containerRef.current;
    if (!container) return;

    setCurrentIndex(index);

    setTimeout(() => {
      const cards = container.children;
      if (cards && cards[index]) {
        const card = cards[index];
        const containerCenter = container.offsetWidth / 2;
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        container.scrollTo({
          left: cardCenter - containerCenter,
          behavior: "smooth"
        });
      }
    }, 50);
  };

  const handlePrev = () => {
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : extendedCaseStudies.length - 1;
    scrollToCard(prevIndex);
  };

  const handleNext = () => {
    const nextIndex = currentIndex < extendedCaseStudies.length - 1 ? currentIndex + 1 : 0;
    scrollToCard(nextIndex);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  // Sync index on manual swipe/scroll
  const handleContainerScroll = () => {
    const container = containerRef.current;
    if (!container) return;

    const containerCenter = container.scrollLeft + container.offsetWidth / 2;
    const cards = Array.from(container.children);

    let closestIndex = 0;
    let closestDistance = Infinity;

    cards.forEach((card, index) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const distance = Math.abs(cardCenter - containerCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    if (closestIndex !== currentIndex) {
      setCurrentIndex(closestIndex);
    }
  };

  // Initial scroll to center on mount
  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      setTimeout(() => {
        const card = container.children[INITIAL_INDEX];
        if (card) {
          const containerCenter = container.offsetWidth / 2;
          const cardCenter = card.offsetLeft + card.offsetWidth / 2;
          container.style.scrollBehavior = "auto";
          container.scrollLeft = cardCenter - containerCenter;
          container.style.scrollBehavior = "";
        }
      }, 100);
    }
  }, []);

  // Handle instant infinite wrapping jumps
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (currentIndex === 0) {
      // Jump to 3 (real last card)
      const card = container.children[3];
      if (card) {
        const containerCenter = container.offsetWidth / 2;
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        container.style.scrollBehavior = "auto";
        container.scrollLeft = cardCenter - containerCenter;
        container.style.scrollBehavior = "";
        setCurrentIndex(3);
      }
    } else if (currentIndex === 4) {
      // Jump to 1 (real first card)
      const card = container.children[1];
      if (card) {
        const containerCenter = container.offsetWidth / 2;
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        container.style.scrollBehavior = "auto";
        container.scrollLeft = cardCenter - containerCenter;
        container.style.scrollBehavior = "";
        setCurrentIndex(1);
      }
    }
  }, [currentIndex]);

  // Auto-play timer implementation
  useEffect(() => {
    if (!isPlaying) return;

    timerRef.current = setInterval(() => {
      scrollToCard(currentIndex + 1);
    }, 4000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, currentIndex]);

  return (
    <section id="case-studies" className="relative py-12 lg:py-16 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-white  overflow-hidden">
      
      {/* Scrollbar hidden styling */}
      <style dangerouslySetInnerHTML={{ __html: `
        .scrollbar-none::-webkit-scrollbar {
          display: none;
        }
      `}} />

    

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="relative flex flex-col items-center justify-center mb-10 text-center select-none">
          {/* Subtle background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-12 bg-orange-500/10 dark:bg-orange-500/5 blur-2xl rounded-full pointer-events-none" />
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-700 dark:from-white dark:via-zinc-200 dark:to-zinc-300 pb-2"
          >
            Partner in Meaningful Change
          </motion.h2>
          
          {/* Flat rectangular tech underline (no curves) */}
          <div className="w-16 h-1 bg-orange-500 mt-4 shadow-[0_2px_10px_rgba(249,115,22,0.4)]" />
        </div>
      </div>

      {/* Horizontal Carousel Snap Slider Track */}
      <div 
        ref={containerRef}
        onScroll={handleContainerScroll}
        className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-none gap-8 py-10 px-[12vw] md:px-[22vw] lg:px-[28vw] w-full"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {extendedCaseStudies.map((study, idx) => (
          <div
            key={`${study.name}-${idx}`}
            className={`snap-center shrink-0 flex transition-all duration-500 ease-out transform ${
              currentIndex === idx 
                ? "w-[88vw] md:w-[66vw] lg:w-[56vw] xl:w-[50vw] opacity-100 scale-100" 
                : "w-[70vw] md:w-[46vw] lg:w-[36vw] xl:w-[30vw] opacity-50 scale-95 blur-[0.5px]"
            }`}
          >
            {study.isSolid ? (
              /* Solid Card Style */
              <div className="w-full rounded-[32px] border border-zinc-200 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/80 backdrop-blur-md p-8 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:-translate-y-1 transition-all duration-300 min-h-[360px]">
                {/* Glow effect */}
                <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-orange-500/10 dark:bg-orange-500/5 blur-2xl" />
                
                <div>
                  <div className="flex justify-between items-start">
                    <div className="h-14 relative w-44">
                      <Image
                        src={study.logo}
                        alt={study.name}
                        fill
                        sizes="(max-width: 768px) 176px, 176px"
                        className="object-contain opacity-90"
                      />
                    </div>
                  </div>
                  
                  <span className="block text-6xl lg:text-7xl font-extrabold text-zinc-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 mt-6 mb-3 leading-none tracking-tight select-none transition-colors duration-300">
                    {study.metric}
                  </span>
                  
                  <p className="text-zinc-600 dark:text-zinc-300 text-base leading-relaxed select-none">
                    {study.desc}
                  </p>
                </div>

                <a
                  href="#contact-section"
                  onClick={handleScrollToContact}
                  className="inline-flex items-center gap-2 font-bold text-zinc-900 dark:text-white hover:text-orange-600 dark:hover:text-orange-400 transition-colors group/link mt-6 w-fit"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-5 w-5 text-orange-600 dark:text-orange-400 group-hover/link:translate-x-1.5 transition-transform" />
                </a>
              </div>
            ) : (
              /* Image Card Style with Text Overlay */
              <div className="w-full relative overflow-hidden rounded-[32px] border border-zinc-200 dark:border-zinc-800/80 shadow-xl min-h-[360px] flex flex-col group hover:-translate-y-1 transition-all duration-300">
                {/* Background image */}
                <div 
                  className="absolute inset-0 w-full h-full bg-cover bg-center" 
                  style={{ backgroundImage: `url('${study.bgImage}')` }}
                >
                  <div className="absolute inset-0 bg-black/35" />
                </div>

                {/* Text overlay panel */}
                <div className="relative z-10 w-full sm:w-[58%] sm:ml-auto bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md p-8 flex flex-col justify-between  border-zinc-200 dark:border-zinc-800/80 mt-24 sm:mt-0 flex-1 min-h-[260px] sm:min-h-full transition-all duration-500">
                  <div>
                    <div className="h-14 relative w-44">
                      <Image
                        src={study.logo}
                        alt={study.name}
                        fill
                        sizes="(max-width: 768px) 176px, 176px"
                        className="object-contain opacity-90"
                      />
                    </div>

                    <span className="block text-6xl lg:text-7xl font-extrabold text-zinc-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 mt-6 mb-3 leading-none tracking-tight select-none transition-colors duration-300">
                      {study.metric}
                    </span>

                    <p className="text-zinc-600 dark:text-zinc-300 text-base leading-relaxed select-none">
                      {study.desc}
                    </p>
                  </div>

                  <a
                    href="#contact-section"
                    onClick={handleScrollToContact}
                    className="inline-flex items-center gap-2 font-bold text-zinc-900 dark:text-white hover:text-orange-600 dark:hover:text-orange-400 transition-colors group/link mt-6 w-fit"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-5 w-5 text-orange-600 dark:text-orange-400 group-hover/link:translate-x-1.5 transition-transform" />
                  </a>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        {/* Bottom Section: Logos and Floating Buttons */}
        <div className="mt-10 relative">
          {/* Line indicators and client logos */}
          <div className="flex items-center justify-center gap-10 md:gap-16 overflow-x-auto scrollbar-none pb-4 w-full">
            {caseStudies.map((study, idx) => (
              <button
                key={study.name}
                onClick={() => scrollToCard(idx + 1)}
                className="flex flex-col items-center gap-4 group cursor-pointer focus:outline-none shrink-0"
              >
                {/* Indicator line */}
                <div className="w-24 md:w-36 h-[2px] bg-zinc-200 dark:bg-zinc-800/80 rounded-full overflow-hidden relative">
                  <div 
                    className={`absolute inset-y-0 left-0 bg-orange-500 transition-all duration-500 ${
                      activeOriginalIndex === idx ? "w-full" : "w-0"
                    }`} 
                  />
                </div>
                
                {/* Client logo */}
                <div className={`h-15 w-30 md:w-32 relative transition-all duration-300 ${
                  activeOriginalIndex === idx 
                    ? "opacity-100 scale-105 dark:brightness-110" 
                    : "opacity-45 hover:opacity-80 dark:opacity-40 dark:hover:opacity-75"
                }`}>
                  <Image
                    src={study.logo}
                    alt={study.name}
                    fill
                    sizes="(max-width: 768px) 120px, 128px"
                    className="object-contain"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
