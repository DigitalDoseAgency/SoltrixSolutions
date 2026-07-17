"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Quote, ArrowRight, Sparkles, TrendingUp, Cpu } from "lucide-react";

export default function CTA() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    marketingConsent: false
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.company) {
      alert("Please fill in all required fields.");
      return;
    }
    // Simulate API call
    setSubmitted(true);
  };

  return (
    <>
      {/* 1. CEO Quote Section */}
      <section className="bg-zinc-50 py-16 dark:bg-zinc-950/20 border-b border-zinc-150 dark:border-zinc-900">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="border border-zinc-200/80 bg-white/60 dark:border-zinc-800/80 dark:bg-zinc-950/40 backdrop-blur-md rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden"
          >
            {/* Quote icon watermark */}
            <Quote className="absolute -top-6 -right-6 h-32 w-32 text-orange-500/5 rotate-180 pointer-events-none" />
            
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-12">
              <div className="flex-shrink-0 flex h-20 w-20 items-center justify-center rounded-2xl bg-orange-100 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400 font-extrabold text-2xl shadow-inner">
                MV
              </div>
              <div className="flex-1">
                <p className="text-zinc-850 dark:text-zinc-300 text-lg sm:text-xl leading-relaxed italic mb-6 font-medium">
                  &ldquo;In ServiceNow management, the biggest challenge is engineering intelligent workflows for operational excellence. We believe that no operational challenge is insurmountable with the right strategy and expertise. Overcoming them simply demands an unwavering commitment to innovation, and that is precisely what Soltrix delivers.&rdquo;
                </p>
                <div>
                  <h4 className="font-extrabold text-zinc-900 dark:text-white text-lg leading-none">
                    Marcus Vance
                  </h4>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2  text-zinc-500 dark:text-zinc-400">
                    <span>CEO & Co-Founder, Soltrix Solutions</span>
                    <span className="hidden sm:inline text-zinc-300 dark:text-zinc-700">|</span>
                    <span className="text-orange-600 dark:text-orange-400 font-semibold">18+ Years of Service Excellence</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Want to Stay Connected Section - FULL SCREEN WIDTH */}
      <section 
        id="contact-section" 
        className="w-full py-12  bg-[linear-gradient(135deg,#fbcfe8_0%,#ffedd5_50%,#fed7aa_100%)] dark:bg-[linear-gradient(135deg,#2d121c_0%,#23151f_50%,#2c160e_100%)]"
      >
        <div className="mx-auto px-6 lg:px-16">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white/40 dark:bg-zinc-950/40 backdrop-blur-md rounded-2xl p-8 text-center max-w-3xl mx-auto"
            >
              <h4 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">
                Thank You for Subscribing!
              </h4>
              <p className="text-zinc-750 dark:text-zinc-300 text-base font-medium">
                You have successfully subscribed to the Soltrix newsletter feed. We will keep you updated.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Column */}
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-4xl sm:text-5xl font-black text-zinc-900 dark:text-white tracking-tight uppercase leading-none">
                    Want to Stay<br />Connected?
                  </h3>
                  <p className="mt-6 text-zinc-750 dark:text-zinc-300  font-medium leading-relaxed max-w-sm">
                    Subscribe here to stay up to date on the technologies defining today and shaping tomorrow.
                  </p>
                </div>
                

              </div>

              {/* Right Column */}
              <div className="lg:col-span-6 flex flex-col justify-between gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-900 dark:text-zinc-200 font-bold  mb-2">
                      First Name *
                    </label>
                    <Input
                      type="text"
                      required
                      placeholder="First Name"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 text-zinc-900 dark:text-white rounded-xl placeholder:text-zinc-400 dark:placeholder:text-zinc-500 h-12  shadow-sm focus:bg-white dark:focus:bg-zinc-900 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-900 dark:text-zinc-200 font-bold  mb-2">
                      Last Name *
                    </label>
                    <Input
                      type="text"
                      required
                      placeholder="Last Name"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 text-zinc-900 dark:text-white rounded-xl placeholder:text-zinc-400 dark:placeholder:text-zinc-500 h-12  shadow-sm focus:bg-white dark:focus:bg-zinc-900 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-900 dark:text-zinc-200 font-bold  mb-2">
                      Business Email *
                    </label>
                    <Input
                      type="email"
                      required
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 text-zinc-900 dark:text-white rounded-xl placeholder:text-zinc-400 dark:placeholder:text-zinc-500 h-12  shadow-sm focus:bg-white dark:focus:bg-zinc-900 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-900 dark:text-zinc-200 font-bold  mb-2">
                      Company *
                    </label>
                    <Input
                      type="text"
                      required
                      placeholder="Company"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 text-zinc-900 dark:text-white rounded-xl placeholder:text-zinc-400 dark:placeholder:text-zinc-500 h-12  shadow-sm focus:bg-white dark:focus:bg-zinc-900 transition-colors"
                    />
                  </div>
                </div>

                {/* Consent Checkbox */}
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="marketingConsent"
                    required
                    checked={formData.marketingConsent}
                    onChange={(e) => setFormData({ ...formData, marketingConsent: e.target.checked })}
                    className="h-5 w-5 rounded border-zinc-300 text-zinc-900 dark:text-white focus:ring-zinc-900 mt-1 cursor-pointer shrink-0"
                  />
                  <label htmlFor="marketingConsent" className="text-zinc-750 dark:text-zinc-300  select-none cursor-pointer leading-tight">
                    Yes, you can email me and process my data for marketing purposes. <Link href="/privacy" className="text-blue-600 dark:text-blue-400 hover:underline">Learn more</Link>
                  </label>
                </div>

              
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mt-6">                  
                  {/* Submit Button aligned right on desktop */}
                  <div className="ml-auto w-full sm:w-auto">
                    <Button 
                      type="submit" 
                      className="w-full sm:w-auto gap-2 bg-zinc-950 text-white hover:bg-zinc-900 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100 rounded-xl font-bold text-lg uppercase tracking-wider px-8 py-6 shadow-md hover:scale-102 active:scale-98 transition-all duration-200"
                    >
                      <span>Submit</span>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* 3. Lower Banner Section */}
      <section className="bg-zinc-50 py-16 dark:bg-zinc-950/20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl bg-gradient-to-tr from-orange-50/50 to-amber-50/40 dark:from-zinc-900/60 dark:to-zinc-950/40 border border-orange-200 dark:border-zinc-800/80 p-8 sm:p-12 text-center relative overflow-hidden shadow-xl"
          >
            {/* Deco patterns */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.05)_0,transparent_60%)] pointer-events-none" />
            
            <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl leading-none text-zinc-900 dark:text-white">
                Find Out How Soltrix Can Help You
              </h2>
              <p className="mt-4 text-zinc-650 dark:text-zinc-400 text-lg sm:text-xl max-w-xl">
                We design the smart, automated workflows that keep your business moving forward. Let us rescue your implementation.
              </p>
              <div className="mt-8">
                <Link href="/contact">
                  <Button size="lg" className="bg-orange-600 text-white hover:bg-orange-500 hover:scale-105 active:scale-95 transition-all text-base font-bold shadow-lg gap-2 py-6 px-8 rounded-2xl">
                    <span>Contact us</span>
                    <ArrowRight className="h-5 w-5 text-white" />
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
