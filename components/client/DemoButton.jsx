"use client";

import React, { useState } from "react";
import { Sparkles } from "lucide-react";
import DemoModal from "@/components/client/DemoModal";

export default function DemoButton() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  return (
    <>
      {/* Floating Demo Trigger Button (Positioned above ScrollToTop button) */}
      <div className="fixed bottom-24 right-6 z-50">
        <button
          onClick={() => setIsDemoOpen(true)}
          className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 text-white font-medium text-sm shadow-xl shadow-orange-500/25 border border-orange-400/30 backdrop-blur-sm outline-none hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/40 active:scale-95 transition-all duration-300 cursor-pointer"
          aria-label="Request Demo"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-200 opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-100" />
          </span>
          <Sparkles className="h-4 w-4 stroke-[2.5] text-amber-100 transition-transform duration-300 group-hover:rotate-12" />
          <span className="tracking-wide font-semibold">Demo</span>
        </button>
      </div>

      {/* Demo Form Popup Dialog */}
      <DemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
    </>
  );
}
