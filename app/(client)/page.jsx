"use client";

import Hero from "@/components/client/homepage/Hero";
import Logos from "@/components/client/homepage/Logos";
import Stats from "@/components/client/homepage/Stats";
import Features from "@/components/client/homepage/Features";
import Benefits from "@/components/client/homepage/Benefits";
import Testimonials from "@/components/client/homepage/Testimonials";
import CEOQuote from "@/components/client/homepage/CEOQuote";
import CTA from "@/components/client/homepage/CTA";

export default function HomePage() {
  return (
    <div className="flex flex-col flex-1">
      <Hero />
      <Stats />
      <Features />
      <Benefits />
      <Logos />
      
      <Testimonials />
      <CEOQuote />
      <CTA />
    </div>
  );
}
