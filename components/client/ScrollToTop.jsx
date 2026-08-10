"use client";

import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress(window.scrollY / totalScroll);
      }
      setIsVisible(window.scrollY > 300);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      className="group fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-white/95 dark:bg-zinc-900/95 text-orange-600 dark:text-orange-400 shadow-2xl shadow-orange-500/15 border border-orange-500/25 dark:border-orange-500/15 backdrop-blur-sm outline-none hover:scale-110 hover:bg-orange-500 hover:text-white dark:hover:bg-orange-600 dark:hover:text-white hover:shadow-orange-500/35 active:scale-95 transition-all duration-300 cursor-pointer"
      aria-label="Scroll to top"
    >
      {/* Progress circle outline */}
      <svg
        className="absolute inset-0 h-full w-full -rotate-90 p-[2px]"
        viewBox="0 0 48 48"
      >
        <circle
          cx="24"
          cy="24"
          r="22"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="opacity-10 dark:opacity-20 text-zinc-400 dark:text-zinc-500 group-hover:text-white/20"
        />
        <circle
          cx="24"
          cy="24"
          r="22"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeDasharray={138.2}
          strokeDashoffset={138.2 - scrollProgress * 138.2}
          strokeLinecap="round"
          className="text-orange-500 dark:text-orange-500 group-hover:text-white transition-all duration-100"
        />
      </svg>

      {/* Up arrow icon */}
      <ArrowUp className="h-5 w-5 sm:h-6 sm:w-6 stroke-[2.5] relative z-10 transition-transform duration-300 group-hover:-translate-y-0.5 sm:group-hover:-translate-y-1" />
    </button>
  );
}
